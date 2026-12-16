import 'dotenv/config';
import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { OFFERS_DATA, getLocalizedBranches, getLocalizedOffer } from './src/data/joodData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Dedicated v1beta client for Gemini transcription & Text-to-Speech models
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

interface AiMatchItem {
  offerId: string;
  reason: string;
}

interface AiSearchResponsePayload {
  summary: string;
  suggestedCategory: 'All' | 'Dining' | 'Shopping' | 'Wellness' | 'Travel';
  matches: AiMatchItem[];
  followUpSuggestions: string[];
  isMissedOffer: boolean;
  missedOfferTopic: string;
}

export interface MissedOfferQueryRecord {
  id: string;
  query: string;
  topic: string;
  category: string;
  language: 'en' | 'ar';
  memberName: string;
  count: number;
  lastAskedAt: string;
}

export interface AiFeedbackRecord {
  id: string;
  moodOutcome: 'much_better' | 'little_better' | 'same';
  rating: number;
  tags: string[];
  comment: string;
  messageCount: number;
  language: 'en' | 'ar';
  createdAt: string;
}

const missedOfferQueriesStore: MissedOfferQueryRecord[] = [];
const aiFeedbackStore: AiFeedbackRecord[] = [];

function recordMissedQuery(params: {
  query: string;
  topic?: string;
  category?: string;
  language?: 'en' | 'ar';
  memberName?: string;
}): MissedOfferQueryRecord {
  const cleanQuery = params.query.trim();
  const cleanTopic = (params.topic || cleanQuery).trim().slice(0, 80);
  const normKey = cleanTopic.toLowerCase();
  const existing = missedOfferQueriesStore.find(
    (item) => item.topic.toLowerCase() === normKey || item.query.toLowerCase() === cleanQuery.toLowerCase()
  );
  const nowIso = new Date().toISOString();
  if (existing) {
    existing.count += 1;
    existing.lastAskedAt = nowIso;
    existing.query = cleanQuery;
    return existing;
  }
  const entry: MissedOfferQueryRecord = {
    id: `mq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    query: cleanQuery,
    topic: cleanTopic,
    category: params.category || 'General',
    language: params.language === 'ar' ? 'ar' : 'en',
    memberName: params.memberName || 'JOOD Member',
    count: 1,
    lastAskedAt: nowIso,
  };
  missedOfferQueriesStore.unshift(entry);
  if (missedOfferQueriesStore.length > 100) {
    missedOfferQueriesStore.pop();
  }
  return entry;
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.use(express.json({ limit: '10mb' }));

  app.post('/api/ai-jood/search', async (req, res) => {
    try {
      const rawQuery = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
      const language = req.body?.language === 'ar' ? 'ar' : 'en';
      const memberName =
        typeof req.body?.memberName === 'string' && req.body.memberName.trim()
          ? req.body.memberName.trim()
          : 'Member';
      const savedIds = Array.isArray(req.body?.savedIds)
        ? (req.body.savedIds.filter((id: unknown) => typeof id === 'string') as string[])
        : [];
      const contextOfferIds = Array.isArray(req.body?.contextOfferIds)
        ? (req.body.contextOfferIds.filter((id: unknown) => typeof id === 'string') as string[])
        : [];
      const chatHistory = Array.isArray(req.body?.chatHistory)
        ? (req.body.chatHistory.slice(-10) as { role: string; text: string }[])
        : [];

      if (!rawQuery || rawQuery.length > 400) {
        return res.status(400).json({
          error:
            language === 'ar'
              ? 'يرجى كتابة رسالة واضحة لا تتجاوز 400 حرف.'
              : 'Please enter a message under 400 characters.',
        });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({
          error:
            language === 'ar'
              ? 'مفتاح Gemini API غير مهيأ في إعدادات المشروع.'
              : 'GEMINI_API_KEY is not configured in project Secrets.',
        });
      }

      const catalogContext = OFFERS_DATA.map((offer) => {
        const loc = getLocalizedOffer(offer, language);
        const branchList = getLocalizedBranches(offer, language);
        return {
          id: offer.id,
          brand: `${offer.brand} (${loc.brand})`,
          category: offer.category,
          headline: offer.headline,
          subline: `${offer.subline} / ${loc.subline}`,
          location: `${offer.location} / ${loc.location}`,
          branchCount: branchList.length,
          branches: branchList.map((b) => `${b.name} — ${b.area}${b.distance ? ` (${b.distance})` : ''}`),
          distance: offer.distanceLabel ?? offer.nearbyLabel ?? '',
          openingHours: offer.hours ?? 'Daily 9:00 AM – 11:00 PM',
          terms: `${offer.terms} / ${loc.terms}`,
          description: offer.description,
          tags: offer.collectionTags ?? [],
          highlightMeta: offer.highlightMeta ?? '',
          isSavedOffline: savedIds.includes(offer.id),
        };
      });

      const systemInstruction =
        language === 'ar'
          ? `أنتِ "جود" (AI JOOD)، مساعدة ذكية ودودة ومتعاطفة لبرنامج امتيازات مؤسسة قطر (للموظف/العضو: ${memberName}).
تحدثي بأسلوب حواري طبيعي دافئ ومباشر كأنك رفيقة ذكية في الدوحة:
1) في التحيات والدردشة العامة (مثل: مرحباً، شكراً، كيف حالك، ساعديني) ردي بلطف ودفء واسألي كيف تشعر اليوم أو ما الذي تبحث عنه (isMissedOffer: false، matches: []).
2) عند التعبير عن المزاج أو الرغبة في عرض أو منتج أو مكان: تفاعلي مع مشاعر العضو أولاً بجملة دافئة ثم رشّحي أفضل العروض من availableOffers باستخدام معرفاتها الدقيقة (id)، واسألي سؤال متابعة طبيعي.
3) عند أسئلة المتابعة عن العروض المعروضة (مثل المسافة، الفروع، الساعات، الشروط، المقارنة): أجيبي بمحادثة سلسة من بيانات availableOffers و activeContextOfferIds (matches: [] إذا لم يطلب عروضاً جديدة).
4) مهم جداً — تتبع العروض غير المتوفرة (isMissedOffer): إذا طلب العضو علامة تجارية أو خدمة أو فئة محددة غير موجودة في availableOffers (مثل: ستاربكس، سينما، سيفورا، كارفور، جيم، أوبر، إلخ)، فلا تختلقي عرضاً غير موجود! اجعلي isMissedOffer: true واكتبي اسم الطلب المختصر في missedOfferTopic، وضعي matches: [] (أو اقترحي بديلاً قريباً فقط إذا كان مناسباً بوضوح مع التوضيح)، وأخبري العضو بلطف أن هذا العرض غير متوفر حالياً في جود وتم تسجيله لفريق العروض لتوفيره مستقبلاً.
5) قدّمي دائماً 2 إلى 3 اقتراحات متابعة قصيرة وطبيعية في followUpSuggestions.`
          : `You are JOOD (AI JOOD), a warm, witty, empathetic Arabic-female privilege concierge for Qatar Foundation members (speaking with ${memberName}).
Be genuinely conversational, natural, and responsive like a thoughtful human concierge:
1) For greetings, small talk, or thank-yous (e.g., "Hi", "Thanks", "What can you do?"), reply warmly in a natural 1-2 sentence chat tone and gently ask about their mood or plans today (set isMissedOffer: false, matches: []).
2) When the member shares a mood, craving, or plan, acknowledge how they feel first in a warm conversational sentence, recommend up to 3 best matching privileges strictly from availableOffers (exact id), and ask a natural follow-up question.
3) For follow-ups about activeContextOfferIds (distance, branches, hours, comparison, family suitability, redemption), answer conversationally and concisely using exact details from availableOffers (set matches: [] unless new offers are needed).
4) CRITICAL — Missed Offer Tracking (isMissedOffer): If the member asks for a specific brand, store, cuisine, or perk that is NOT present in availableOffers (for example: Starbucks, cinema tickets, Carrefour, Sephora, gym membership, Uber, etc.), NEVER invent a deal! Set isMissedOffer: true, set missedOfferTopic to a concise 1-4 word label (e.g. "Starbucks", "Cinema Tickets", "Gym Membership"), leave matches: [] (unless there is a very close direct substitute you mention gently while clarifying the requested one is missing), and let them know warmly that it's not on JOOD yet and you've logged their request for the JOOD Offers team.
5) Always provide 2-3 short, natural conversational followUpSuggestions.`;

      const responseSchema = {
        type: 'object',
        properties: {
          summary: {
            type: 'string',
            description: 'Warm, natural conversational response (1-3 sentences).',
          },
          suggestedCategory: {
            type: 'string',
            description: 'One of: All, Dining, Shopping, Wellness, Travel.',
          },
          isMissedOffer: {
            type: 'boolean',
            description:
              'True ONLY when the user requested a specific brand, perk, or offer category that is unavailable in availableOffers.',
          },
          missedOfferTopic: {
            type: 'string',
            description:
              'Short 1-4 word label for the missing offer/brand requested (empty string if isMissedOffer is false).',
          },
          matches: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                offerId: {
                  type: 'string',
                  description: 'Exact offer id from availableOffers.',
                },
                reason: {
                  type: 'string',
                  description: 'Short 3 to 7 word reason why this offer matches.',
                },
              },
              required: ['offerId', 'reason'],
            },
          },
          followUpSuggestions: {
            type: 'array',
            items: { type: 'string' },
            description: 'Up to 3 short natural conversational follow-up prompts.',
          },
        },
        required: ['summary', 'suggestedCategory', 'isMissedOffer', 'missedOfferTopic', 'matches', 'followUpSuggestions'],
      };

      const contentsPayload = JSON.stringify({
        userQuery: rawQuery,
        preferredLanguage: language,
        memberName,
        activeContextOfferIds: contextOfferIds,
        recentConversation: chatHistory,
        availableOffers: catalogContext,
      });

      let interaction;
      try {
        interaction = await ai.interactions.create({
          model: 'gemini-4-hydrogen',
          input: contentsPayload,
          system_instruction: systemInstruction,
          generation_config: { thinking_level: 'low' },
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: responseSchema,
          },
          store: false,
        });
      } catch (primaryErr) {
        const errText = primaryErr instanceof Error ? primaryErr.message : '';
        if (errText.includes('503') || errText.includes('UNAVAILABLE') || errText.includes('high demand')) {
          await new Promise((resolve) => setTimeout(resolve, 350));
          interaction = await ai.interactions.create({
            model: 'gemini-3.5-flash-lite',
            input: contentsPayload,
            system_instruction: systemInstruction,
            generation_config: { thinking_level: 'minimal' },
            response_format: {
              type: 'text',
              mime_type: 'application/json',
              schema: responseSchema,
            },
            store: false,
          });
        } else {
          throw primaryErr;
        }
      }

      const validIds = new Set(OFFERS_DATA.map((o) => o.id));
      const allowedCategories = new Set(['All', 'Dining', 'Shopping', 'Wellness', 'Travel']);
      const parsed = JSON.parse((interaction.output_text ?? '{}').trim()) as Partial<AiSearchResponsePayload>;

      const cleanMatches: AiMatchItem[] = Array.isArray(parsed.matches)
        ? parsed.matches
            .filter(
              (m): m is AiMatchItem =>
                Boolean(m) &&
                typeof m.offerId === 'string' &&
                validIds.has(m.offerId) &&
                typeof m.reason === 'string'
            )
            .filter((m, idx, arr) => arr.findIndex((x) => x.offerId === m.offerId) === idx)
        : [];

      const suggestedCategory =
        typeof parsed.suggestedCategory === 'string' &&
        allowedCategories.has(parsed.suggestedCategory)
          ? (parsed.suggestedCategory as AiSearchResponsePayload['suggestedCategory'])
          : 'All';

      const isMissedOffer = Boolean(parsed.isMissedOffer);
      const missedOfferTopic =
        typeof parsed.missedOfferTopic === 'string' ? parsed.missedOfferTopic.trim() : '';

      if (isMissedOffer) {
        recordMissedQuery({
          query: rawQuery,
          topic: missedOfferTopic || rawQuery,
          category: suggestedCategory,
          language,
          memberName,
        });
      }

      const payload: AiSearchResponsePayload = {
        summary:
          typeof parsed.summary === 'string' && parsed.summary.trim()
            ? parsed.summary.trim()
            : language === 'ar'
              ? `تم العثور على ${cleanMatches.length} عروض مناسبة لطلبك.`
              : `Found ${cleanMatches.length} matching privileges for your request.`,
        suggestedCategory,
        matches: cleanMatches,
        followUpSuggestions: Array.isArray(parsed.followUpSuggestions)
          ? parsed.followUpSuggestions
              .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
              .slice(0, 3)
          : [],
        isMissedOffer,
        missedOfferTopic,
      };

      return res.json(payload);
    } catch (error) {
      const rawMessage = error instanceof Error ? error.message : '';
      let cleanMessage =
        req.body?.language === 'ar'
          ? 'خدمة الذكاء الاصطناعي مزدحمة حالياً. يرجى المحاولة بعد قليل.'
          : 'AI JOOD is experiencing temporary high demand. Please retry in a moment.';

      if (rawMessage) {
        try {
          const parsedErr = JSON.parse(rawMessage) as { error?: { message?: string; code?: number } };
          if (parsedErr?.error?.code === 503) {
            cleanMessage =
              req.body?.language === 'ar'
                ? 'خدمة الذكاء الاصطناعي مزدحمة مؤقتاً. يرجى المحاولة مجدداً أو اختيار أحد أمثلة المزاج أعلاه.'
                : 'Live AI model is temporarily busy. Please tap Retry or pick a mood example above.';
          } else if (parsedErr?.error?.message) {
            cleanMessage = parsedErr.error.message;
          }
        } catch {
          if (!rawMessage.includes('503') && !rawMessage.includes('UNAVAILABLE')) {
            cleanMessage = rawMessage;
          }
        }
      }

      return res.status(503).json({ error: cleanMessage });
    }
  });

  app.post('/api/ai-jood/transcribe', async (req, res) => {
    try {
      const audioBase64 = typeof req.body?.audioBase64 === 'string' ? req.body.audioBase64.trim() : '';
      const mimeType = typeof req.body?.mimeType === 'string' ? req.body.mimeType.trim() : 'audio/webm';
      const language = req.body?.language === 'ar' ? 'ar' : 'en';

      if (!audioBase64) {
        return res.status(400).json({
          error: language === 'ar' ? 'لم يتم استلام مقطع صوتي.' : 'No audio recording received.',
        });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: 'GEMINI_API_KEY is not configured.' });
      }

      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.5-transcribe',
        input: [
          {
            type: 'audio',
            data: audioBase64,
            mime_type: mimeType,
          },
          {
            type: 'text',
            text:
              language === 'ar'
                ? 'اكتب النص المنطوق في هذا التسجيل الصوتي بدقة وبدون تعليقات إضافية.'
                : 'Transcribe the spoken words accurately in the speaker language with no extra commentary.',
          },
        ],
        store: false,
      });

      const transcript = (interaction.output_text ?? '').trim();
      return res.json({ transcript });
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Transcription failed.';
      return res.status(503).json({ error: msg });
    }
  });

  app.post('/api/ai-jood/tts', async (req, res) => {
    try {
      const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
      const language = req.body?.language === 'ar' ? 'ar' : 'en';

      if (!text || text.length > 1000) {
        return res.status(400).json({ error: 'Invalid TTS text length.' });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: 'GEMINI_API_KEY is not configured.' });
      }

      const cleanSpokenText = text.replace(/[•★]/g, '').replace(/\n+/g, '. ').trim();

      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text: cleanSpokenText,
            annotations: [
              {
                type: 'speech_metadata',
                style:
                  language === 'ar'
                    ? 'Warm, friendly, calm Arabic female concierge voice'
                    : 'Warm, friendly, articulate female concierge voice',
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [{ voice: 'Kore' }],
        },
        store: false,
      });

      const audioData = interaction.output_audio?.data;
      if (!audioData) {
        return res.status(502).json({ error: 'No audio returned from speech synthesizer.' });
      }

      return res.json({
        audioBase64: audioData,
        mimeType: interaction.output_audio?.mime_type || 'audio/wav',
      });
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Speech synthesis failed.';
      return res.status(503).json({ error: msg });
    }
  });

  app.get('/api/ai-jood/missed-queries', (_req, res) => {
    return res.json({ queries: missedOfferQueriesStore });
  });

  app.post('/api/ai-jood/missed-queries', (req, res) => {
    const query = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
    const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : query;
    const category = typeof req.body?.category === 'string' ? req.body.category.trim() : 'General';
    const language = req.body?.language === 'ar' ? 'ar' : 'en';
    const memberName =
      typeof req.body?.memberName === 'string' ? req.body.memberName.trim() : 'JOOD Member';

    if (!query) {
      return res.status(400).json({ error: 'Query is required.' });
    }

    const record = recordMissedQuery({ query, topic, category, language, memberName });
    return res.json({ record, queries: missedOfferQueriesStore });
  });

  app.post('/api/ai-jood/feedback', (req, res) => {
    const moodOutcome =
      req.body?.moodOutcome === 'much_better' ||
      req.body?.moodOutcome === 'little_better' ||
      req.body?.moodOutcome === 'same'
        ? req.body.moodOutcome
        : 'little_better';
    const rating =
      typeof req.body?.rating === 'number' && req.body.rating >= 1 && req.body.rating <= 5
        ? Math.round(req.body.rating)
        : 5;
    const tags = Array.isArray(req.body?.tags)
      ? (req.body.tags.filter((t: unknown) => typeof t === 'string') as string[]).slice(0, 6)
      : [];
    const comment = typeof req.body?.comment === 'string' ? req.body.comment.trim().slice(0, 300) : '';
    const messageCount = typeof req.body?.messageCount === 'number' ? req.body.messageCount : 0;
    const language = req.body?.language === 'ar' ? 'ar' : 'en';

    const record: AiFeedbackRecord = {
      id: `fb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      moodOutcome,
      rating,
      tags,
      comment,
      messageCount,
      language,
      createdAt: new Date().toISOString(),
    };
    aiFeedbackStore.unshift(record);
    if (aiFeedbackStore.length > 100) {
      aiFeedbackStore.pop();
    }

    return res.json({ ok: true, record });
  });

  app.post('/api/ai-jood/compose-email', async (req, res) => {
    try {
      const keywords = typeof req.body?.keywords === 'string' ? req.body.keywords.trim() : '';
      const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : 'General';
      const offerBrand =
        typeof req.body?.offerBrand === 'string' ? req.body.offerBrand.trim() : '';
      const offerHeadline =
        typeof req.body?.offerHeadline === 'string' ? req.body.offerHeadline.trim() : '';
      const offerLocation =
        typeof req.body?.offerLocation === 'string' ? req.body.offerLocation.trim() : '';
      const memberName =
        typeof req.body?.memberName === 'string' ? req.body.memberName.trim() : 'JOOD Member';
      const memberId = typeof req.body?.memberId === 'string' ? req.body.memberId.trim() : '';
      const memberEmail =
        typeof req.body?.memberEmail === 'string' ? req.body.memberEmail.trim() : '';
      const language = req.body?.language === 'ar' ? 'ar' : 'en';

      if (keywords.length < 2 || keywords.length > 240) {
        return res.status(400).json({
          error:
            language === 'ar'
              ? 'يرجى إدخال كلمات مفتاحية واضحة للمشكلة (من 2 إلى 240 حرفاً).'
              : 'Please enter 2 to 240 characters of issue keywords.',
        });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({
          error:
            language === 'ar'
              ? 'مفتاح Gemini API غير مهيأ في إعدادات المشروع.'
              : 'GEMINI_API_KEY is not configured in project Secrets.',
        });
      }

      const composeConfig = {
        systemInstruction:
          language === 'ar'
            ? `أنت مساعد جود الذكي (AI JOOD) في برنامج امتيازات مؤسسة قطر. مهمتك مساعدة العضو الأساسي في صياغة بريد إلكتروني منسق ومرتب بفقرات واضحة وفواصل أسطر (\\n\\n) إلى فريق دعم جود (pprogram@qf.org.qa).
يجب أن يتبع حقل body هذا التنسيق الدقيق بفواصل أسطر حقيقية:
1) التحية في سطر مستقل: "مرحباً فريق دعم جود،"
2) سطر فارغ ثم فقرة واضحة من سطرين تشرح المشكلة بناءً على الكلمات المفتاحية واسم العرض المحدد (إن وجد).
3) سطر فارغ ثم قائمة تفاصيل بنقاط (•) تتضمن العرض والموقع ومعرّف العضوية.
4) سطر فارغ ثم جملة ختامية مهذبة لطلب المساعدة.
5) سطر فارغ ثم التوقيع في أسطر منفصلة:
مع خالص التحية،
${memberName}`
            : `You are AI JOOD, the Qatar Foundation JOOD Privilege Program assistant. Draft a cleanly formatted, professional support email from a JOOD Prime Member to JOOD Support (pprogram@qf.org.qa).
CRITICAL FORMATTING RULE for the "body" string: You MUST include real newline characters (\\n\\n between sections, \\n between signature lines) formatted exactly like a proper email:

Dear JOOD Support Team,

[1-2 clear sentences explaining the issue based on the keywords and selected offer, if provided.]

• Topic: [topic]
${offerBrand ? `• Offer: ${offerBrand}${offerHeadline ? ` (${offerHeadline})` : ''}\n${offerLocation ? `• Location: ${offerLocation}\n` : ''}` : ''}• Member ID: ${memberId || 'N/A'}

[1 polite sentence requesting assistance or follow-up.]

Best regards,
${memberName}`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subject: {
              type: Type.STRING,
              description: 'Concise email subject line under 90 characters.',
            },
            body: {
              type: Type.STRING,
              description:
                'Properly formatted multi-paragraph support email body with \\n\\n breaks between greeting, body, bulleted summary, closing, and multi-line signature.',
            },
          },
          required: ['subject', 'body'],
        },
      };

      const contentsPayload = JSON.stringify({
        keywords,
        topic,
        selectedOffer: offerBrand
          ? { brand: offerBrand, headline: offerHeadline, location: offerLocation }
          : null,
        memberName,
        memberId,
        memberEmail,
        language,
        supportAddress: 'pprogram@qf.org.qa',
      });

      let response;
      try {
        response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: contentsPayload,
          config: {
            ...composeConfig,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        });
      } catch (primaryErr) {
        const errText = primaryErr instanceof Error ? primaryErr.message : '';
        if (errText.includes('503') || errText.includes('UNAVAILABLE') || errText.includes('high demand')) {
          await new Promise((resolve) => setTimeout(resolve, 350));
          response = await ai.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: contentsPayload,
            config: {
              ...composeConfig,
              thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
            },
          });
        } else {
          throw primaryErr;
        }
      }

      const parsed = JSON.parse((response.text ?? '{}').trim()) as {
        subject?: string;
        body?: string;
      };

      const subject = typeof parsed.subject === 'string' ? parsed.subject.trim() : '';
      let body = typeof parsed.body === 'string' ? parsed.body.trim() : '';

      if (body && !body.includes('\n')) {
        body = body
          .replace(/^(Dear [^,]+,|Hello [^,]+,|مرحباً[^،,]*[،,])\s+/i, '$1\n\n')
          .replace(/\s+(Best regards,|Kind regards,|Sincerely,|Thank you,|مع خالص التحية،|مع أطيب التحيات،)/i, '\n\n$1')
          .replace(/(Best regards,|Kind regards,|Sincerely,|مع خالص التحية،|مع أطيب التحيات،)\s+/i, '$1\n');
      }

      if (!subject || !body) {
        return res.status(502).json({
          error:
            language === 'ar'
              ? 'تعذر صياغة البريد الإلكتروني حالياً. يرجى المحاولة مجدداً.'
              : 'Could not draft the email right now. Please try again.',
        });
      }

      return res.json({ subject, body });
    } catch (error) {
      const rawMessage = error instanceof Error ? error.message : '';
      let cleanMessage =
        req.body?.language === 'ar'
          ? 'خدمة الذكاء الاصطناعي مزدحمة حالياً. يرجى المحاولة بعد قليل.'
          : 'AI JOOD is temporarily busy. Please try again in a moment.';

      if (rawMessage) {
        try {
          const parsedErr = JSON.parse(rawMessage) as { error?: { message?: string; code?: number } };
          if (parsedErr?.error?.message) {
            cleanMessage = parsedErr.error.message;
          }
        } catch {
          if (!rawMessage.includes('503') && !rawMessage.includes('UNAVAILABLE')) {
            cleanMessage = rawMessage;
          }
        }
      }

      return res.status(503).json({ error: cleanMessage });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : { server: httpServer },
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
