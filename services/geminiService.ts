import { GoogleGenAI } from "@google/genai";
import { PracticeContent, PracticeCategory, PracticeMode } from "../types";

// Fallback content library for offline or API failure scenarios
const FALLBACK_CONTENT: Record<string, string[]> = {
  general: [
    "সূর্য পূর্ব দিকে উদিত হয় এবং পশ্চিম দিকে অস্ত যায়। পৃথিবী সূর্যের চারদিকে ঘোরে।",
    "বাংলাদেশ একটি নদীমাতৃক দেশ। এদেশের প্রকৃতি খুব সুন্দর। সবুজ শ্যামল এই দেশ।",
    "সততাই সর্বোৎকৃষ্ট পন্থা। সর্বদা সত্য কথা বলবে। মিথ্যা বলা মহাপাপ।",
    "সময়ের এক ফোঁড়, অসময়ের দশ ফোঁড়। সময়ের কাজ সময়ে করা উচিত।"
  ],
  daily_conversation: [
    "কেমন আছেন? আমি ভালো আছি। আপনি কেমন আছেন? বাড়ির সবাই কেমন আছে?",
    "আজকের আবহাওয়া খুব সুন্দর। চলো বিকেলে ঘুরতে যাই। পার্কে হাঁটতে ভালো লাগবে।",
    "আপনি কি চা খাবেন? না, আমি কফি পছন্দ করি। এক কাপ কফি দিন।",
    "দোকানটি কখন খুলবে? সকাল ১০টায়। আমার কিছু কেনাকাটা করার আছে।"
  ],
  literature: [
    "মেঘের কোলে রোদ হেসেছে, বাদল গেছে টুটি। আজ আমাদের ছুটি ও ভাই, আজ আমাদের ছুটি।",
    "বহে নিরন্তর অনন্ত আনন্দধারা। বাজে বাজে রম্যবীণা বাজে।",
    "মরিতে চাহি না আমি সুন্দর ভুবনে, মানবের মাঝে আমি বাঁচিবারে চাই।",
    "নীল আকাশের নিচে আমি রাস্তা চলেছি একা। পথের ধারে ফুটে আছে নাম না জানা ফুল।"
  ],
  technical: [
    "কম্পিউটার একটি ইলেকট্রনিক যন্ত্র। এটি তথ্য প্রক্রিয়াকরণ করে। আধুনিক যুগে কম্পিউটার অপরিহার্য।",
    "কৃত্রিম বুদ্ধিমত্তা বা এআই বর্তমান বিশ্বের সবচেয়ে আলোচিত প্রযুক্তি। এটি মানুষের মতো চিন্তা করতে পারে।",
    "ইন্টারনেট হলো তথ্যের ভাণ্ডার। এর মাধ্যমে মুহূর্তেই বিশ্বের যেকোনো প্রান্তের খবর জানা যায়।",
    "সফটওয়্যার হলো একগুচ্ছ নির্দেশাবলি যা কম্পিউটারকে কাজ করতে সাহায্য করে।"
  ],
  news: [
    "আজ সারাদেশে বৃষ্টির সম্ভাবনা রয়েছে। তাপমাত্রা কিছুটা কমতে পারে।",
    "বাংলাদেশের ক্রিকেট দল আজ জিম্বাবুয়ের বিপক্ষে মাঠে নামছে। খেলা শুরু হবে দুপুর ২টায়।",
    "বইমেলায় আজ প্রচুর ভিড়। নতুন বইয়ের গন্ধে মাতোয়ারা পাঠক সমাজ।",
    "পদ্মা সেতু উদ্বোধনের পর দক্ষিণাঞ্চলের যোগাযোগ ব্যবস্থায় বৈপ্লবিক পরিবর্তন এসেছে।"
  ]
};

// Safe environment variable access
const getApiKey = () => {
  if (typeof process !== 'undefined' && process.env) {
    return process.env.API_KEY || '';
  }
  return '';
};

const ai = new GoogleGenAI({ apiKey: getApiKey() });

const getRandomFallback = (category: PracticeCategory): string => {
  // Map complex categories to simple fallback keys if needed
  let key = category;
  if (!FALLBACK_CONTENT[key]) key = 'general';
  
  const contents = FALLBACK_CONTENT[key];
  return contents[Math.floor(Math.random() * contents.length)];
};

export const generatePracticeContent = async (
    difficulty: 'easy' | 'medium' | 'hard',
    category: PracticeCategory,
    mode: PracticeMode = 'standard'
): Promise<PracticeContent> => {
  // 1. Check for API Key or Offline Status
  const apiKey = getApiKey();
  
  if (!apiKey || !navigator.onLine) {
    console.warn("Using offline/fallback content (No API Key or Offline).");
    return {
        text: getRandomFallback(category),
        category: `${category} (Offline)`,
        mode: mode
    };
  }

  const categoryPrompts: Record<PracticeCategory, string> = {
    general: "general everyday topics",
    daily_conversation: "realistic dialogue, casual questions and answers, and daily life interactions. Use conversational Bangla.",
    literature: "classic literary style, storytelling, rich vocabulary, and poetic descriptions. Use Sadhubhasha or standard formal Cholito.",
    technical: "modern technology, science, mathematics, or formal business terminology.",
    news: "current events, politics, sports, weather, or economics."
  };

  const difficultyPrompts = {
    easy: "Generate very simple sentences with basic vocabulary. Avoid complex conjuncts (Juktoborno) where possible.",
    medium: "Generate standard sentences with moderate vocabulary. Include some common conjuncts.",
    hard: "Generate complex sentences with advanced vocabulary and frequent/difficult conjuncts (Juktoborno)."
  };

  let prompt = "";

  if (mode === 'news_reporter') {
      prompt = `
        Act as a Senior Bangla News Editor for a major newspaper like Prothom Alo or The Daily Star. 
        Generate a realistic news report for typing practice.
        
        Configuration:
        - Mode: News Reporter (Structured)
        - Difficulty: ${difficulty}
        - Topic: ${categoryPrompts[category]}
        
        Structure Requirements:
        1. Headline: A professional, catchy headline (max 8-10 words).
        2. Dateline: [Location]: 
        3. Body: A substantial news report consisting of 2-3 short paragraphs. Total length should be 80-120 words to allow for extended typing practice.
        4. Tone: Formal, objective, journalistic Bangla.
        
        Example Output Format:
        মেট্রোরেলের ভাড়ায় ১৫ শতাংশ ভ্যাট আরোপের সিদ্ধান্ত প্রত্যাহার
        
        ঢাকা: মেট্রোরেলের ভাড়ার ওপর ১৫ শতাংশ মূল্য সংযোজন কর (ভ্যাট) আরোপের সিদ্ধান্ত থেকে সরে এসেছে জাতীয় রাজস্ব বোর্ড (এনবিআর)। আজ বৃহস্পতিবার এনবিআরের এক বিশেষ আদেশে এ তথ্য জানানো হয়েছে। এতে বলা হয়, যাত্রীদের সুবিধার্থে আগামী বছরের জুন পর্যন্ত ভ্যাট মওকুফ সুবিধা বহাল থাকবে।
        
        এর আগে এনবিআর জানিয়েছিল, জুলাই মাস থেকে মেট্রোরেলের টিকিটের ওপর ভ্যাট আরোপ করা হবে। তবে সাধারণ মানুষের দাবির মুখে সরকার এই সিদ্ধান্ত পরিবর্তন করল।

        Instructions:
        - Output ONLY the Bangla text.
        - Ensure single newlines between paragraphs.
        - Do not use Markdown.
      `;
  } else {
      prompt = `
        Act as a Bangla Typing Tutor. Generate a paragraph of Bangla text for typing practice.
        
        Configuration:
        - Topic Category: ${categoryPrompts[category]}
        - Difficulty Level: ${difficulty}
        
        Instructions:
        1. ${difficultyPrompts[difficulty]}
        2. Ensure the content fits the requested topic strictly.
        3. Length: Approximately 40-60 words.
        4. Output ONLY the raw Bangla text. No English translations, no markdown formatting, no JSON.
        5. Ensure valid Unicode characters for Bangla.
      `;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });

    let text = response.text?.trim() || "";
    // Clean up any markdown if present
    text = text.replace(/```json|```|"/g, '').trim();

    // Ensure we have clean newlines for news mode
    if (mode === 'news_reporter') {
        // Ensure proper spacing but preserve intentional newlines for headlines/paragraphs
        text = text.replace(/\r\n/g, '\n');
    } else {
        // Standard mode usually implies single paragraph
        text = text.replace(/\n/g, ' ');
    }

    if (!text) throw new Error("Empty response");

    return {
      text: text,
      category: `${category} (${difficulty})`,
      mode: mode
    };

  } catch (error) {
    console.error("Gemini API Error, switching to fallback:", error);
    return {
      text: getRandomFallback(category),
      category: `${category} (Fallback)`,
      mode: mode
    };
  }
};