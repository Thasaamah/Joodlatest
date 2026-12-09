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

interface AiMatchItem {
  offerId: string;
  reason: string;
}

interface AiSearchResponsePayload {
  summary: string;
  suggestedCategory: 'All' | 'Dining' | 'Shopping' | 'Wellness' | 'Travel';
  matches: AiMatchItem[];
  followUpSuggestions: string[];
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.use(express.json());

  app.post('/api/ai-jood/search', async (req, res) => {
    try {
      const rawQuery = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
      const language = req.body?.language === 'ar' ? 'ar' : 'en';
      const savedIds = Array.isArray(req.body?.savedIds)
        ? (req.body.savedIds.filter((id: unknown) => typeof id === 'string') as string[])
        : [];
      const contextOfferIds = Array.isArray(req.body?.contextOfferIds)
        ? (req.body.contextOfferIds.filter((id: unknown) => typeof id === 'string') as string[])
        : [];
      const chatHistory = Array.isArray(req.body?.chatHistory)
        ? (req.body.chatHistory.slice(-6) as { role: string; text: string }[])
        : [];

      if (!rawQuery || rawQuery.length > 280) {
        return res.status(400).json({
          error:
            language === 'ar'
              ? 'يرجى كتابة سؤال واضح لا يتجاوز 280 حرفاً.'
              : 'Please enter a search prompt under 280 characters.',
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

      const requestConfig = {
        systemInstruction:
          language === 'ar'
            ? 'أنت مساعد جود الذكي (AI JOOD) لبرنامج امتيازات مؤسسة قطر. قد يطلب المستخدم توصية حسب مزاجه، ثم يسأل أسئلة متابعة مباشرة مثل: كم يبعد المتجر؟ أو ما هي الفروع المتاحة؟ أو ما هي ساعات العمل؟. استخدم بيانات branchCount و branches و distance و openingHours و terms من availableOffers للإجابة بدقة واختصار. إذا طلب عروضاً جديدة فاختر أفضل العروض المطابقة باستخدام معرفاتها الدقيقة (id)، واقترح 2 إلى 3 أسئلة متابعة قصيرة.'
            : 'You are AI JOOD, a simple conversational privilege concierge for Qatar Foundation members. A user may first ask by mood/need (e.g. stressed, coffee, shopping), and then ask natural follow-up questions like "how far is the shop?", "which branches are available?", "what is the branch timing?", or "how do I redeem?". If asking about activeContextOfferIds (distance, branches, opening hours, or redemption terms), answer directly and concisely in summary using exact branchCount, branches, distance, openingHours, location, and terms from availableOffers (leaving matches empty if no new offers are requested). When recommending offers, pick strictly from availableOffers using exact id values. Always provide 2-3 helpful short followUpSuggestions.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.STRING,
              description: 'Concise conversational answer or summary (1-3 short sentences or bullet lines).',
            },
            suggestedCategory: {
              type: Type.STRING,
              description: 'One of: All, Dining, Shopping, Wellness, Travel.',
            },
            matches: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  offerId: {
                    type: Type.STRING,
                    description: 'Exact offer id from availableOffers.',
                  },
                  reason: {
                    type: Type.STRING,
                    description: 'Short 3 to 7 word explanation why this offer matches.',
                  },
                },
              },
            },
            followUpSuggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING,
              },
              description: 'Up to 3 short natural-language follow-up questions.',
            },
          },
        },
      };

      const contentsPayload = JSON.stringify({
        userQuery: rawQuery,
        preferredLanguage: language,
        activeContextOfferIds: contextOfferIds,
        recentConversation: chatHistory,
        availableOffers: catalogContext,
      });

      let response;
      try {
        response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: contentsPayload,
          config: {
            ...requestConfig,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        });
      } catch (primaryErr) {
        const errText = primaryErr instanceof Error ? primaryErr.message : '';
        if (errText.includes('503') || errText.includes('UNAVAILABLE') || errText.includes('high demand')) {
          await new Promise((resolve) => setTimeout(resolve, 350));
          response = await ai.models.generateContent({
            model: 'gemini-3.1-flash-lite',
            contents: contentsPayload,
            config: {
              ...requestConfig,
              thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
            },
          });
        } else {
          throw primaryErr;
        }
      }

      const validIds = new Set(OFFERS_DATA.map((o) => o.id));
      const allowedCategories = new Set(['All', 'Dining', 'Shopping', 'Wellness', 'Travel']);
      const parsed = JSON.parse((response.text ?? '{}').trim()) as Partial<AiSearchResponsePayload>;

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
            model: 'gemini-3.1-flash-lite',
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

      // Guarantee crisp paragraph & signature line breaks if model returned single-line text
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
