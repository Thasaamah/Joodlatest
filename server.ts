import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { OFFERS_DATA, getLocalizedOffer } from './src/data/joodData.ts';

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
        return {
          id: offer.id,
          brand: `${offer.brand} (${loc.brand})`,
          category: offer.category,
          headline: offer.headline,
          subline: `${offer.subline} / ${loc.subline}`,
          location: `${offer.location} / ${loc.location}`,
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
            ? 'أنت مساعد جود الذكي (AI JOOD) لبرنامج امتيازات مؤسسة قطر. قد يطلب المستخدم توصية حسب مزاجه، ثم يسأل أسئلة متابعة مباشرة مثل: كم يبعد المتجر؟ أو ما هي ساعات العمل؟ أو كيف أستخدم العرض؟. إذا كان سؤال المستخدم متابعةً عن العروض النشطة في activeContextOfferIds (مثل المسافة أو أوقات الدوام أو طريقة الاسترداد)، فأجب مباشرة وباختصار ووضوح في حقل summary باستخدام بيانات distance و openingHours و terms من availableOffers، ويمكنك ترك قائمة matches فارغة إذا لم يطلب عروضاً جديدة. أما إذا طلب عروضاً جديدة فاختر أفضل العروض المطابقة باستخدام معرفاتها الدقيقة (id)، واقترح 2 إلى 3 أسئلة متابعة قصيرة.'
            : 'You are AI JOOD, a simple conversational privilege concierge for Qatar Foundation members. A user may first ask by mood/need (e.g. stressed, coffee, shopping), and then ask natural follow-up questions like "how far is the shop?", "what is the branch timing?", or "how do I redeem?". If the user is asking a follow-up question about the activeContextOfferIds (such as distance, opening hours, location, or redemption terms), answer directly and concisely in summary using the exact distance, openingHours, location, and terms from availableOffers (you may leave matches empty if no new offers are requested). If they ask for offer recommendations, pick matching offers strictly from availableOffers using exact id values. Always provide 2-3 helpful short followUpSuggestions.',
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

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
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

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
