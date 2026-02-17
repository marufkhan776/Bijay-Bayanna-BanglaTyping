

import { LessonSection, Badge } from '../types';
import { Flame, Zap, Target, Medal, Star, Clock, Trophy, Crown, Grid } from 'lucide-react';

export const CURRICULUM: LessonSection[] = [
  // ... (Previous sections remain unchanged: sec_index_fj to sec_bangla_numbers) ...
  // --- INDEX FINGERS (F & J) ---
  {
    id: 'sec_index_fj',
    title: 'Index Fingers (F & J)',
    description: 'Phase 1: Master the core anchors. F (অ/া) and J (ক/খ).',
    lessons: [
      {
        id: 'l_fj_p1',
        title: 'Phase 1: F & J Letters',
        description: 'Practice individual characters: ক, খ, অ, া',
        content: 'ক ক ক ক খ খ খ খ অ অ অ অ া া া া ক খ অ া ক ক খ খ অ অ ক খ ক খ ক ক ক ক খ খ খ খ অ অ অ অ া া া া ক খ ক খ অ া অ া কখ অা কখ অা',
        difficulty: 'beginner',
        minWpm: 15,
        minAccuracy: 90
      },
      {
        id: 'l_fj_p2',
        title: 'Phase 2: F & J Patterns',
        description: 'Combine letters: কা, খা, কখ, খক',
        content: 'কা খা কা খা কখ খক অক অখ কা খা অক অখ ককা খখা কখ খক কা খা কা খা কখ খক অক অখ কা খা অক অখ ককা খখা কখ খক কা খা অখ অক খক কখ',
        difficulty: 'beginner',
        minWpm: 18,
        minAccuracy: 92
      },
      {
        id: 'l_fj_p3',
        title: 'Phase 3: F & J Words',
        description: 'Type real words using F and J keys.',
        content: 'কাক খাক কাকা খা কাকা খাক কাক খা কাকা খাক কাক কাক খাক কাকা খা কাকা খাক কাক খা কাকা খাক কাক কাক খাক কাকা খা কাকা খাক কাক খা কাকা খাক কাক',
        difficulty: 'beginner',
        minWpm: 20,
        minAccuracy: 94
      },
      {
        id: 'l_fj_mastery',
        title: 'Section Mastery: Real World',
        description: 'Final Exam: Endurance test using only F & J keys.',
        content: 'কাকা কাক খাক। খাক কাকা খাক। অখ খা। কাক অখ খা। কাকা খা খা। অ আ ক খ। কাক খাক কাকা। খাক খাক কাকা। অখ কাকা খা। কাক খাক। কাকা কাক খাক। খাক কাকা খাক। অখ খা। কাক অখ খা। কাকা খা খা। অ আ ক খ। কাক খাক কাকা। খাক খাক কাকা। অখ কাকা খা। কাক খাক। কাকা কাক খাক। খাক কাকা খাক। অখ খা।',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 95
      }
    ]
  },

  // --- MIDDLE FINGERS (D & K) ---
  {
    id: 'sec_middle_dk',
    title: 'Middle Fingers (D & K)',
    description: 'Phase 2: Add D (ি/ী) and K (ত/থ) to your arsenal.',
    lessons: [
      {
        id: 'l_dk_p1',
        title: 'Phase 1: D & K Letters',
        description: 'Practice characters: ত, থ, ি, ী',
        content: 'ত ত ত ত থ থ থ থ ি ি ি ি ী ী ী ী ত থ ি ী ত ত থ থ ত ত ত ত থ থ থ থ ি ি ি ি ী ী ী ী ত থ ি ী ত ত থ থ ততি থথী ততি থথী',
        difficulty: 'beginner',
        minWpm: 18,
        minAccuracy: 90
      },
      {
        id: 'l_dk_p2',
        title: 'Phase 2: D & K Patterns',
        description: 'Mix with F & J: তি, তী, থি, থী, কি, কী',
        content: 'তি তী থি থী কি কী খি খী তিতা থিথি কিকি খিখি তি তী থি থী তি তী থি থী কি কী খি খী তিতা থিথি কিকি খিখি তি তী থি থী তিত তীত থিত থীত কিত কীত',
        difficulty: 'beginner',
        minWpm: 20,
        minAccuracy: 92
      },
      {
        id: 'l_dk_p3',
        title: 'Phase 3: D & K Words',
        description: 'Words using F, J, D, K keys.',
        content: 'কত কথা তাত তিতা তিথি কিতাব কত কথা তিতা তাত তিথি কথা কত কথা তাত তিতা তিথি কিতাব কত কথা তিতা তাত তিথি কথা কত কথা তাত তিতা তিথি কিতাব',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 94
      },
      {
        id: 'l_dk_mastery',
        title: 'Section Mastery: Real World',
        description: 'Final Exam: Long text using Index & Middle fingers.',
        content: 'অতীতে কত কথা। তিথির কিতাব তিতা। কত তিতা কথা। কিতাব কিতাব। অতীতে কত তিথি। তিতা তাত। কথা কত কিতাব। তিথি কত কথা কয়। তিতা কিতাব। অতীতে কত কথা। তিথির কিতাব তিতা। কত তিতা কথা। কিতাব কিতাব। অতীতে কত তিথি। তিতা তাত। কথা কত কিতাব। তিথি কত কথা কয়। তিতা কিতাব। অতীতে কত কথা। তিথির কিতাব তিতা।',
        difficulty: 'intermediate',
        minWpm: 30,
        minAccuracy: 95
      }
    ]
  },

  // --- RING FINGERS (S & L) ---
  {
    id: 'sec_ring_sl',
    title: 'Ring Fingers (S & L)',
    description: 'Phase 3: Add S (ু/ূ) and L (দ/ধ).',
    lessons: [
      {
        id: 'l_sl_p1',
        title: 'Phase 1: S & L Letters',
        description: 'Practice characters: দ, ধ, ু, ূ',
        content: 'দ দ দ দ ধ ধ ধ ধ ু ু ু ু ূ ূ ূ ূ দ ধ ু ূ দ দ ধ ধ দ দ দ দ ধ ধ ধ ধ ু ু ু ু ূ ূ ূ ূ দ ধ ু ূ দ দ ধ ধ দু দূ ধু ধূ দু দূ ধু ধূ',
        difficulty: 'beginner',
        minWpm: 20,
        minAccuracy: 90
      },
      {
        id: 'l_sl_p2',
        title: 'Phase 2: S & L Patterns',
        description: 'Mix all keys: দু, ধূ, কু, খু, তু, থু',
        content: 'দু ধূ দি ধী কু কূ খু খূ তু তূ থু থূ দুধু ধুধু কুখু তুথু দু ধূ দি ধী কু কূ খু খূ তু তূ থু থূ দুধু ধুধু কুখু তুথু দুদ দুধ ধুধ ধুতু থুথু',
        difficulty: 'intermediate',
        minWpm: 22,
        minAccuracy: 92
      },
      {
        id: 'l_sl_p3',
        title: 'Phase 3: S & L Words',
        description: 'Words using F, J, D, K, S, L.',
        content: 'দুধ দাদা দাদি খুদ খুকি কাকু দুখ কুতু কথা দাদা দুধ খুকি দুধ দাদা দাদি খুদ খুকি কাকু দুখ কুতু কথা দাদা দুধ খুকি দুধ দাদা দাদি খুদ খুকি কাকু দুখ',
        difficulty: 'intermediate',
        minWpm: 28,
        minAccuracy: 95
      },
      {
        id: 'l_sl_mastery',
        title: 'Section Mastery: Real World',
        description: 'Final Exam: Massive content with Index, Middle & Ring fingers.',
        content: 'দাদু দুধ খায়। উদাস দাদি কথা কয়। ধুধু বালুচর। কুতু কুতু খেলা। খুদ কুঁড়া খায়। দাদ লুতুপুতু। দাদি দুধ দাও। উদাস দুপুর। দাদু দুধ খায়। উদাস দাদি কথা কয়। ধুধু বালুচর। কুতু কুতু খেলা। খুদ কুঁড়া খায়। দাদ লুতুপুতু। দাদি দুধ দাও। উদাস দুপুর। কাকু কথা কয়। খুকি দুধ খায়। দাদু দুধ খায়। উদাস দাদি কথা কয়।',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      }
    ]
  },

  // --- PINKY FINGERS (A & ;) ---
  {
    id: 'sec_pinky_a',
    title: 'Pinky Fingers (A & ;)',
    description: 'Phase 4: Add A (ৃ/র্) and ; (Punctuation).',
    lessons: [
      {
        id: 'l_a_p1',
        title: 'Phase 1: A & ; Letters',
        description: 'Practice: ঋ-কার (ৃ) and Semicolon (;)',
        content: 'ৃ ৃ ৃ ৃ ; ; ; ; ক্ খ্ ৃ ; ৃ ; ত্ থ্ ৃ ; ৃ ৃ ৃ ৃ ; ; ; ; ক্ খ্ ৃ ; ৃ ; ত্ থ্ ৃ ; কৃ খৃ তৃ থৃ দৃ ধৃ কৃ; খৃ; তৃ;',
        difficulty: 'intermediate',
        minWpm: 20,
        minAccuracy: 90
      },
      {
        id: 'l_a_p2',
        title: 'Phase 2: Ri-Kar Patterns',
        description: 'Combine Ri-Kar with consonants: কৃ, খৃ, তৃ',
        content: 'কৃ খৃ তৃ থৃ দৃ ধৃ কৃ খৃ তৃ থৃ দৃ ধৃ কাকা; দাদা; খুকি; কৃ খৃ তৃ থৃ দৃ ধৃ কৃ খৃ তৃ থৃ দৃ ধৃ কাকা; দাদা; খুকি; কৃতি ধৃতি অকৃত',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 92
      },
      {
        id: 'l_a_p3',
        title: 'Phase 3: Home Row Mastery',
        description: 'Words utilizing the full home row.',
        content: 'কৃত ধৃত তৃণ অকৃত কাকা; দাদা; দুধ; কত; কথা; কৃত ধৃত কৃত ধৃত তৃণ অকৃত কাকা; দাদা; দুধ; কত; কথা; কৃত ধৃত কৃত ধৃত তৃণ অকৃত কাকা; দাদা; দুধ; কত; কথা;',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 95
      }
    ]
  },

  // --- HOME ROW INTEGRATION ---
  {
    id: 'sec_homerow_integration',
    title: 'Home Row Integration',
    description: 'Master hand coordination and patterns: ASDF, JKL;, and combinations.',
    lessons: [
      {
        id: 'l_home_left',
        title: 'Left Hand (ASDF)',
        description: 'Drill the left hand sequence: A S D F (ৃ ু ি া)',
        content: 'ৃ ু ি া া ি ু ৃ ৃুিা ািুৃ ৃুিা অ আ াা িি ুু ৃৃ ৃ ু ি া া ি ু ৃ ৃুিা ািুৃ ৃুিা অ আ াা িি ুু ৃৃ আসডিএফ এফডিএসএ আসডিএফ',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 93
      },
      {
        id: 'l_home_right',
        title: 'Right Hand (JKL;)',
        description: 'Drill the right hand sequence: J K L ; (ক ত দ ;)',
        content: 'ক ত দ ; ; দ ত ক কতদ; ;দতক কক তত দদ ;; ককতদ; কাকা; ক ত দ ; ; দ ত ক কতদ; ;দতক কক তত দদ ;; ককতদ; কাকা; জেকেএল; ;এলকেজে',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 93
      },
      {
        id: 'l_home_outer',
        title: 'Outer Pairs (AS & ;L)',
        description: 'Coordinate Pinky & Ring fingers: AS and ;L',
        content: 'ৃু ;দ দ; ুৃ ৃু;দ দ;ুৃ অ আ ঋ উ ঊ দ ধ ; : আস ;ল ৃু ;দ দ; ুৃ ৃু;দ দ;ুৃ অ আ ঋ উ ঊ দ ধ ; : আস ;ল আ; সল ;স লআ',
        difficulty: 'intermediate',
        minWpm: 28,
        minAccuracy: 95
      },
      {
        id: 'l_home_inner',
        title: 'Inner Pairs (DF & KJ)',
        description: 'Coordinate Index & Middle fingers: DF and KJ',
        content: 'িা তক কতা িাতক তকিা কত কি কিতা তাত কাকা ডিএফ কেজে িা তক কতা িাতক তকিা কত কি কিতা তাত কাকা ডিএফ কেজে িাক তিক তিত কিক',
        difficulty: 'intermediate',
        minWpm: 28,
        minAccuracy: 95
      },
      {
        id: 'l_home_mastery',
        title: 'Home Row Final Exam',
        description: 'Complete mastery test for the entire Home Row.',
        content: 'তৃণ ধৃত; অকৃত কাজ; দাদি, দুধ দাও; কাকা, খাক; ধৃত তৃণ; কৃত কাজ; অকৃত কথা; দাদু, উদাস; ধৃত তৃণ; কৃত কাজ; দাদি, দুধ দাও; কাকা, খাক; ধৃত তৃণ; কৃত কাজ; অকৃত কথা; দাদু, উদাস; তৃণ ধৃত; অকৃত কাজ; দাদি, দুধ দাও; কাকা, খাক; ধৃত তৃণ; কৃত কাজ; অকৃত কথা; দাদু দুধ খায়; উদাস দাদি কথা কয়; ধুধু বালুচর;',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 97
      }
    ]
  },

  // --- INDEX FINGERS EXTENSION (G & H) ---
  {
    id: 'sec_index_gh',
    title: 'Index Fingers Extension (G & H)',
    description: 'Expand to the center column. Master G (Link/Dari) and H (Bo/Bho).',
    lessons: [
      {
        id: 'l_gh_p1',
        title: 'Phase 1: G & H Letters',
        description: 'Practice: ব (Bo), ভ (Bho), । (Dari) & Link (্)',
        content: 'ব ব ব ভ ভ ভ । । ব ভ । ব ভ । ব্ ভ্ বব ভভ ।। বব ব ব ব ভ ভ ভ । । ব ভ । ব ভ । ব্ ভ্ বব ভভ ।। বব বভ। বভ। ববভভ',
        difficulty: 'intermediate',
        minWpm: 20,
        minAccuracy: 92
      },
      {
        id: 'l_gh_p2',
        title: 'Phase 2: G & H Patterns',
        description: 'Combine G & H with vowels: বা, ভি, ভূ, বে',
        content: 'বা ভা বি ভি বু ভূ ব্ ভ্ বব ভভ বাব ভাব। বিভা। অভাব। বা ভা বি ভি বু ভূ ব্ ভ্ বব ভভ বাব ভাব। বিভা। অভাব। বিভূতি ভূতি ভাবুক অভাব',
        difficulty: 'intermediate',
        minWpm: 22,
        minAccuracy: 93
      },
      {
        id: 'l_gh_p3',
        title: 'Phase 3: G & H Words',
        description: 'Words using Home Row + G + H.',
        content: 'বাবা ভাত ভূত ভাব অভাব অদ্ভুত বাবুই বক। কাক বক। বাবা ভাত ভূত ভাব অভাব অদ্ভুত বাবুই বক। কাক বক। বাবা ভাত ভূত ভাব অভাব অদ্ভুত বাবুই বক। কাক বক।',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 94
      },
      {
        id: 'l_gh_mastery',
        title: 'G & H Mastery: Real World',
        description: 'Sentences using only unlocked keys (Home + G + H).',
        content: 'বাবা ভাত খাক। কাক বক। অভাব খুব। দাদি ভাত দিবি? ভাবুক কাকা। অদ্ভুত ভূত। বাবা ভাত খাক। কাক বক। অভাব খুব। দাদি ভাত দিবি? ভাবুক কাকা। অদ্ভুত ভূত। বাবুই পাখি। বাবা ভাত খাক। কাক বক। অভাব খুব। দাদি ভাত দিবি? ভাবুক কাকা। অদ্ভুত ভূত।',
        difficulty: 'intermediate',
        minWpm: 30,
        minAccuracy: 95
      }
    ]
  },

  // --- TOP ROW: INDEX FINGERS (R & U) ---
  {
    id: 'sec_top_ru',
    title: 'Top Row: Index (R & U)',
    description: 'Master R (প/ফ) and U (জ/ঝ). Combine with Home Row.',
    lessons: [
      {
        id: 'l_ru_p1',
        title: 'Phase 1: R & U Letters',
        description: 'Practice Pô (প), Phô (ফ), Jô (জ), Jhô (ঝ).',
        content: 'প প ফ ফ জ জ ঝ ঝ প ফ জ ঝ পপ ফফ জজ ঝঝ পফ জঝ প প ফ ফ জ জ ঝ ঝ প ফ জ ঝ পপ ফফ জজ ঝঝ পফ জঝ পজ ফঝ পজ ফঝ পপজজ ফফঝঝ',
        difficulty: 'intermediate',
        minWpm: 20,
        minAccuracy: 90
      },
      {
        id: 'l_ru_p2',
        title: 'Phase 2: R & U Patterns',
        description: 'Patterns: পা, ফা, জি, ঝি, পু, ঝু.',
        content: 'পা ফা পি ফি পু ফু জা ঝা জি ঝি জু ঝু পিজা পূজা ঝুপি পা ফা পি ফি পু ফু জা ঝা জি ঝি জু ঝু পিজা পূজা ঝুপি পাজি ফুজি পজ ফঝ পিজা পূজা',
        difficulty: 'intermediate',
        minWpm: 22,
        minAccuracy: 92
      },
      {
        id: 'l_ru_p3',
        title: 'Phase 3: R & U Words',
        description: 'Words: পিতা, পাতা, তাজ, বাজা.',
        content: 'পিতা পাতা তাজ বাজা তাজা পাজি ঝুপি জবা পপি পিতা পাতা পিতা পাতা তাজ বাজা তাজা পাজি ঝুপি জবা পপি পিতা পাতা পিতা পাতা তাজ বাজা তাজা পাজি ঝুপি জবা পপি পিতা পাতা',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 94
      },
      {
        id: 'l_ru_mastery',
        title: 'R & U Mastery: Real World',
        description: 'Sentences using R, U and previous keys.',
        content: 'পিতা ভাত খাক। তাজা পাতা। বাবা পিজা খাক। জবা ফুল। পপি কাকি। কাকা বাজা বাজায়। পিতা ভাত খাক। তাজা পাতা। বাবা পিজা খাক। জবা ফুল। পপি কাকি। কাকা বাজা বাজায়। পিতা ভাত খাক। তাজা পাতা। বাবা পিজা খাক। জবা ফুল। পপি কাকি। কাকা বাজা বাজায়।',
        difficulty: 'intermediate',
        minWpm: 30,
        minAccuracy: 95
      }
    ]
  },

  // --- TOP ROW: MIDDLE FINGERS (E & I) ---
  {
    id: 'sec_top_ei',
    title: 'Top Row: Middle (E & I)',
    description: 'Master E (ড/ঢ) and I (হ/ঞ).',
    lessons: [
      {
        id: 'l_ei_p1',
        title: 'Phase 1: E & I Letters',
        description: 'Practice Ḍô (ড), Ḍhô (ঢ), Hô (হ), Ñô (ঞ).',
        content: 'ড ড ঢ ঢ হ হ ঞ ঞ ড ঢ হ ঞ ডড ঢঢ হহ ঞঞ ডহ ঢঞ ড ড ঢ ঢ হ হ ঞ ঞ ড ঢ হ ঞ ডড ঢঢ হহ ঞঞ ডহ ঢঞ ডহ ঢঞ ডহ ঢঞ ডহ ঢঞ',
        difficulty: 'intermediate',
        minWpm: 20,
        minAccuracy: 90
      },
      {
        id: 'l_ei_p2',
        title: 'Phase 2: E & I Patterns',
        description: 'Patterns: হা, হি, ডাক, ঢাকা.',
        content: 'হা হি হু ডা ডি ডু ঢা ঢি ঢু ডাহুক হিয়া ডাহা হাহা হা হি হু ডা ডি ডু ঢা ঢি ঢু ডাহুক হিয়া ডাহা হাহা হাহি ডাই ডাহা হুহা',
        difficulty: 'intermediate',
        minWpm: 22,
        minAccuracy: 92
      },
      {
        id: 'l_ei_p3',
        title: 'Phase 3: E & I Words',
        description: 'Words: হাতি, হাত, ডাক, ডাব, ঢাক.',
        content: 'হাতি হাত ডাক ডাব ঢাক ইতি ইহা ডাহা উহু ডাব হাতি হাতি হাত ডাক ডাব ঢাক ইতি ইহা ডাহা উহু ডাব হাতি হাতি হাত ডাক ডাব ঢাক ইতি ইহা ডাহা উহু ডাব হাতি',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 94
      },
      {
        id: 'l_ei_mastery',
        title: 'E & I Mastery: Real World',
        description: 'Sentences using E, I and previous keys.',
        content: 'হাতি ডাব খাক। ইতি কথা কয়। ডাহা মিথ্যা। ঢাক বাজায়। হাত ধুয়ে ভাত খাক। হাতি ডাব খাক। ইতি কথা কয়। ডাহা মিথ্যা। ঢাক বাজায়। হাত ধুয়ে ভাত খাক। কাকি ঢাক বাজায়। হাতি ডাব খাক। ইতি কথা কয়। ডাহা মিথ্যা। ঢাক বাজায়। হাত ধুয়ে ভাত খাক।',
        difficulty: 'intermediate',
        minWpm: 30,
        minAccuracy: 95
      }
    ]
  },

  // --- TOP ROW: RING FINGERS (W & O) ---
  {
    id: 'sec_top_wo',
    title: 'Top Row: Ring (W & O)',
    description: 'Master W (য/য়) and O (গ/ঘ).',
    lessons: [
      {
        id: 'l_wo_p1',
        title: 'Phase 1: W & O Letters',
        description: 'Practice Jô (য), Yô (য়), Gô (গ), Ghô (ঘ).',
        content: 'য য য় য় গ গ ঘ ঘ য য় গ ঘ যয য়য় গগ ঘঘ গঘ য য য় য় গ গ ঘ ঘ য য় গ ঘ যয য়য় গগ ঘঘ গঘ যগ য়ঘ যগ য়ঘ যযগগ য়য়ঘঘ',
        difficulty: 'intermediate',
        minWpm: 20,
        minAccuracy: 90
      },
      {
        id: 'l_wo_p2',
        title: 'Phase 2: W & O Patterns',
        description: 'Patterns: গা, ঘা, যা, য়া.',
        content: 'গা গি গু ঘা ঘি ঘু যা যি যু য়া য়ি য়ু গায় ঘাস যায় গা গি গু ঘা ঘি ঘু যা যি যু য়া য়ি য়ু গায় ঘাস যায় গয যঘ গঘ যয় গাগি ঘাগি',
        difficulty: 'intermediate',
        minWpm: 22,
        minAccuracy: 92
      },
      {
        id: 'l_wo_p3',
        title: 'Phase 3: W & O Words',
        description: 'Words: গাধা, ঘি, যাই, খাই, যুগ, ঘুঘু.',
        content: 'গাধা ঘি যাই খাই যুগ ঘুঘু গায় ঘাস দিদি দাদা গাধা ঘি গাধা ঘি যাই খাই যুগ ঘুঘু গায় ঘাস দিদি দাদা গাধা ঘি গাধা ঘি যাই খাই যুগ ঘুঘু গায় ঘাস দিদি দাদা গাধা ঘি',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 94
      },
      {
        id: 'l_wo_mastery',
        title: 'W & O Mastery: Real World',
        description: 'Sentences using W, O and previous keys.',
        content: 'দাদা ডাব খায়। হাতি ঘাস খায়। হাতি পাতা খায়। কাক ডাকে। গাধা যায়। পাখি গায়। দাদা ডাব খায়। হাতি ঘাস খায়। হাতি পাতা খায়। কাক ডাকে। গাধা যায়। পাখি গায়। ঘুঘু ডাকে। দাদা ডাব খায়। হাতি ঘাস খায়। হাতি পাতা খায়। কাক ডাকে। গাধা যায়। পাখি গায়।',
        difficulty: 'intermediate',
        minWpm: 32,
        minAccuracy: 96
      }
    ]
  },

  // --- TOP ROW: PINKY FINGERS (Q & P) ---
  {
    id: 'sec_top_qp',
    title: 'Top Row: Pinky (Q & P)',
    description: 'Master Q (ং/ঙ) and P (ড়/ঢ়).',
    lessons: [
      {
        id: 'l_qp_p1',
        title: 'Phase 1: Q & P Letters',
        description: 'Practice Ng (ং), Ngô (ঙ), Ṛô (ড়), Ṛhô (ঢ়).',
        content: 'ং ং ঙ ঙ ড় ড় ঢ় ঢ় ং ঙ ড় ঢ় ংং ঙঙ ড়ড় ঢ়ঢ় ড়ঢ় ং ং ঙ ঙ ড় ড় ঢ় ঢ় ং ঙ ড় ঢ় ংং ঙঙ ড়ড় ঢ়ঢ় ড়ঢ় ড়ং ঢ়ঙ ংড় ঙঢ় ংংড়ড়',
        difficulty: 'intermediate',
        minWpm: 20,
        minAccuracy: 90
      },
      {
        id: 'l_qp_p2',
        title: 'Phase 2: Q & P Patterns',
        description: 'Patterns with previous keys.',
        content: 'কং খং গাং ঢং পড় রূঢ় দৃঢ় মূঢ় রাঙা ঝিঙে ফিঙে ব্যাং কং খং গাং ঢং পড় রূঢ় দৃঢ় মূঢ় রাঙা ঝিঙে ফিঙে ব্যাং কংখং গাংঢং পড়রূঢ় দৃঢ়মূঢ় রাঙাঝিঙে',
        difficulty: 'intermediate',
        minWpm: 22,
        minAccuracy: 92
      },
      {
        id: 'l_qp_p3',
        title: 'Phase 3: Q & P Words',
        description: 'Words: গাং, পড়, গড়, দৃঢ়, ঢং.',
        content: 'গাং পড় গড় দৃঢ় ঢং রাঙা ঝিঙে ফিঙে ব্যাং বই গাং পড় গাং পড় গড় দৃঢ় ঢং রাঙা ঝিঙে ফিঙে ব্যাং বই গাং পড় গাং পড় গড় দৃঢ় ঢং রাঙা ঝিঙে ফিঙে ব্যাং বই গাং পড়',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 94
      },
      {
        id: 'l_qp_mastery',
        title: 'Q & P Mastery: Real World',
        description: 'Sentences using Q, P and previous keys.',
        content: 'বই পড়। কাক ডাকে। গাধা যায়। গাং এ জল। দৃঢ় পণ। ঢং করে। বই পড়। কাক ডাকে। গাধা যায়। গাং এ জল। দৃঢ় পণ। ঢং করে। রাঙা জবা। বই পড়। কাক ডাকে। গাধা যায়। গাং এ জল। দৃঢ় পণ। ঢং করে। রাঙা জবা।',
        difficulty: 'intermediate',
        minWpm: 32,
        minAccuracy: 96
      }
    ]
  },

  // --- TOP ROW INTEGRATION ---
  {
    id: 'sec_top_integration',
    title: 'Top Row Integration',
    description: 'Drills for Left/Right hands, Pairs, and Final Exam.',
    lessons: [
      {
        id: 'l_top_left',
        title: 'Left Hand (QWER)',
        description: 'Drill the left hand sequence: Q W E R (ং য ড প)',
        content: 'ং য ড প প ড য ং ংযডপ পডযং ংযডপ প ফ য য় ড ঢ ং ঙ ং য ড প প ড য ং ংযডপ পডযং ংযডপ প ফ য য় ড ঢ ং ঙ কিউডব্লিউইআর পডযং',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 94
      },
      {
        id: 'l_top_right',
        title: 'Right Hand (UIOP)',
        description: 'Drill the right hand sequence: U I O P (জ হ গ ড়)',
        content: 'জ হ গ ড় ড় গ হ জ জহগড় ড়গহজ ইউ আই ও পি জ ঝ হ ঞ গ ঘ ড় ঢ় জ হ গ ড় ড় গ হ জ জহগড় ড়গহজ ইউ আই ও পি জ ঝ হ ঞ গ ঘ ড় ঢ় জহগড় ড়গহজ',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 94
      },
      {
        id: 'l_top_outer',
        title: 'Outer Pairs (QW & PO)',
        description: 'Coordinate Pinky & Ring fingers: QW and PO',
        content: 'ংয ড়গ গড় যং ংযড়গ গড়যং যয় গঘ ংঙ ড়ঢ় যোগ গাং রোগ পোড় ংয ড়গ গড় যং ংযড়গ গড়যং যয় গঘ ংঙ ড়ঢ় যোগ গাং রোগ পোড় কিউডব্লিউ পিও ংয ড়গ',
        difficulty: 'intermediate',
        minWpm: 28,
        minAccuracy: 95
      },
      {
        id: 'l_top_inner',
        title: 'Inner Pairs (ER & UI)',
        description: 'Coordinate Index & Middle fingers: ER and UI',
        content: 'ডপ জহ হজ পড ডপজহ হজপড পফ জঝ ডঢ হঞ পাহারা দাহ হাজার ডপ জহ হজ পড ডপজহ হজপড পফ জঝ ডঢ হঞ পাহারা দাহ হাজার ইআর ইউআই ডপ জহ',
        difficulty: 'intermediate',
        minWpm: 28,
        minAccuracy: 95
      },
      {
        id: 'l_top_mastery',
        title: 'Top Row Final Exam',
        description: 'Mastery test for Home Row + Top Row.',
        content: 'পিতা ভাত খাক। হাতি ডাব খাক। গাধা ঘাস খায়। পাখি গান গায়। বই পড়। দৃঢ় পণ। কাক ডাকে। পিতা ভাত খাক। হাতি ডাব খাক। গাধা ঘাস খায়। পাখি গান গায়। বই পড়। দৃঢ় পণ। কাক ডাকে। রাঙা জবা। তাজা পাতা। অদ্ভুত ভূত। পিতা ভাত খাক। হাতি ডাব খাক। গাধা ঘাস খায়। পাখি গান গায়। বই পড়। দৃঢ় পণ। কাক ডাকে। রাঙা জবা। তাজা পাতা। অদ্ভুত ভূত।',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 97
      }
    ]
  },

  // --- TOP ROW EXTENSION (T & Y) ---
  {
    id: 'sec_top_ty',
    title: 'Top Row Extension (T & Y)',
    description: 'Master the center columns of the top row: T (ট/ঠ) and Y (চ/ছ).',
    lessons: [
      {
        id: 'l_ty_p1',
        title: 'Phase 1: T & Y Letters',
        description: 'Practice T (ট/ঠ) and Y (চ/ছ).',
        content: 'ট ট ঠ ঠ চ চ ছ ছ ট ঠ চ ছ টট ঠঠ চচ ছছ টচ ঠছ ট ট ঠ ঠ চ চ ছ ছ ট ঠ চ ছ টট ঠঠ চচ ছছ টচ ঠছ ট ট ঠ ঠ চ চ ছ ছ',
        difficulty: 'intermediate',
        minWpm: 20,
        minAccuracy: 90
      },
      {
        id: 'l_ty_p2',
        title: 'Phase 2: T & Y Patterns',
        description: 'Patterns: টা, টি, চা, ছি.',
        content: 'টা টি টু ঠা ঠি ঠু চা চি চু ছা ছি ছু চটি চিঠি ছিছি টা টি টু ঠা ঠি ঠু চা চি চু ছা ছি ছু চটি চিঠি ছিছি টাটি ঠাঠি চাচি ছাছি',
        difficulty: 'intermediate',
        minWpm: 22,
        minAccuracy: 92
      },
      {
        id: 'l_ty_p3',
        title: 'Phase 3: T & Y Words',
        description: 'Words: টাকা, চাচা, ছাতা, টিয়া.',
        content: 'টাকা চাচা ছাতা টিয়া চটি পাঠ ঠাট চাকা চাচি ছুটি টাকা চাচা ছাতা টিয়া চটি পাঠ ঠাট চাকা চাচি ছুটি টাকা চাচা ছাতা টিয়া চটি পাঠ ঠাট চাকা চাচি ছুটি',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 94
      },
      {
        id: 'l_ty_mastery',
        title: 'T & Y Mastery: Real World',
        description: 'Sentences using T, Y and previous keys.',
        content: 'চাচা টাকা চায়। টিয়া পাখি গান গায়। ছাতা টা দাও। চিঠি পড়। চাকা ঘুরে। চাচা টাকা চায়। টিয়া পাখি গান গায়। ছাতা টা দাও। চিঠি পড়। চাকা ঘুরে। ছুটি চাই। চাচা টাকা চায়। টিয়া পাখি গান গায়। ছাতা টা দাও। চিঠি পড়। চাকা ঘুরে। ছুটি চাই।',
        difficulty: 'intermediate',
        minWpm: 30,
        minAccuracy: 95
      }
    ]
  },

  // --- VERTICAL REACHES: INDEX (J/U & F/R) ---
  {
    id: 'sec_vert_index',
    title: 'Vertical Reaches: Index',
    description: 'Master vertical Index. Right: J/U (ক/খ জ/ঝ), Left: F/R (অ/া প/ফ).',
    lessons: [
      {
        id: 'l_vert_ju',
        title: 'Right Index (J & U)',
        description: 'Master J (ক/খ) and U (জ/ঝ).',
        content: 'ক জ খ ঝ কখ জঝ কজ খঝ কাজ খুঁজ খজ জক ঝখ খজ ক জ খ ঝ কখ জঝ কজ খঝ কাজ খুঁজ খজ জক ঝখ খজ কজ খঝ জক ঝখ কাজ খুঁজ',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 92
      },
      {
        id: 'l_vert_fr',
        title: 'Left Index (F & R)',
        description: 'Master F (অ/া) and R (প/ফ).',
        content: 'প ফ অ আ া পফ অা পা ফা অপ অফ পফ আফ ফা পাপা ফফ প ফ অ আ া পফ অা পা ফা অপ অফ পফ আফ ফা পাপা ফফ পঅ ফআ অফ আফ',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 92
      },
      {
        id: 'l_vert_index_mix',
        title: 'Mixed Index Drill',
        description: 'Words using both vertical pairs (Normal + Shift).',
        content: 'কাজ পাপা কাজু পূজা ফজু কুপ জপ ঝুপ খুঁজ অফ আফ পা ফা কাজ পাপা কাজু পূজা ফজু কুপ জপ ঝুপ খুঁজ অফ আফ পা ফা কাজ পাপা কাজু পূজা',
        difficulty: 'intermediate',
        minWpm: 28,
        minAccuracy: 94
      }
    ]
  },

  // --- VERTICAL REACHES: MIDDLE (K/I & D/E) ---
  {
    id: 'sec_vert_middle',
    title: 'Vertical Reaches: Middle',
    description: 'Master vertical Middle. Right: K/I (ত/থ হ/ঞ), Left: D/E (ি/ী ড/ঢ).',
    lessons: [
      {
        id: 'l_vert_ki',
        title: 'Right Middle (K & I)',
        description: 'Master K (ত/থ) and I (হ/ঞ).',
        content: 'ত থ হ ঞ ত হ থ ঞ তহ থঞ হিত হত হাত তাহ থলি হঞ ত থ হ ঞ ত হ থ ঞ তহ থঞ হিত হত হাত তাহ থলি হঞ তহ থঞ হিত হত হাত',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 92
      },
      {
        id: 'l_vert_de',
        title: 'Left Middle (D & E)',
        description: 'Master D (ি/ী) and E (ড/ঢ).',
        content: 'ড ঢ ি ী ডি ঢি ডী ঢী ই ঈ ডিঢী ডিড ডাহুক ইডি ড ঢ ি ী ডি ঢি ডী ঢী ই ঈ ডিঢী ডিড ডাহুক ইডি ডী ঢী ই ঈ ডিঢী',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 92
      },
      {
        id: 'l_vert_middle_mix',
        title: 'Mixed Middle Drill',
        description: 'Words using both vertical pairs (Normal + Shift).',
        content: 'হাত ডিড হিত ডি ডাহুক হাতুড়ি হাতি হত ইতি ডাহা থলি হাত ডিড হিত ডি ডাহুক হাতুড়ি হাতি হত ইতি ডাহা থলি হাতুড়ি হাতি হত ইতি',
        difficulty: 'intermediate',
        minWpm: 28,
        minAccuracy: 94
      }
    ]
  },

  // --- VERTICAL REACHES: RING (L/O & S/W) ---
  {
    id: 'sec_vert_ring',
    title: 'Vertical Reaches: Ring',
    description: 'Master vertical Ring. Right: L/O (দ/ধ গ/ঘ), Left: S/W (ু/ূ য/য়).',
    lessons: [
      {
        id: 'l_vert_lo',
        title: 'Right Ring (L & O)',
        description: 'Master L (দ/ধ) and O (গ/ঘ).',
        content: 'দ ধ গ ঘ দগ ধঘ গদ ঘধ দাগ গদাই গদগদ ঘধ দ ধ গ ঘ দগ ধঘ গদ ঘধ দাগ গদাই গদগদ ঘধ দগ ধঘ গদ ঘধ দাগ গদাই',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 92
      },
      {
        id: 'l_vert_sw',
        title: 'Left Ring (S & W)',
        description: 'Master S (ু/ূ) and W (য/য়).',
        content: 'য য় ু ূ যু যূ য়ু য়ূ সুযুগ যুগ সূর্য সয় য য় ু ূ যু যূ য়ু য়ূ সুযুগ যুগ সূর্য সয় সুযুগ যুগ সূর্য সয় যূ য়ূ সুযুগ',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 92
      },
      {
        id: 'l_vert_ring_mix',
        title: 'Mixed Ring Drill',
        description: 'Words using both vertical pairs (Normal + Shift).',
        content: 'যুগ দাগ গদাই সুদ গদি দাগা সুযুগ যুগল গদগদ সূর্য যুগ দাগ গদাই সুদ গদি দাগা সুযুগ যুগল গদগদ সূর্য সুযুগ যুগল গদগদ সূর্য',
        difficulty: 'intermediate',
        minWpm: 28,
        minAccuracy: 94
      }
    ]
  },

  // --- VERTICAL REACHES: PINKY (; / P & A / Q) ---
  {
    id: 'sec_vert_pinky',
    title: 'Vertical Reaches: Pinky',
    description: 'Master vertical Pinky. Right: ;/P (;/: ড়/ঢ়), Left: A/Q (ৃ/র্ ং/ঙ).',
    lessons: [
      {
        id: 'l_vert_punc_p',
        title: 'Right Pinky (; & P)',
        description: 'Master ; (:) and P (ড়/ঢ়).',
        content: '; : ড় ঢ় ড়; ঢ়: :; পোড়; পাড়; ঘাড়; রূঢ় ; : ড় ঢ় ড়; ঢ়: :; পোড়; পাড়; ঘাড়; রূঢ় ড়; ঢ়: :; পোড়; পাড়; ঘাড়;',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 92
      },
      {
        id: 'l_vert_aq',
        title: 'Left Pinky (A & Q)',
        description: 'Master A (ৃ/র্) and Q (ং/ঙ).',
        content: 'ৃ র্ ং ঙ র্ং ৃঙ কৃং মৃং শৃং তৃং রং ঢং সং ৃ র্ ং ঙ র্ং ৃঙ কৃং মৃং শৃং তৃং রং ঢং সং র্ং ৃঙ কৃং মৃং',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 92
      },
      {
        id: 'l_vert_pinky_mix',
        title: 'Mixed Pinky Drill',
        description: 'Words using both vertical pairs (Normal + Shift).',
        content: 'রং পাড়; ঢং ঘাড়; সং মৃং গাং পোড়; রূঢ় মূঢ় রং পাড়; ঢং ঘাড়; সং মৃং গাং পোড়; রূঢ় মূঢ় সং মৃং গাং পোড়; রূঢ় মূঢ়',
        difficulty: 'intermediate',
        minWpm: 28,
        minAccuracy: 94
      }
    ]
  },

  // --- HOME & TOP INTEGRATION ---
  {
    id: 'sec_home_top_integration',
    title: 'Home & Top Integration',
    description: 'Comprehensive drills combining both rows for maximum fluency.',
    lessons: [
      {
        id: 'l_ht_left_hand',
        title: 'Left Hand Combo',
        description: 'Top & Home Row keys for Left Hand.',
        content: 'প ফ অ আ ড ঢ ি ী য য় ু ঊ ং ঙ ঋ ৃ পা ফি ডি যু প ফ অ আ ড ঢ ি ী য য় ু ঊ ং ঙ ঋ ৃ পা ফি ডি যু পা ফি ডি যু',
        difficulty: 'intermediate',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_ht_right_hand',
        title: 'Right Hand Combo',
        description: 'Top & Home Row keys for Right Hand.',
        content: 'ক খ জ ঝ ত থ হ ঞ দ ধ গ ঘ ; : ড় ঢ় কাজ হত দাগ ক খ জ ঝ ত থ হ ঞ দ ধ গ ঘ ; : ড় ঢ় কাজ হত দাগ কাজ হত দাগ',
        difficulty: 'intermediate',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_ht_mastery',
        title: 'Full Integration Mastery',
        description: 'Complete text using all Home and Top Row keys fluently.',
        content: 'বাবা কাজ করে। কাকা গান গায়। হাতি জল খায়। পাখি ফল খায়। দিদি চিঠি লেখে। দাদা বাজার করে। ঘড়ি চলে। পাতা নড়ে। ফুল ফুটে। বাবা কাজ করে। কাকা গান গায়। হাতি জল খায়। পাখি ফল খায়। দিদি চিঠি লেখে। দাদা বাজার করে। বাবা কাজ করে। কাকা গান গায়। হাতি জল খায়। পাখি ফল খায়।',
        difficulty: 'advanced',
        minWpm: 40,
        minAccuracy: 97
      }
    ]
  },

  // --- ADVANCED HOME & TOP ROW DRILLS ---
  {
    id: 'sec_adv_home_top_drill',
    title: 'Advanced Home & Top Row Drills',
    description: '10 levels of intensive practice combining Home and Top rows.',
    lessons: [
      {
        id: 'l_adv_ht_1',
        title: 'Pattern Mixer: Index',
        description: 'Alternating Top (J/U) and Home (F/R) Index fingers.',
        content: 'ক খ জ ঝ প ফ অ আ কজ খঝ পফ অআ কাজ পূজা ফজু অফ ক খ জ ঝ প ফ অ আ কজ খঝ পফ অআ কাজ পূজা ফজু অফ কাজ পূজা ফজু অফ',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_adv_ht_2',
        title: 'Pattern Mixer: Middle',
        description: 'Alternating Top (K/I) and Home (D/E) Middle fingers.',
        content: 'ত থ হ ঞ ড ঢ ি ী তহ থঞ ডডি ঢী ইতি ডাহুক হিত ত থ হ ঞ ড ঢ ি ী তহ থঞ ডডি ঢী ইতি ডাহুক হিত ইতি ডাহুক হিত',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_adv_ht_3',
        title: 'Pattern Mixer: Ring',
        description: 'Alternating Top (L/O) and Home (S/W) Ring fingers.',
        content: 'দ ধ গ ঘ ু ঊ য য় দগ ধঘ ুয ঊয় দাগ যুগ সুযুগ গদি দ ধ গ ঘ ু ঊ য য় দগ ধঘ ুয ঊয় দাগ যুগ সুযুগ গদি দাগ যুগ সুযুগ',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_adv_ht_4',
        title: 'Pattern Mixer: Pinky',
        description: 'Alternating Top (; / P) and Home (A / Q) Pinky fingers.',
        content: '; : ড় ঢ় ৃ র্ ং ঙ :ড় ;ঢ় ৃং র্ঙ রং পাড় ঢং পোড়; ; : ড় ঢ় ৃ র্ ং ঙ :ড় ;ঢ় ৃং র্ঙ রং পাড় ঢং পোড়; রং পাড় ঢং পোড়;',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_adv_ht_5',
        title: 'Central Column Chaos',
        description: 'Drill the hard-to-reach center keys: G, H, T, Y.',
        content: 'ব ভ ট ঠ । চ ছ বভ টঠ ।চ হ বক টব ছবি চিঠি হাট ব ভ ট ঠ । চ ছ বভ টঠ ।চ হ বক টব ছবি চিঠি হাট বক টব ছবি চিঠি',
        difficulty: 'advanced',
        minWpm: 32,
        minAccuracy: 95
      },
      {
        id: 'l_adv_ht_6',
        title: 'Word Builder: Nature',
        description: 'Words using strictly Home & Top row keys.',
        content: 'বট জবা কাক বক পাখি ঘুঘু উট ঘাস ডাব আতা জাম বট জবা কাক বক পাখি ঘুঘু উট ঘাস ডাব আতা জাম বট জবা কাক বক পাখি ঘুঘু উট ঘাস',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_adv_ht_7',
        title: 'Word Builder: Objects',
        description: 'Common object names.',
        content: 'বই খাতা ছাতা ঘড়ি চাকা ইট চিঠি ডিঙি ঘুটি বই খাতা ছাতা ঘড়ি চাকা ইট চিঠি ডিঙি ঘুটি বই খাতা ছাতা ঘড়ি চাকা ইট চিঠি',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_adv_ht_8',
        title: 'Word Builder: Relations',
        description: 'Family and people terms.',
        content: 'বাবা চাচা দাদা দিদি পিতা কাকা ফুফু বউ ঝি ভাই বাবা চাচা দাদা দিদি পিতা কাকা ফুফু বউ ঝি ভাই বাবা চাচা দাদা দিদি পিতা কাকা',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_adv_ht_9',
        title: 'Sentence Flow: Action',
        description: 'Short sentences with action verbs.',
        content: 'কাক ডাক। বাবা যায়। চাচা খায়। দিদি গায়। বই পড়। ভাত খা। কাক ডাক। বাবা যায়। চাচা খায়। দিদি গায়। বই পড়। ভাত খা। কাক ডাক। বাবা যায়। চাচা খায়। দিদি গায়।',
        difficulty: 'advanced',
        minWpm: 38,
        minAccuracy: 97
      },
      {
        id: 'l_adv_ht_10',
        title: 'Final Gauntlet: Home & Top',
        description: 'Complex mix of words and sentences.',
        content: 'অকপট কথা। বইটি পড়। টিয়া পাখি। ডাল ডাল। বিধবা। বিপদ। পদ। অকপট কথা। বইটি পড়। টিয়া পাখি। ডাল ডাল। বিধবা। বিপদ। পদ। অকপট কথা। বইটি পড়। টিয়া পাখি। ডাল ডাল। বিধবা। বিপদ। পদ।',
        difficulty: 'advanced',
        minWpm: 40,
        minAccuracy: 98
      }
    ]
  },

  // --- BOTTOM ROW: INDEX (V & M) ---
  {
    id: 'sec_bottom_vm',
    title: 'Bottom Row: Index (V & M)',
    description: 'Master V (র/ল) and M (ম/শ).',
    lessons: [
      {
        id: 'l_bottom_vm_p1',
        title: 'Phase 1: V & M Letters',
        description: 'Practice Rô (র), Lô (ল), Mô (ম), Shô (শ).',
        content: 'র র ল ল ম ম শ শ রর লল মম শশ রল মশ র র ল ল ম ম শ শ রর লল মম শশ রল মশ রলমশ রলমশ ররমম ললশশ',
        difficulty: 'intermediate',
        minWpm: 20,
        minAccuracy: 90
      },
      {
        id: 'l_bottom_vm_p2',
        title: 'Phase 2: V & M Patterns',
        description: 'Patterns: মল, কল, জল, শরম.',
        content: 'মল কল জল শরম রশ মলম কলম মর লয় লয় মল কল জল শরম রশ মলম কলম মর লয় লয় মলম রশম কলর মরল',
        difficulty: 'intermediate',
        minWpm: 22,
        minAccuracy: 92
      },
      {
        id: 'l_bottom_vm_p3',
        title: 'Phase 3: V & M Words',
        description: 'Words: কলম, জল, মলম, মশা.',
        content: 'কলম জল মলম মশা শরীর শহর গরম নরম লাল নীল কলম জল মলম মশা শরীর শহর গরম নরম লাল নীল কলম জল মলম মশা শরীর',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 94
      },
      {
        id: 'l_bottom_vm_mastery',
        title: 'V & M Mastery',
        description: 'Sentences using V, M and previous keys.',
        content: 'জল পরে। পাতা নরে। মশা মরে। শরীর গরম। নরম বিছানা। লাল জামা। জল পরে। পাতা নরে। মশা মরে। শরীর গরম। নরম বিছানা। লাল জামা। শহরে গাড়ি চলে। জল পরে। পাতা নরে। মশা মরে। শরীর গরম। নরম বিছানা। লাল জামা।',
        difficulty: 'intermediate',
        minWpm: 30,
        minAccuracy: 95
      }
    ]
  },

  // --- BOTTOM ROW: MIDDLE (C & ,) ---
  {
    id: 'sec_bottom_c_comma',
    title: 'Bottom Row: Middle (C & ,)',
    description: 'Master C (ে/ৈ) and Comma (,).',
    lessons: [
      {
        id: 'l_bottom_c_p1',
        title: 'Phase 1: C & , Letters',
        description: 'Practice E-Kar (ে), Oi-Kar (ৈ) and Comma (,).',
        content: 'ে ে ৈ ৈ , , ে, ৈ, কে, কৈ, সে, সৈ ে ে ৈ ৈ , , ে, ৈ, কে, কৈ, সে, সৈ েৈ ,ে কে কৈ মে মৈ',
        difficulty: 'intermediate',
        minWpm: 20,
        minAccuracy: 90
      },
      {
        id: 'l_bottom_c_p2',
        title: 'Phase 2: C & , Patterns',
        description: 'Patterns: তেল, বেল, কৈ, খৈ.',
        content: 'তেল বেল কৈ খৈ ছেলে মেয়ে, দেশ, তেল বেল কৈ খৈ ছেলে মেয়ে, দেশ, জেলে, খেলে, মেলা, ভেলা',
        difficulty: 'intermediate',
        minWpm: 22,
        minAccuracy: 92
      },
      {
        id: 'l_bottom_c_p3',
        title: 'Phase 3: C & , Words',
        description: 'Words: ছেলে, মেয়ে, দেশ.',
        content: 'ছেলে মেয়ে দেশ। মেলা বসেছে। জেলে মাছ ধরে। ছেলে মেয়ে দেশ। মেলা বসেছে। জেলে মাছ ধরে। তেল, চাল, ডাল। ছেলে মেয়ে দেশ।',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 94
      },
      {
        id: 'l_bottom_c_mastery',
        title: 'C & , Mastery',
        description: 'Sentences using C, , and previous keys.',
        content: 'জেলে মাছ ধরে। ছেলে মেয়ে খেলা করে। মেলায় ভিড়। দেশ আমার মা। জেলে মাছ ধরে। ছেলে মেয়ে খেলা করে। মেলায় ভিড়। দেশ আমার মা। তেল কিনব। জেলে মাছ ধরে। ছেলে মেয়ে খেলা করে। মেলায় ভিড়।',
        difficulty: 'intermediate',
        minWpm: 30,
        minAccuracy: 95
      }
    ]
  },

  // --- BOTTOM ROW: RING (X & .) ---
  {
    id: 'sec_bottom_x_dot',
    title: 'Bottom Row: Ring (X & .)',
    description: 'Master X (ও/ঔ) and Dot (.).',
    lessons: [
      {
        id: 'l_bottom_x_p1',
        title: 'Phase 1: X & . Letters',
        description: 'Practice O (ও), Ou (ঔ) and Dot (.).',
        content: 'ও ও ঔ ঔ . . ও. ঔ. ওল. ঔষধ. ও ও ঔ ঔ . . ও. ঔ. ওল. ঔষধ. ওঔ .. ওল ঔষধ ওঝা মৌ',
        difficulty: 'intermediate',
        minWpm: 20,
        minAccuracy: 90
      },
      {
        id: 'l_bottom_x_p2',
        title: 'Phase 2: X & . Patterns',
        description: 'Patterns: ওল, ঔষধ, মৌ, বউ.',
        content: 'ওল ঔষধ মৌ বউ। ওঝা। ওল ঔষধ মৌ বউ। ওঝা। মৌমাছি। ঔষধালয়।',
        difficulty: 'intermediate',
        minWpm: 22,
        minAccuracy: 92
      },
      {
        id: 'l_bottom_x_p3',
        title: 'Phase 3: X & . Words',
        description: 'Words: ঔষধ, মৌমাছি.',
        content: 'ঔষধ খাও। মৌমাছি মধু দেয়। ঔষধ খাও। মৌমাছি মধু দেয়। ঔষধ খাও। মৌমাছি মধু দেয়।',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 94
      },
      {
        id: 'l_bottom_x_mastery',
        title: 'X & . Mastery',
        description: 'Sentences using X, . and previous keys.',
        content: 'ঔষধ খেলে অসুখ সারে। ওল খেও না। মৌমাছি ফুল থেকে মধু নেয়। ঔষধ খেলে অসুখ সারে। ওল খেও না। মৌমাছি ফুল থেকে মধু নেয়। ঔষধ খেলে অসুখ সারে।',
        difficulty: 'intermediate',
        minWpm: 30,
        minAccuracy: 95
      }
    ]
  },

  // --- BOTTOM ROW: PINKY (Z & /) ---
  {
    id: 'sec_bottom_z_slash',
    title: 'Bottom Row: Pinky (Z & /)',
    description: 'Master Z (্র/ঁ) and Slash (/ / ?).',
    lessons: [
      {
        id: 'l_bottom_z_p1',
        title: 'Phase 1: Z & / Letters',
        description: 'Practice R-phala (্র), Chandrabindu (ঁ), Slash (/) & Question (?).',
        content: '্র ্র ঁ ঁ / / ? ? ক্র গ্র চঁ বাঁ কি? ্র ্র ঁ ঁ / / ? ? ক্র গ্র চঁ বাঁ কি? ্রঁ /? ক্র বাঁ',
        difficulty: 'intermediate',
        minWpm: 20,
        minAccuracy: 90
      },
      {
        id: 'l_bottom_z_p2',
        title: 'Phase 2: Z & / Patterns',
        description: 'Patterns: গ্রাম, চাঁদ, বাঁশ, কি?',
        content: 'গ্রাম চাঁদ বাঁশ কি? কাঁঠাল দাঁত পাঁচ গ্রাম চাঁদ বাঁশ কি? কাঁঠাল দাঁত পাঁচ শুক্রবার মাত্র ছাত্র',
        difficulty: 'intermediate',
        minWpm: 22,
        minAccuracy: 92
      },
      {
        id: 'l_bottom_z_p3',
        title: 'Phase 3: Z & / Words',
        description: 'Words: গ্রাম, ছাত্র, শুক্রবার, বাঁশ.',
        content: 'গ্রামের নাম কি? ছাত্ররা স্কুলে যায়। বাঁশ বাগান। শুক্রবার ছুটি। গ্রামের নাম কি? ছাত্ররা স্কুলে যায়। বাঁশ বাগান। শুক্রবার ছুটি। দাঁত মাজ। গ্রামের নাম কি?',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 94
      },
      {
        id: 'l_bottom_z_mastery',
        title: 'Z & / Mastery',
        description: 'Sentences using Z, / and previous keys.',
        content: 'তোমার গ্রামের নাম কি? আজ কি শুক্রবার? ছাত্ররা খেলা করে। বাঁশ বাগানে চাঁদ উঠেছে। তোমার গ্রামের নাম কি? আজ কি শুক্রবার? ছাত্ররা খেলা করে। বাঁশ বাগানে চাঁদ উঠেছে। কাঁঠাল জাতীয় ফল। তোমার গ্রামের নাম কি?',
        difficulty: 'intermediate',
        minWpm: 30,
        minAccuracy: 95
      }
    ]
  },

  // --- BOTTOM ROW INTEGRATION ---
  {
    id: 'sec_bottom_integration',
    title: 'Bottom Row Integration',
    description: 'Drills for Left/Right hands, Pairs, and Final Exam.',
    lessons: [
      {
        id: 'l_bot_left',
        title: 'Left Hand (ZXCV)',
        description: 'Drill the left hand sequence: Z X C V (্র ও ে র).',
        content: '্র ও ে র র ে ও ্র ্রওের রওে্র র ল ও ঔ ে ৈ ্র ঁ ্র ও ে র র ে ও ্র ্রওের রওে্র র ল ও ঔ ে ৈ ্র ঁ জেড এক্স সি ভি',
        difficulty: 'advanced',
        minWpm: 32,
        minAccuracy: 95
      },
      {
        id: 'l_bot_right',
        title: 'Right Hand (M,./)',
        description: 'Drill the right hand sequence: M , . / (ম , . /)',
        content: 'ম , . / / . , ম ম,./ .,ম ম শ , < . > / ? ম , . / / . , ম ম,./ .,ম ম শ , < . > / ? এম কমা ডট',
        difficulty: 'advanced',
        minWpm: 32,
        minAccuracy: 95
      },
      {
        id: 'l_bot_outer',
        title: 'Outer Pairs (ZX & /.)',
        description: 'Coordinate Pinky & Ring fingers: ZX and /.',
        content: '্রও ./ .্র ও/ ্রও./ .্রও/ ওঔ ্রঁ /? .> ওল ঔষধ ওঝা ...? কি? ্রও ./ .্র ও/ ্রও./ .্রও/ ওঔ ্রঁ /? .> জেড এক্স স্লাশ ডট',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_bot_inner',
        title: 'Inner Pairs (CV & M,)',
        description: 'Coordinate Index & Middle fingers: CV and M,',
        content: 'ের ম, ,র এম েরম, ,মরে রল েৈ মশ ,< মেলা রেশম রমণ ের ম, ,র এম েরম, ,মরে রল েৈ মশ ,< সি ভি এম কমা',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_bot_mastery',
        title: 'Bottom Row Final Exam',
        description: 'Complete mastery test for Home, Top, and Standard Bottom Rows.',
        content: 'রিমার জামা লাল। জলে মাছ। বই পড়। গাছে পাতা। ঘরে চলো। রিমার জামা লাল। জলে মাছ। বই পড়। গাছে পাতা। ঘরে চলো। রিমার জামা লাল। জলে মাছ। বই পড়। গাছে পাতা। ঘরে চলো।',
        difficulty: 'advanced',
        minWpm: 40,
        minAccuracy: 98
      }
    ]
  },

  // --- BOTTOM ROW EXTENSION (B & N) ---
  {
    id: 'sec_bottom_extension_bn',
    title: 'Bottom Row Extension (B & N)',
    description: 'Master the center columns of the bottom row: B (ন/ণ) and N (স/ষ).',
    lessons: [
      {
        id: 'l_bottom_bn_p1',
        title: 'Phase 1: B & N Letters',
        description: 'Practice Nô (ন), Ṇô (ণ), Sô (স), Ṣô (ষ).',
        content: 'ন ন ণ ণ স স ষ ষ নন ণণ সস ষষ নস ণষ ন ন ণ ণ স স ষ ষ নন ণণ সস ষষ নস ণষ নসণষ নসণষ ননসস ণণষষ',
        difficulty: 'intermediate',
        minWpm: 20,
        minAccuracy: 90
      },
      {
        id: 'l_bottom_bn_p2',
        title: 'Phase 2: B & N Patterns',
        description: 'Patterns: সব, নল, মন, বন.',
        content: 'সব নল মন বন সহ সত মহৎ মহন সহস সব নল মন বন সহ সত মহৎ মহন সহস সন বন নন মন সবস',
        difficulty: 'intermediate',
        minWpm: 22,
        minAccuracy: 92
      },
      {
        id: 'l_bottom_bn_p3',
        title: 'Phase 3: B & N Words',
        description: 'Words: মানুষ, সময়, বন, মন.',
        content: 'মানুষ সময় বন মন সাদা কালো নীল সবুজ সংবাদ ষড়ঋতু মানুষ সময় বন মন সাদা কালো নীল সবুজ সংবাদ ষড়ঋতু মানুষ সময় বন মন',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 94
      },
      {
        id: 'l_bottom_bn_mastery',
        title: 'B & N Mastery',
        description: 'Sentences using B, N and previous keys.',
        content: 'সবুজ বন। নীল আকাশ। সাদা বক। সময় চলে যায়। মানুষ মরণশীল। সবুজ বন। নীল আকাশ। সাদা বক। সময় চলে যায়। মানুষ মরণশীল। সৎ মানুষ। সবুজ বন। নীল আকাশ। সাদা বক। সময় চলে যায়। মানুষ মরণশীল।',
        difficulty: 'intermediate',
        minWpm: 30,
        minAccuracy: 95
      }
    ]
  },

  // --- BOTTOM VERTICAL REACHES: INDEX (J/M & F/V) ---
  {
    id: 'sec_vert_bottom_index',
    title: 'Vertical Reaches: Bottom Index',
    description: 'Master vertical Index. Right: J/M (ক/খ ম/শ), Left: F/V (অ/া র/ল).',
    lessons: [
      {
        id: 'l_vert_jm',
        title: 'Right Index (J & M)',
        description: 'Master J (ক/খ) and M (ম/শ).',
        content: 'ক খ ম শ কম খশ মক শখ কম খশ মক শখ ক ম খ শ কম খশ মক শখ কম খশ মক শখ কম খশ মক শখ কম খশ মক শখ কম খশ মক শখ মশ কম শখ',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 92
      },
      {
        id: 'l_vert_fv',
        title: 'Left Index (F & V)',
        description: 'Master F (অ/া) and V (র/ল).',
        content: 'অ আ র ল অর আল রল লর আর র আ ল অ আ র ল অর আল রল লর আর র আ ল অর আল রল লর',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 92
      },
      {
        id: 'l_vert_bottom_index_mix',
        title: 'Mixed Index Drill',
        description: 'Words using both vertical pairs (Normal + Shift).',
        content: 'কলম মলম শরম অমল কমল সরল মশাল কলম মলম শরম অমল কমল সরল মশাল কলম মলম শরম অমল কমল সরল মশাল',
        difficulty: 'intermediate',
        minWpm: 28,
        minAccuracy: 94
      }
    ]
  },

  // --- BOTTOM VERTICAL REACHES: MIDDLE (K/, & D/C) ---
  {
    id: 'sec_vert_bottom_middle',
    title: 'Vertical Reaches: Bottom Middle',
    description: 'Master vertical Middle. Right: K/, (ত/থ ,/<), Left: D/C (ি/ী ে/ৈ).',
    lessons: [
      {
        id: 'l_vert_k_comma',
        title: 'Right Middle (K & ,)',
        description: 'Master K (ত/থ) and , (,/<).',
        content: 'ত থ , < ত, থ, ত< থ< তথ, ,ত ত থ , < ত, থ, ত< থ< তথ, ,ত ত, থ, ত< থ< অত,',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 92
      },
      {
        id: 'l_vert_dc',
        title: 'Left Middle (D & C)',
        description: 'Master D (ি/ী) and C (ে/ৈ).',
        content: 'ি ী ে ৈ দি দী দে দৈ দি দে দী দৈ ি ী ে ৈ দি দী দে দৈ দি দে দী দৈ দিদি তৈল দে',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 92
      },
      {
        id: 'l_vert_bottom_middle_mix',
        title: 'Mixed Middle Drill',
        description: 'Words using both vertical pairs (Normal + Shift).',
        content: 'তেল, দেশ, তৈল, তিল, থৈ, দিত, কিতাব, তেল, দেশ, তৈল, তিল, থৈ, দিত, কিতাব, তেল, দেশ, তৈল,',
        difficulty: 'intermediate',
        minWpm: 28,
        minAccuracy: 94
      }
    ]
  },

  // --- BOTTOM VERTICAL REACHES: RING (L/. & S/X) ---
  {
    id: 'sec_vert_bottom_ring',
    title: 'Vertical Reaches: Bottom Ring',
    description: 'Master vertical Ring. Right: L/. (দ/ধ ./>), Left: S/W (ু/ূ ও/ঔ).',
    lessons: [
      {
        id: 'l_vert_l_dot',
        title: 'Right Ring (L & .)',
        description: 'Master L (দ/ধ) and . (./>).',
        content: 'দ ধ . > দ. ধ. দ> ধ> দ ধ . > দ. ধ. দ> ধ> দ. ধ. দ> ধ> দাদা. দিদি.',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 92
      },
      {
        id: 'l_vert_sx',
        title: 'Left Ring (S & X)',
        description: 'Master S (ু/ূ) and X (ও/ঔ).',
        content: 'ু ূ ও ঔ সু সূ ওল ঔষধ ও ঔ ু ূ সু সূ ওল ঔষধ ও ঔ ু ূ সু সূ ওল ঔষধ',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 92
      },
      {
        id: 'l_vert_bottom_ring_mix',
        title: 'Mixed Ring Drill',
        description: 'Words using both vertical pairs (Normal + Shift).',
        content: 'দুধ. ঔষধ. ওল. সুদ. ধুধু. ওঝা. দুধ. ঔষধ. ওল. সুদ. ধুধু. ওঝা. দুধ. ঔষধ. ওল.',
        difficulty: 'intermediate',
        minWpm: 28,
        minAccuracy: 94
      }
    ]
  },

  // --- BOTTOM VERTICAL REACHES: PINKY (; // & A/Z) ---
  {
    id: 'sec_vert_bottom_pinky',
    title: 'Vertical Reaches: Bottom Pinky',
    description: 'Master vertical Pinky. Right: ;// (: ?), Left: A/Z (ৃ/র্ ্র/ঁ).',
    lessons: [
      {
        id: 'l_vert_semi_slash',
        title: 'Right Pinky (; & /)',
        description: 'Master ; (:) and P (ড়/ঢ়).',
        content: '; : / ? ;/ :? /; ?: ; : / ? ;/ :? /; ?: ; : / ? ;/ :? /; ?: কি?',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 92
      },
      {
        id: 'l_vert_az',
        title: 'Left Pinky (A & Z)',
        description: 'Master A (ৃ/র্) and Z (্র/ঁ).',
        content: 'ৃ র্ ্র ঁ কৃ ক্র র্ঁ ঁ্র ৃ র্ ্র ঁ কৃ ক্র র্ঁ ঁ্র কৃ ক্র র্ঁ ঁ্র',
        difficulty: 'intermediate',
        minWpm: 25,
        minAccuracy: 92
      },
      {
        id: 'l_vert_bottom_pinky_mix',
        title: 'Mixed Pinky Drill',
        description: 'Words using both vertical pairs (Normal + Shift).',
        content: 'কি? বাঁশ? চাঁদ? ক্রয়? রং? ঢং? কি? বাঁশ? চাঁদ? ক্রয়? রং? ঢং? কি? বাঁশ? চাঁদ?',
        difficulty: 'intermediate',
        minWpm: 28,
        minAccuracy: 94
      }
    ]
  },

  // --- HOME & BOTTOM INTEGRATION ---
  {
    id: 'sec_home_bottom_integration',
    title: 'Home & Bottom Integration',
    description: 'Drills integrating Home Row and Bottom Row keys.',
    lessons: [
      {
        id: 'l_hb_left_hand',
        title: 'Left Hand (ASDF + ZXCV)',
        description: 'Combining Left Home and Left Bottom keys.',
        content: 'অ আ া ি ী ু ূ ৃ ্র ও ঔ ে ৈ র ল অািীুূৃ্রওঔেৈরল অর অল আ্র এ্র সুর সির সুর সির',
        difficulty: 'advanced',
        minWpm: 32,
        minAccuracy: 95
      },
      {
        id: 'l_hb_right_hand',
        title: 'Right Hand (JKL; + M,./)',
        description: 'Combining Right Home and Right Bottom keys.',
        content: 'ক খ ত থ দ ধ ; : ম শ , < . > / ? কম ক, ক. ক/ তম ত, ত. ত/ দম দ, দ. দ/ কম তম দম',
        difficulty: 'advanced',
        minWpm: 32,
        minAccuracy: 95
      },
      {
        id: 'l_hb_outer',
        title: 'Outer Pairs (A; + Z/)',
        description: 'Pinky/Ring coordination across rows.',
        content: 'কৃ ক্র ্রৃ ;/ :? কি? ক্রয়? কি? ক্রয়? বাঁশ? চাঁদ? কি? ক্রয়? বাঁশ? চাঁদ? কি? ক্রয়? বাঁশ? চাঁদ?',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_hb_inner',
        title: 'Inner Pairs (DF + CV)',
        description: 'Index/Middle coordination across rows.',
        content: 'দি দে দব িে িৈ বে বৈ দি দে দব িে িৈ বে বৈ দেব দেবী বেদ বৈদ দেব দেবী বেদ বৈদ',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_hb_mastery',
        title: 'Home & Bottom Mastery',
        description: 'Fluency test for Home and Bottom rows.',
        content: 'কলম। জল। মলম। ঔষধ। ওল। গ্রাম। চাঁদ। বাঁশ। কি? কলম। জল। মলম। ঔষধ। ওল। গ্রাম। চাঁদ। বাঁশ। কি? কলম। জল। মলম। ঔষধ। ওল। গ্রাম। চাঁদ। বাঁশ। কি?',
        difficulty: 'advanced',
        minWpm: 40,
        minAccuracy: 98
      }
    ]
  },

  // --- ADVANCED HOME & BOTTOM DRILLS ---
  {
    id: 'sec_adv_home_bottom_drill',
    title: 'Advanced Home & Bottom Drills',
    description: '10 levels of intensive practice combining Home and Bottom rows.',
    lessons: [
      {
        id: 'l_adv_hb_1',
        title: 'Vertical Mixer: Index',
        description: 'Alternating Home (F/G/H/J) and Bottom (V/B/N/M).',
        content: 'অর অল বম ভশ কন খম জশ ঝম অর অল বম ভশ কন খম জশ ঝম অমল কমল সরল গরল অমল কমল সরল গরল',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_adv_hb_2',
        title: 'Vertical Mixer: Middle',
        description: 'Alternating Home (D/K) and Bottom (C/,).',
        content: 'দি দে তি তে থি থে দি দে তি তে থি থে দিতি তিতি থিথি দিদি দিতি তিতি থিথি দিদি',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_adv_hb_3',
        title: 'Vertical Mixer: Ring',
        description: 'Alternating Home (S/L) and Bottom (X/.).',
        content: 'সু সো দু দো ধু ধো সু সো দু দো ধু ধো সুদ সোদ দুধ দোধ সুদ সোদ দুধ দোধ',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_adv_hb_4',
        title: 'Vertical Mixer: Pinky',
        description: 'Alternating Home (A/;) and Bottom (Z//).',
        content: 'কৃ ক্র ;/ :? কৃ ক্র ;/ :? ক্রয়? কি? ক্রয়? কি? ক্রয়? কি? ক্রয়? কি?',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_adv_hb_5',
        title: 'Symbol Chaos',
        description: 'Master punctuation and symbols on bottom row.',
        content: 'দাড়ি। কমা, প্রশ্ন? স্লাশ/ হাইফেন- দাড়ি। কমা, প্রশ্ন? স্লাশ/ হাইফেন- কি? না। কেন? কি? না। কেন?',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_adv_hb_6',
        title: 'Word Builder: Everyday',
        description: 'Common words using Home & Bottom keys.',
        content: 'জল ফল বল কল ঘর বর কর সর পথ রথ জল ফল বল কল ঘর বর কর সর পথ রথ জল ফল বল কল ঘর বর কর সর পথ রথ',
        difficulty: 'advanced',
        minWpm: 38,
        minAccuracy: 97
      },
      {
        id: 'l_adv_hb_7',
        title: 'Word Builder: Nature',
        description: 'Nature words using Home & Bottom keys.',
        content: 'নদী বন ফল ফুল জল বায়ু ঝড় বৃষ্টি নদী বন ফল ফুল জল বায়ু ঝড় বৃষ্টি নদী বন ফল ফুল জল বায়ু ঝড় বৃষ্টি',
        difficulty: 'advanced',
        minWpm: 38,
        minAccuracy: 97
      },
      {
        id: 'l_adv_hb_8',
        title: 'Word Builder: Abstract',
        description: 'Abstract concepts.',
        content: 'মন ধন জন বন পণ রণ ক্ষণ মন ধন জন বন পণ রণ ক্ষণ মন ধন জন বন পণ রণ ক্ষণ',
        difficulty: 'advanced',
        minWpm: 38,
        minAccuracy: 97
      },
      {
        id: 'l_adv_hb_9',
        title: 'Sentence Flow: Questions',
        description: 'Question sentences.',
        content: 'কি কর? কেন কর? কার বল? কবে যাবে? কি কর? কেন কর? কার বল? কবে যাবে? কি কর? কেন কর? কার বল? কবে যাবে?',
        difficulty: 'advanced',
        minWpm: 40,
        minAccuracy: 98
      },
      {
        id: 'l_adv_hb_10',
        title: 'Final Gauntlet: Home & Bottom',
        description: 'Complex text using Home and Bottom rows.',
        content: 'জলে কুমির। বনে বাঘ। ডালে পাখি। ফল পাকলে। জলে কুমির। বনে বাঘ। ডালে পাখি। ফল পাকলে। জলে কুমির। বনে বাঘ। ডালে পাখি। ফল পাকলে।',
        difficulty: 'advanced',
        minWpm: 42,
        minAccuracy: 98
      }
    ]
  },

  // --- JUKTOBORNO (CONJUNCTS) MASTERY ---
  {
    id: 'sec_juktoborno_basics',
    title: 'Juktoborno (Conjuncts) Mastery',
    description: 'Master the art of combining letters using the Link key (G).',
    lessons: [
      {
        id: 'l_jukto_1',
        title: 'Level 1: Home Row Bases',
        description: 'Common conjuncts using Home Row characters (kt, tt, dd, st).',
        content: 'ক্ত ক্ত ত্ত ত্ত দ্দ দ্দ স্ত স্ত ক্ত ক্ত ত্ত ত্ত দ্দ দ্দ স্ত স্ত শক্ত রক্ত উত্তর সত্তা উদ্দেশ্য সদ্ভাব সস্তা অস্ত',
        difficulty: 'advanced',
        minWpm: 25,
        minAccuracy: 90
      },
      {
        id: 'l_jukto_2',
        title: 'Level 2: Top Row Bases',
        description: 'Common conjuncts using Top Row characters (cc, jj, pt, cch).',
        content: 'চ্চ চ্চ জ্জ জ্জ প্ট প্ট চ্ছ চ্ছ চ্চ চ্চ জ্জ জ্জ প্ট প্ট চ্ছ চ্ছ উচ্চ বাচ্চা লজ্জা সজ্জা কপ্টার ইচ্ছা তুচ্ছ',
        difficulty: 'advanced',
        minWpm: 25,
        minAccuracy: 90
      },
      {
        id: 'l_jukto_3',
        title: 'Level 3: Bottom Row Bases',
        description: 'Common conjuncts using Bottom Row characters (ll, mm, nn, mb).',
        content: 'ল্ল ল্ল ম্ম ম্ম ন্ন ন্ন ম্ব ম্ব ল্ল ল্ল ম্ম ম্ম ন্ন ন্ন ম্ব ম্ব উল্লাস পাল্লা সম্মান সম্মতি অন্ন ভিন্ন লম্বা খাম্বা',
        difficulty: 'advanced',
        minWpm: 25,
        minAccuracy: 90
      },
      {
        id: 'l_jukto_4',
        title: 'Level 4: Cross-Row (N & G)',
        description: 'Combining N and G groups (nt, nd, ng, nk).',
        content: 'ন্ত ন্ত ন্দ ন্দ ঙ্গ ঙ্গ ঙ্ক ঙ্ক ন্ত ন্ত ন্দ ন্দ ঙ্গ ঙ্গ ঙ্ক ঙ্ক শান্ত অনন্ত আনন্দ মন্দ সঙ্গে গঙ্গা অঙ্ক শঙ্কা',
        difficulty: 'advanced',
        minWpm: 28,
        minAccuracy: 92
      },
      {
        id: 'l_jukto_5',
        title: 'Level 5: Cross-Row (M & P)',
        description: 'Combining M and P groups (mp, lp, sp, sph).',
        content: 'ম্প ম্প ল্প ল্প স্প স্প স্ফ স্ফ ম্প ম্প ল্প ল্প স্প স্প স্ফ স্ফ কম্প চম্পা গল্প অল্প স্পর্শ স্পষ্ট আস্ফালন স্ফীত',
        difficulty: 'advanced',
        minWpm: 28,
        minAccuracy: 92
      },
      {
        id: 'l_jukto_6',
        title: 'Level 6: The "S" & "Sh" Group',
        description: 'Complex S-conjuncts (sht, shth, sk, shc).',
        content: 'ষ্ট ষ্ট ষ্ঠ ষ্ঠ স্ক স্ক শ্চ শ্চ ষ্ট ষ্ট ষ্ঠ ষ্ঠ স্ক স্ক শ্চ শ্চ কষ্ট নষ্ট ষষ্ঠ শ্রেষ্ঠ স্কুল পুরস্কার পশ্চিম নিশ্চয়',
        difficulty: 'advanced',
        minWpm: 28,
        minAccuracy: 92
      },
      {
        id: 'l_jukto_7',
        title: 'Level 7: Special Forms',
        description: 'Unique shapes (kkh, gyo, hm, hn).',
        content: 'ক্ষ ক্ষ জ্ঞ জ্ঞ হ্ম হ্ম হ্ন হ্ন ক্ষ ক্ষ জ্ঞ জ্ঞ হ্ম হ্ম হ্ন হ্ন রক্ষা শিক্ষা জ্ঞান বিজ্ঞান ব্রহ্ম ব্রাহ্মণ চিহ্ন বহ্নি',
        difficulty: 'advanced',
        minWpm: 28,
        minAccuracy: 92
      },
      {
        id: 'l_jukto_8',
        title: 'Level 8: Juktoborno Mastery',
        description: 'Real-world words combining various conjuncts.',
        content: 'স্বাধীনতা দিবস। আন্তর্জাতিক মাতৃভাষা। উজ্জ্বল ভবিষ্যৎ। স্বাস্থ্যই সম্পদ। শিক্ষা জাতির মেরুদণ্ড। পরিশ্রম সৌভাগ্যের চাবিকাঠি।',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 95
      }
    ]
  },

  // --- JUKTOBORNO RANDOM PRACTICE ---
  {
    id: 'sec_juktoborno_random',
    title: 'Ultimate Juktoborno Challenge',
    description: 'Intensive random practice of complex conjuncts (Juktoborno) with extensive content.',
    lessons: [
      {
        id: 'l_jukto_rand_1',
        title: 'Random Mix: Common',
        description: 'Practice common daily conjuncts.',
        content: 'বৃষ্টি পড়ছে। সৃষ্টির শুরু। দৃষ্টি নন্দন। মিষ্টি কথা। নষ্ট সময়। কষ্টের দিন। স্পষ্ট করে বলো। আমি সন্তুষ্ট। একান্ত ব্যক্তিগত। শান্ত পরিবেশ। ক্লান্ত শরীর। ভ্রান্ত ধারণা। নদীর প্রান্ত। গল্পের অন্ত। অনন্ত আকাশ। জীবন্ত মাছ। জ্বলন্ত আগুন। বৃষ্টি পড়ছে। সৃষ্টির শুরু। দৃষ্টি নন্দন। মিষ্টি কথা। নষ্ট সময়। কষ্টের দিন। স্পষ্ট করে বলো। আমি সন্তুষ্ট। একান্ত ব্যক্তিগত। শান্ত পরিবেশ। ক্লান্ত শরীর। ভ্রান্ত ধারণা।',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 92
      },
      {
        id: 'l_jukto_rand_2',
        title: 'Random Mix: Intellectual',
        description: 'Words related to knowledge and self.',
        content: 'বিজ্ঞান ও প্রযুক্তি। অজ্ঞান অন্ধকার। প্রজ্ঞান ও সাধনা। সংজ্ঞান ও চেতনা। সম্মান ও শ্রদ্ধা। তন্ময় হয়ে শোনা। চিন্ময় আনন্দ। মৃন্ময় শিল্প। উন্মেষ ও বিকাশ। উন্মাদ হওয়া ঠিক নয়। জন্ম ও মৃত্যু। জন্মান্তরবাদ। মনের দ্বন্দ্ব। শক্তিশালী প্রতিদ্বন্দ্বী। মহত্ত্ব ও উদারতা। বিজ্ঞান ও প্রযুক্তি। অজ্ঞান অন্ধকার। প্রজ্ঞান ও সাধনা। সংজ্ঞান ও চেতনা। সম্মান ও শ্রদ্ধা। তন্ময় হয়ে শোনা। চিন্ময় আনন্দ। মৃন্ময় শিল্প। উন্মেষ ও বিকাশ।',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 92
      },
      {
        id: 'l_jukto_rand_3',
        title: 'Random Mix: Culture',
        description: 'Cultural and formal vocabulary.',
        content: 'পরিষ্কার পরিচ্ছন্ন। নতুন আবিষ্কার। তিরস্কার করা ঠিক নয়। সংস্কার ও পরিবর্তন। নিজস্ব সংস্কৃতি। কৃষ্টি ও কালচার। সৃষ্টির রহস্য। দৃষ্টি শক্তি। মিষ্টি হাসি। নষ্ট জীবন। কষ্ট ও সুখ। স্পষ্ট বক্তব্য। সন্তুষ্ট থাকা। একান্ত আপন। শান্ত স্বভাব। ক্লান্ত পথিক। ভ্রান্ত পথ। পরিষ্কার পরিচ্ছন্ন। নতুন আবিষ্কার। তিরস্কার করা ঠিক নয়। সংস্কার ও পরিবর্তন। নিজস্ব সংস্কৃতি। কৃষ্টি ও কালচার। সৃষ্টির রহস্য।',
        difficulty: 'advanced',
        minWpm: 32,
        minAccuracy: 94
      },
      {
        id: 'l_jukto_rand_4',
        title: 'Random Mix: Complex',
        description: 'Harder combinations and rare forms.',
        content: 'গ্রীষ্মের ছুটি। উষ্ম ও আবেগ। ভষ্ম ও ছাই। সূক্ষ্ম বিচার। লক্ষ্মণ ও রাম। যক্ষ্মা রোগ। ব্রাহ্মণ ও পণ্ডিত। ব্রহ্মপুত্র নদ। আহ্বান ও নিবেদন। জিহ্বা ও স্বাদ। গহ্বর ও গুহা। গ্রীষ্মের ছুটি। উষ্ম ও আবেগ। ভষ্ম ও ছাই। সূক্ষ্ম বিচার। লক্ষ্মণ ও রাম। যক্ষ্মা রোগ। ব্রাহ্মণ ও পণ্ডিত। ব্রহ্মপুত্র নদ। আহ্বান ও নিবেদন। জিহ্বা ও স্বাদ। গহ্বর ও গুহা। গ্রীষ্মের ছুটি। উষ্ম ও আবেগ।',
        difficulty: 'advanced',
        minWpm: 32,
        minAccuracy: 94
      },
      {
        id: 'l_jukto_rand_5',
        title: 'Random Mix: Ultimate',
        description: 'The final juktoborno endurance test.',
        content: 'আন্তর্জাতিক সম্পর্ক। মাতৃত্ব ও স্নেহ। পিতৃত্ব ও দায়িত্ব। ভ্রাতৃত্ব বন্ধন। কর্তৃত্ব ও ক্ষমতা। নেতৃত্ব ও গুণাবলী। গন্তব্য অনেক দূর। বক্তব্য ও ভাষণ। মন্তব্য করা সহজ। গন্তব্যস্থল ও যাত্রা। আন্তর্জাতিক সম্পর্ক। মাতৃত্ব ও স্নেহ। পিতৃত্ব ও দায়িত্ব। ভ্রাতৃত্ব বন্ধন। কর্তৃত্ব ও ক্ষমতা। নেতৃত্ব ও গুণাবলী। গন্তব্য অনেক দূর। বক্তব্য ও ভাষণ। মন্তব্য করা সহজ। গন্তব্যস্থল ও যাত্রা।',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 95
      }
    ]
  },

  // --- BANGLA NUMBER MASTERY ---
  {
    id: 'sec_bangla_numbers',
    title: 'Bangla Number Mastery',
    description: 'Master digits 0-9, mathematical symbols, and alphanumeric typing.',
    lessons: [
      {
        id: 'l_num_left',
        title: 'Left Hand Digits (1-5)',
        description: 'Practice digits ১, ২, ৩, ৪, ৫ using left hand fingers.',
        content: '১ ২ ৩ ৪ ৫ ১ ২ ৩ ৪ ৫ ১২ ৩৪ ৪৫ ১২৩৪৫ ৫৪৩২১ ১১ ২২ ৩৩ ৪৪ ৫৫ ১২৩ ২৩৪ ৩৪৫ ১১২৩৪৫ ৫৪৩২১ ১১২৩ ৩৪৪৫ ১২১২ ৩৪৩৪ ৪৫৪৫ ১ ৫ ২ ৪ ৩ ১১২৩৪৫ ১২৩ ৪৫ ৩২১ ৪৩২ ১২৩৪৫ ৫৪৩২১',
        difficulty: 'advanced',
        minWpm: 25,
        minAccuracy: 95
      },
      {
        id: 'l_num_right',
        title: 'Right Hand Digits (6-0)',
        description: 'Practice digits ৬, ৭, ৮, ৯, ০ using right hand fingers.',
        content: '৬ ৭ ৮ ৯ ০ ৬ ৭ ৮ ৯ ০ ৬৭ ৭৮ ৯০ ৬৭৮ ৭৮৯ ৮৯০ ৬৬ ৭৭ ৮৮ ৯৯ ০০ ৬৬৭৭ ৮৮৯৯ ০০৯০ ৮৭৬৫ ০৯৮৭৬ ৬৭৮৯০ ০ ৯ ৮ ৭ ৬ ৬৭৮৯০ ০৯৮৭৬ ৬৭৮৯০ ৯০৮৭৬',
        difficulty: 'advanced',
        minWpm: 25,
        minAccuracy: 95
      },
      {
        id: 'l_num_patterns',
        title: 'Number Patterns',
        description: 'Complex numerical patterns across the full row.',
        content: '১২৩৪৫৬৭৮৯০ ০৯৮৭৬৫৪৩২১ ১০ ২৯ ৩৮ ৪৭ ৫৬ ৬৫ ৭৪ ৮৩ ৯২ ০১ ১০১০ ২০২০ ৩০৩০ ৪০৪০ ৫০৫০ ৬০৬০ ৭০৭০ ৮০৮০ ৯০৯০ ১০০ ২০০ ৫০০ ১০০০ ৫০০০ ১০০০০ ৫৪৩২১০ ১২৩৪৫৬৭৮৯০ ১ ১০ ১০০ ১০০০',
        difficulty: 'advanced',
        minWpm: 28,
        minAccuracy: 95
      },
      {
        id: 'l_num_history',
        title: 'Historical Dates',
        description: 'Practice years and dates in history.',
        content: '১৯৫২ ১৯৭১ ২০২৪ ১৪৩১ ১৯৪৬ ১৮৫৭ ২০০০ ২০১০ ২০২১ ২০৩০ ২০৪১ ১৯৪৭ ১৯৭৫ ১৯৯০ ১৯৯১ ২০০১ ২০০৮ ১ ২ ৩ ৪ ৫ ৬ ৭ ৮ ৯ ১০ ১১ ১২ ১৩ ১৪ ১৫ ১৯৫২ ১৯৭১ ২০২৪ ১৪৩১ ১৯৪৬ ১৮৫৭',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_num_contact',
        title: 'Contact Info & IDs',
        description: 'Simulate mobile numbers and IDs.',
        content: '০১৭১১ ৫৬৭৮৯০ ০১৯১২ ৩৪৫৬৭৮ ৮৮০১৭ ১২৩৪৫৬৭৮ ০১৭১২ ৩৪৫৬৭৮ ০১৮১৯ ১২৩৪৫৬ ০১৬৭৮ ৯০১২৩৪ ১১২২৩৩৪৫৫ ৬৬৭৭৮৮৯৯০ ১০১ ১০২ ১০৩ ১০৪ ১০৫ ২০২৪ ১২৩৪ ৫৬৭৮',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 96
      },
      {
        id: 'l_num_sentences',
        title: 'Numbers in Context',
        description: 'Real sentences containing numbers.',
        content: 'আমার বয়স ২৫ বছর। ১ হালি ডিম ৫০ টাকা। ১৯৫২ সালে ভাষা আন্দোলন হয়। ১ বছরে ৩৬৫ দিন। ১ দিনে ২৪ ঘণ্টা। ১ ঘণ্টায় ৬০ মিনিট। ১ মিনিটে ৬০ সেকেন্ড। পদ্মা সেতুর দৈর্ঘ্য ৬.১৫ কিলোমিটার। বাংলাদেশের আয়তন ১,৪৭,৫৭০ বর্গকিলোমিটার। পোস্ট কোড ১২৩০। আমার বয়স ২৫ বছর। ১ হালি ডিম ৫০ টাকা।',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_num_math',
        title: 'Math & Calculations',
        description: 'Digits mixed with mathematical symbols (+, -, =).',
        content: '১০ + ২০ = ৩০। ১০০ - ৫০ = ৫০। ৫০% লাভ। ৫০০ টাকা + ২০০ টাকা = ৭০০ টাকা। ১ + ১ = ২। ২ + ২ = ৪। ৩ x ৩ = ৯। ১০ / ২ = ৫। (১০০ + ২০০) = ৩০০। ৫% ভ্যাট। ১০ + ২০ = ৩০। ১০০ - ৫০ = ৫০। ৫০% লাভ। ৫০০ টাকা + ২০০ টাকা = ৭০০ টাকা।',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 96
      },
      {
        id: 'l_num_random_complex',
        title: 'Random Complex Number Patterns',
        description: 'Intensive practice with random, long, and complex number sequences.',
        content: '১২৩৪৫৬ ৭৮৯০১২ ৩৪৫৬৭৮ ৯০১২৩৪ ৯৮৭৬৫৪ ৩২১০৯৮ ৬৫৪৩২১ ০১৯১২৩৪৫৬৭ ৮৮০১৭০০০০০০ ১১২২৩৩৪৪৫৫ ৫৪৩২১১২৩৪৫ ৬৭৮৯০৯৮৭৬৫ ১০২০৩০৪০৫০ ৬০৭০৮০৯০ ১২৩৪ ৫৬৭৮ ৯০১২ ৩৪৫৬ ৭৮৯০ ১২০৯ ৩৮৪৭ ৫৬৫৬ ৪৩২১ ০৯৮৭ ৬৬৭৭৮৮ ১১২২৩৩ ৪৪৫৫৬৬ ৯৯১০১০ ২০৩০৪০ ৫০৬০৭০ ৮০৯০৮০ ১.২৩ ৪.৫৬ ৭.৮৯ ১০০.০০ ৫০০.৫০ ১২৩৪.৫৬ ৭৮৯০.১২ ৩৪৫.৬৭ ৯৮৭৬.৫৪ ৩২১০.৯৮ ৬৭৮৯০১২৩৪৫ ৫৪৩২১০৯৮৭৬ ১১১২২২৩৩৩৪৪৪ ৫৫৫৬৬৬৭৭৭৮৮৮ ৯৯৯০০০১১২৩ ৪৪৫৫৬৬৭৭৮৮ ৯৯০০১১২২৩৩ ৪৪৫৫৬৬৭৭৮৮ ১০১ ১০৩ ১০৫ ১০৭ ১০৯ ২০২ ২০৪ ২০৬ ২০৮ ২১০ ৩০১ ৩০৩ ৩০৫ ৩০৭ ৩০৯',
        difficulty: 'advanced',
        minWpm: 32,
        minAccuracy: 96
      }
    ]
  },

  // --- SYMBOL & PUNCTUATION MASTERY ---
  {
    id: 'sec_symbol_mastery',
    title: 'Symbol & Punctuation Mastery',
    description: 'Master punctuations and symbols. Covers all standard keys: Quotes, Brackets, Tilde, etc.',
    lessons: [
      {
        id: 'l_sym_basic_punc',
        title: 'Basic Punctuation',
        description: 'Comma (,), Dot (.), Semi (;), Quote (\'), Hyphen (-), Slash (/), Dari (।).',
        content: ', . ; \' - / । , . ; \' - / ক, খ. গ; ঘ\' ঙ- চ/ ছ। ,.;\'-/। ,.;\'-/। ১,০০০ ৩.১৪ ক-খ এবং/অথবা \'উদ্ধৃতি\' শেষ। , . ; \' - / ।',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_sym_shift_punc',
        title: 'Shift Punctuation',
        description: 'Less (<), Greater (>), Colon (:), Double Quote ("), Underscore (_), Question (?).',
        content: '< > : " _ ? < > : " _ ? ১<২ ৩>১ নাম: "উক্তি" আ_ই কি? < > : " _ ? < > : " _ ? "হ্যালো" :উত্তর ১_২ কি? না।',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_sym_num_left',
        title: 'Left Number Symbols',
        description: 'Exclamation (!), At (@), Hash (#), Taka (৳), Percent (%).',
        content: '! @ # ৳ % ! @ # ৳ % ১! ২@ ৩# ৪৳ ৫% !না @নাম #ট্যাগ ৫০০৳ ৫০% ! @ # ৳ % ! @ # ৳ % ১০০% লাভ ১০০০৳ #১ @মেইল',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_sym_num_right',
        title: 'Right Number Symbols',
        description: 'Caret (^), Ampersand (&), Asterisk (*), Parens ( ).',
        content: '^ & * ( ) ^ & * ( ) ৬^ ৭& ৮* ৯( ০) ক^২ খ&গ ৩*৩=৯ (শুরু) (শেষ) ^ & * ( ) ^ & * ( ) (ক+খ)^২ ৫*৫=২৫',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_sym_hyphen_eq',
        title: 'Hyphens & Equations',
        description: 'Minus (-), Underscore (_), Equal (=), Plus (+).',
        content: '- _ = + - _ = + ১-১=০ ১+১=২ আ_ই ক-খ = + - _ ১০+৫=১৫ ২০-১০=১০ ক_খ গ+ঘ=ঙ - _ = + - _ = +',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_sym_brackets',
        title: 'Brackets & Braces',
        description: 'Square [ ] and Curly { } brackets.',
        content: '[ ] { } [ ] { } [১] {২} [ক] {খ} [শুরু] {শেষ} [ ] { } [ ] { } তালিকা: [১, ২, ৩] সেট: {ক, খ, গ} [ ] { }',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_sym_rare',
        title: 'Rare & Tilde',
        description: 'Backtick (`) and Tilde (~).',
        content: '` ~ ` ~ ` ~ ` ~ `কোড` ~১ `variable` ~২ ` ~ ` ~ ` ~ ` ~ `test` ~approx ` ~ ` ~',
        difficulty: 'advanced',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_sym_quotes',
        title: 'Quotes in Context',
        description: 'Practice single (\') and double (") quotes in text.',
        content: '"আমি বললাম," \'না।\' "সে বলল," \'হ্যাঁ।\' \'ক\' এবং \'খ\'। "মানুষের জীবন।" \'সত্য\' কথা। "মিথ্যা" নয়। "আমি বললাম," \'না।\' "সে বলল," \'হ্যাঁ।\'',
        difficulty: 'advanced',
        minWpm: 32,
        minAccuracy: 96
      },
      {
        id: 'l_sym_bottom_punc_mastery',
        title: 'Bottom Row Punctuation',
        description: 'Intensive drill for critical bottom row punctuations: , < . > / ?',
        content: ', < . > / ? , < . > / ? ক, খ< গ. ঘ> ঙ/ চ? ১,০০০ ১০<২০ ৩.১৪ ১>০ এবং/অথবা কি? , . / ? < > , . / ? < > ১,২ ৩.৪ ৫/৬',
        difficulty: 'advanced',
        minWpm: 32,
        minAccuracy: 96
      },
      {
        id: 'l_sym_internet',
        title: 'Internet & Code',
        description: 'Email, URL, and Hashtags using @ # / . :',
        content: 'user@gmail.com www.website.com #hashtag https://site.com/page user@domain.com #trend @mention 192.168.0.1 C:/path/file',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_sym_math_fin',
        title: 'Math & Finance',
        description: 'Financial and mathematical expressions.',
        content: '৫০০৳ + ভ্যাট ৫% = ৫২৫৳। ১০০০৳ - ১০% ছাড় = ৯০০৳। ১+২=৩। ৩*৪=১২। ১২/৩=৪। ১০>৫। ২<৪। (৫+৫)*২=২০। ৫০০৳ + ভ্যাট ৫% = ৫২৫৳।',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_sym_complex',
        title: 'Complex Expressions',
        description: 'Nested brackets and mixed symbols.',
        content: '[(১+২)*{৩-১}] = ৬। #ট্যাগ @নাম "উক্তি" (ব্র্যাকেট)। ১/২ অংশ। ক-খ+গ। [তালিকা: ১, ২]। {সেট: ক, খ}। [(১+২)*{৩-১}] = ৬।',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_sym_mastery_final',
        title: 'Symbol Mastery Final',
        description: 'The ultimate test of all symbols and punctuation.',
        content: '"হ্যালো!" সে বলল; \'কেমন আছ?\' ১+১=২; ২*২=৪। ই-মেইল: me@test.com। #হ্যাশট্যাগ। দাম: ৫০০৳ (ভ্যাট ৫%)। [বি:দ্র:] কাজ শেষ। {বিশেষ দ্রষ্টব্য}। ১০০% খাঁটি। "হ্যালো!" সে বলল; \'কেমন আছ?\' ১+১=২; ২*২=৪।',
        difficulty: 'advanced',
        minWpm: 40,
        minAccuracy: 97
      }
    ]
  },
  
  // --- BASIC LEVEL PRACTICE ---
  {
    id: 'sec_basic_level_practice',
    title: 'Basic Level Practice',
    description: 'Enormous practice content with all characters, numbers, and symbols.',
    lessons: [
      {
        id: 'l_basic_prac_1',
        title: 'Basic Mix: Home & Numbers',
        description: 'Mixing home row letters with digits 1-5.',
        content: 'ক১ খ২ গ৩ ঘ৪ ঙ৫ অ১ আ২ ই৩ ঈ৪ উ৫ ক১খ২ গ৩ঘ৪ ঙ৫অ১ আ২ই৩ ঈ৪উ৫ ১ক ২খ ৩গ ৪ঘ ৫ঙ ১অ ২আ ৩ই ৪ঈ ৫উ ক১খ২গ৩ঘ৪ঙ৫',
        difficulty: 'intermediate',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_basic_prac_2',
        title: 'Basic Mix: Top & Symbols',
        description: 'Mixing top row letters with basic punctuation.',
        content: 'চ, ছ. জ; ঝ\' ঞ- ট, ঠ. ড; ঢ\' ণ- চ,ছ. জ;ঝ\' ঞ-ট, ঠ.ড; ঢ\'ণ- ,চ .ছ ;জ \'ঝ -ঞ ,ট .ঠ ;ড \'ঢ -ণ চ,ছ.জ;ঝ\'',
        difficulty: 'intermediate',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_basic_prac_3',
        title: 'Basic Mix: Bottom & Brackets',
        description: 'Mixing bottom row letters with brackets.',
        content: 'ত[ থ] দ{ ধ} ন( প) ফ[ ব] ভ{ ম} ত[থ] দ{ধ} ন(প) ফ[ব] ভ{ম} [ত] {থ} (দ) [ধ] {ন} (প) [ফ] {ব} (ভ) ত[থ]দ{ধ}',
        difficulty: 'intermediate',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_basic_prac_4',
        title: 'Alpha-Numeric Drill',
        description: 'Combining words with numbers.',
        content: 'কলম১ খাতা২ বই৩ চশমা৪ ঘড়ি৫ কলম১ খাতা২ বই৩ চশমা৪ ঘড়ি৫ ১কলম ২খাতা ৩বই ৪চশমা ৫ঘড়ি ক১ল২ম৩ খ৪ত৫া৬ ব৭ই৮ চ৯শ১০মা',
        difficulty: 'intermediate',
        minWpm: 32,
        minAccuracy: 95
      },
      {
        id: 'l_basic_prac_5',
        title: 'Symbolic Sentences',
        description: 'Sentences heavy with punctuation.',
        content: 'কি? না! কেন? হ্যা; এবং/অথবা। কি? না! কেন? হ্যা; এবং/অথবা। "সত্য" - মিথ্যা। ১+১=২। ৩*৩=৯। ১০% লাভ! কি? না! কেন?',
        difficulty: 'intermediate',
        minWpm: 32,
        minAccuracy: 95
      },
      {
        id: 'l_basic_prac_6',
        title: 'Complex IDs',
        description: 'Practice typing IDs and codes.',
        content: 'ID: ১২৩৪৫ Code: ক#১খ@২ Pass: অ!আ?ই%১ ID: ৬৭৮৯০ Code: গ$৩ঘ^৪ Pass: উ&ঊ*ঊ৫ user@id.com #১২৩ #৪৫৬ @নাম ১-২-৩-৪',
        difficulty: 'intermediate',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_basic_prac_7',
        title: 'Financial Data',
        description: 'Typing currency and math symbols.',
        content: '৫০০৳ + ১০০৳ = ৬০০৳। ১০% ভ্যাট। ২.৫% সুদ। ১০০০৳ - ৫০০৳ = ৫০০৳। ৫ * ৫ = ২৫। ১০ / ২ = ৫। মোট: ১,৫০০.০০৳।',
        difficulty: 'intermediate',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_basic_prac_8',
        title: 'Internet Addresses',
        description: 'Typing URLs and emails.',
        content: 'http://site.com www.bangla.net name@email.com #tag @user /path/to/file C:\\Doc\\File.txt 192.168.1.1 info@site.org',
        difficulty: 'intermediate',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_basic_prac_9',
        title: 'Mathematical Equations',
        description: 'Complex math typing.',
        content: '(a+b)^2 = a^2 + 2ab + b^2. 10 < 20. 50 > 30. {1, 2, 3}. [x + y]. 100% Correct. 1/2 + 1/2 = 1. 3.1416.',
        difficulty: 'intermediate',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_basic_prac_10',
        title: 'The Ultimate Mix',
        description: 'Chaos mode: Everything combined.',
        content: 'ক১, খ২; গ৩! ঘ৪? ঙ৫. চ৬- ছ৭_ জ৮= ঝ৯+ ঞ০/ ট! ঠ@ ড# ঢ$ ণ% ত^ থ& দ* ধ( ন) ১+২=৩; ক-খ? "গ" এবং \'ঘ\'। ১০০% #১',
        difficulty: 'intermediate',
        minWpm: 38,
        minAccuracy: 97
      }
    ]
  },

  // --- INTERMEDIATE LEVEL PRACTICE ---
  {
    id: 'sec_intermediate_practice',
    title: 'Intermediate Level Practice',
    description: 'Robust practice content introducing common conjuncts (Juktoborno).',
    lessons: [
      {
        id: 'l_inter_1',
        title: 'Nature & Environment',
        description: 'Practice words like বৃক্ষ (Tree), বৃষ্টি (Rain).',
        content: 'গাছপালা আমাদের বন্ধু। বৃক্ষ রোপণ করলে পরিবেশ রক্ষা পায়। আষাঢ় মাসে প্রচুর বৃষ্টি হয়। প্রকৃতির সৌন্দর্য আমাদের মুগ্ধ করে। সবুজ বনানী ও স্বচ্ছ জলধারা মনকে শান্ত করে। গাছপালা আমাদের বন্ধু। বৃক্ষ রোপণ করলে পরিবেশ রক্ষা পায়। আষাঢ় মাসে প্রচুর বৃষ্টি হয়।',
        difficulty: 'intermediate',
        minWpm: 30,
        minAccuracy: 95
      },
      {
        id: 'l_inter_2',
        title: 'Science & Technology',
        description: 'Practice বিজ্ঞান (Science), প্রযুক্তি (Technology).',
        content: 'বিজ্ঞান ও প্রযুক্তি মানুষের জীবনযাত্রার মান উন্নত করেছে। বিদ্যুৎ ছাড়া আধুনিক জীবন অচল। কম্পিউটার ও ইন্টারনেটের ব্যবহার দিন দিন বাড়ছে। যান্ত্রিক ত্রুটির কারণে কাজ বন্ধ ছিল। আবিষ্কারের নেশায় বিজ্ঞানীরা মগ্ন থাকেন। বিজ্ঞান ও প্রযুক্তি মানুষের জীবনযাত্রার মান উন্নত করেছে।',
        difficulty: 'intermediate',
        minWpm: 32,
        minAccuracy: 95
      },
      {
        id: 'l_inter_3',
        title: 'Health & Wellness',
        description: 'Practice স্বাস্থ্য (Health), ডাক্তার (Doctor).',
        content: 'স্বাস্থ্যই সকল সুখের মূল। প্রতিদিন পুষ্টিকর খাবার খাওয়া উচিত। অসুস্থ হলে ডাক্তারের পরামর্শ নেওয়া প্রয়োজন। নিয়মিত ব্যায়াম শরীরকে সুস্থ রাখে। পরিষ্কার পরিচ্ছন্নতা ঈমানের অঙ্গ। স্বাস্থ্যই সকল সুখের মূল। প্রতিদিন পুষ্টিকর খাবার খাওয়া উচিত।',
        difficulty: 'intermediate',
        minWpm: 32,
        minAccuracy: 95
      },
      {
        id: 'l_inter_4',
        title: 'Education',
        description: 'Practice শিক্ষা (Education), ছাত্র (Student).',
        content: 'শিক্ষাই জাতির মেরুদণ্ড। আদর্শ ছাত্র দেশের ভবিষ্যৎ। জ্ঞান অর্জনের কোনো শেষ নেই। বিদ্যালয়ে নিয়মিত উপস্থিত থাকা উচিত। শিক্ষকদের সম্মান করা আমাদের কর্তব্য। পরীক্ষার প্রস্তুতি ভালো হওয়া চাই। শিক্ষাই জাতির মেরুদণ্ড। আদর্শ ছাত্র দেশের ভবিষ্যৎ।',
        difficulty: 'intermediate',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_inter_5',
        title: 'Culture & Tradition',
        description: 'Practice সংস্কৃতি (Culture), ঐতিহ্য (Tradition).',
        content: 'পহেলা বৈশাখ বাঙালির প্রাণের উৎসব। আমাদের সংস্কৃতি ও ঐতিহ্য অত্যন্ত সমৃদ্ধ। সাংস্কৃতিক অনুষ্ঠানে গান ও নাচের আয়োজন করা হয়। উৎসবের আনন্দ সবার সাথে ভাগ করে নেওয়া উচিত। বাংলা নববর্ষে সবাই নতুন পোশাক পরে। পহেলা বৈশাখ বাঙালির প্রাণের উৎসব।',
        difficulty: 'intermediate',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_inter_6',
        title: 'Social Responsibility',
        description: 'Practice সমাজ (Society), দায়িত্ব (Duty).',
        content: 'মানুষ সামাজিক জীব। একে অপরের বিপদে সাহায্য করা উচিত। সমাজের নিয়ম কানুন মেনে চলা সবার দায়িত্ব। অন্যায়ের প্রতিবাদ করা সাহসের কাজ। বন্ধন দৃঢ় করতে হলে বিশ্বাস প্রয়োজন। মানুষ সামাজিক জীব। একে অপরের বিপদে সাহায্য করা উচিত।',
        difficulty: 'intermediate',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_inter_7',
        title: 'History & Pride',
        description: 'Practice ইতিহাস (History), স্বাধীনতা (Independence).',
        content: 'আমাদের মুক্তিযুদ্ধের ইতিহাস গৌরবের। ১৯৭১ সালে বাংলাদেশ স্বাধীনতা অর্জন করে। বিজয় দিবসে আমরা শহীদদের শ্রদ্ধা জানাই। বঙ্গবন্ধুর নেতৃত্ব আমাদের অনুপ্রাণিত করে। দেশের জন্য প্রাণ দেওয়া বীরদের আমরা ভুলব না। আমাদের মুক্তিযুদ্ধের ইতিহাস গৌরবের।',
        difficulty: 'intermediate',
        minWpm: 38,
        minAccuracy: 96
      },
      {
        id: 'l_inter_8',
        title: 'Literature',
        description: 'Practice সাহিত্য (Literature), গল্প (Story).',
        content: 'বাংলা সাহিত্য বিশ্বদরবারে সমাদৃত। রবীন্দ্রনাথ ঠাকুর নোবেল পুরস্কার পেয়েছেন। নজরুলের বিদ্রোহী কবিতা আমাদের সাহস যোগায়। বইমেলায় নতুন নতুন বই প্রকাশিত হয়। গল্প ও উপন্যাস পড়ার অভ্যাস ভালো। বাংলা সাহিত্য বিশ্বদরবারে সমাদৃত।',
        difficulty: 'intermediate',
        minWpm: 38,
        minAccuracy: 96
      },
      {
        id: 'l_inter_9',
        title: 'Travel & Adventure',
        description: 'Practice ভ্রমণ (Travel), কক্সবাজার (Cox\'s Bazar).',
        content: 'ভ্রমণ করলে জ্ঞান বাড়ে। কক্সবাজার বিশ্বের দীর্ঘতম সমুদ্র সৈকত। পাহাড়ের সৌন্দর্য দেখতে অনেকেই বান্দরবান যায়। ছুটির দিনে ঘুরতে যাওয়া আনন্দের। প্রকৃতির কাছাকাছি থাকলে মন ভালো থাকে। ভ্রমণ করলে জ্ঞান বাড়ে। কক্সবাজার বিশ্বের দীর্ঘতম সমুদ্র সৈকত।',
        difficulty: 'intermediate',
        minWpm: 40,
        minAccuracy: 97
      },
      {
        id: 'l_inter_10',
        title: 'Intermediate Mastery',
        description: 'Mixed sentences with various conjuncts.',
        content: 'আত্মবিশ্বাস সাফল্যের চাবিকাঠি। পরিশ্রমী ব্যক্তি কখনো হতাশ হয় না। পরিষ্কার ও স্বচ্ছ ধারণা থাকা ভালো। মিথ্যা বলা মহাপাপ। সম্মান পেতে হলে অন্যকে সম্মান দিতে হয়। সত্যের জয় সুনিশ্চিত। আত্মবিশ্বাস সাফল্যের চাবিকাঠি। পরিশ্রমী ব্যক্তি কখনো হতাশ হয় না।',
        difficulty: 'intermediate',
        minWpm: 40,
        minAccuracy: 97
      }
    ]
  },

  // --- ADVANCED LEVEL PRACTICE ---
  {
    id: 'sec_advanced_practice',
    title: 'Advanced Level Practice',
    description: 'Master complex conjuncts and advanced vocabulary with extensive content.',
    lessons: [
      {
        id: 'l_adv_prac_1',
        title: 'Literature & Philosophy',
        description: 'Complex thoughts using conjuncts like ত্ত্ব, হ্ম, চ্ছ.',
        content: 'মনুষ্যত্বের বিকাশ ও আত্মশুদ্ধি অত্যন্ত গুরুত্বপূর্ণ। ব্রহ্মাণ্ডের রহস্য উদ্ঘাটন করা বিজ্ঞানের লক্ষ্য। ইচ্ছাশক্তি থাকলে অসাধ্য সাধন করা যায়। তত্ত্ব ও তথ্যের সমন্বয়ে জ্ঞান সমৃদ্ধ হয়। সাহিত্য ও সংস্কৃতির চর্চা মনকে উদার করে। আধ্যাত্মিক চেতনা মানুষকে শান্ত করে। মনুষ্যত্বের বিকাশ ও আত্মশুদ্ধি অত্যন্ত গুরুত্বপূর্ণ। ব্রহ্মাণ্ডের রহস্য উদ্ঘাটন করা বিজ্ঞানের লক্ষ্য।',
        difficulty: 'advanced',
        minWpm: 35,
        minAccuracy: 96
      },
      {
        id: 'l_adv_prac_2',
        title: 'Governance & Politics',
        description: 'Formal words: ন্ত্ৰ, ষ্ট্র, ঙ্গ.',
        content: 'গণতান্ত্রিক রাষ্ট্রে জনগণের ক্ষমতাই প্রধান। মন্ত্রিপরিষদ দেশের শাসনকার্য পরিচালনা করে। রাষ্ট্রপতির ভাষণ অত্যন্ত তাৎপর্যপূর্ণ। আন্তর্জাতিক অঙ্গনে বাংলাদেশের অবস্থান সুদৃঢ়। স্বাধীনতা ও সার্বভৌমত্ব রক্ষা করা আমাদের পবিত্র দায়িত্ব। রাজনৈতিক স্থিতিশীলতা উন্নয়নের পূর্বশর্ত। গণতান্ত্রিক রাষ্ট্রে জনগণের ক্ষমতাই প্রধান। মন্ত্রিপরিষদ দেশের শাসনকার্য পরিচালনা করে।',
        difficulty: 'advanced',
        minWpm: 38,
        minAccuracy: 96
      },
      {
        id: 'l_adv_prac_3',
        title: 'Science & Innovation',
        description: 'Technical terms: জ্ঝ, ক্ষ, ল্প.',
        content: 'প্রযুক্তির উৎকর্ষে পৃথিবী হাতের মুঠোয়। মহাকাশ গবেষণা ও উপগ্রহ উৎক্ষেপণ এক যুগান্তকারী পদক্ষেপ। বৈজ্ঞানিক কল্পকাহিনী এখন বাস্তবে রূপ নিচ্ছে। কৃত্রিম বুদ্ধিমত্তা বা এআই এর ব্যবহার বাড়ছে। সূক্ষ্ম যন্ত্রপাতি তৈরিতে ন্যানো টেকনোলজি ব্যবহৃত হচ্ছে। বিদ্যুৎ সাশ্রয়ী প্রযুক্তি উদ্ভাবন জরুরি। প্রযুক্তির উৎকর্ষে পৃথিবী হাতের মুঠোয়। মহাকাশ গবেষণা ও উপগ্রহ উৎক্ষেপণ এক যুগান্তকারী পদক্ষেপ।',
        difficulty: 'advanced',
        minWpm: 38,
        minAccuracy: 96
      },
      {
        id: 'l_adv_prac_4',
        title: 'Nature\'s Fury',
        description: 'Descriptive text: ণ্ড, চণ্ড, স্ত.',
        content: 'প্রচণ্ড ঘূর্ণিঝড়ে উপকূলীয় অঞ্চল লণ্ডভণ্ড হয়ে গেছে। বিধ্বস্ত ঘরবাড়ি ও উপড়ে পড়া গাছপালা এক করুণ দৃশ্য। ত্রাণ ও পুনর্বাসন কার্যক্রম দ্রুত শুরু হয়েছে। দুর্যোগ মোকাবিলায় আমাদের প্রস্তুতি বাড়াতে হবে। প্রকৃতির রুদ্ররূপ মানুষের অসহায়ত্ব মনে করিয়ে দেয়। পরিবেশ দূষণ জলবায়ু পরিবর্তনের মূল কারণ। প্রচণ্ড ঘূর্ণিঝড়ে উপকূলীয় অঞ্চল লণ্ডভণ্ড হয়ে গেছে। বিধ্বস্ত ঘরবাড়ি ও উপড়ে পড়া গাছপালা এক করুণ দৃশ্য।',
        difficulty: 'advanced',
        minWpm: 40,
        minAccuracy: 97
      },
      {
        id: 'l_adv_prac_5',
        title: 'Art & Esthetics',
        description: 'Soft but complex sounds: ন্দ, ল্প, ম্প.',
        content: 'শিল্পীর তুলিতে ফুটে ওঠে রঙের আল্পনা। সঙ্গীতের মূর্ছনা ও ছন্দের জাদুতে শ্রোতারা মুগ্ধ। ভাস্কর্য ও স্থাপত্যশিল্প ইতিহাসের সাক্ষী। বসন্তের আগমনে প্রকৃতি নতুন সাজে সজ্জিত হয়। সৌন্দর্যবোধ ও রুচি মানুষের ব্যক্তিত্বের প্রকাশ। আনন্দ ও বেদনার কাব্যই হলো জীবন। শিল্পীর তুলিতে ফুটে ওঠে রঙের আল্পনা। সঙ্গীতের মূর্ছনা ও ছন্দের জাদুতে শ্রোতারা মুগ্ধ।',
        difficulty: 'advanced',
        minWpm: 40,
        minAccuracy: 97
      },
      {
        id: 'l_adv_prac_6',
        title: 'Commerce & Economy',
        description: 'Business terms: র্থ, ঙ্ক, ল্ক.',
        content: 'অর্থনীতি দেশের চালিকাশক্তি। ব্যাংকিং খাতে স্বচ্ছতা ও জবাবদিহিতা নিশ্চিত করা প্রয়োজন। আমদানি ও রপ্তানি বাণিজ্যে ভারসাম্য বজায় রাখতে হবে। শুল্ক ও কর রাজস্ব আয়ের প্রধান উৎস। বিনিয়োগ বৃদ্ধির জন্য অবকাঠামোগত উন্নয়ন জরুরি। শেয়ার বাজারের উত্থান-পতন বিনিয়োগকারীদের প্রভাবিত করে। অর্থনীতি দেশের চালিকাশক্তি। ব্যাংকিং খাতে স্বচ্ছতা ও জবাবদিহিতা নিশ্চিত করা প্রয়োজন।',
        difficulty: 'advanced',
        minWpm: 42,
        minAccuracy: 97
      },
      {
        id: 'l_adv_prac_7',
        title: 'Education & Wisdom',
        description: 'Scholarly words: ণ্ডি, দ্ধ, ষ্ঠ.',
        content: 'পাণ্ডিত্য ও প্রজ্ঞার সমন্বয়ে একজন প্রকৃত বিদ্বান তৈরি হয়। শিক্ষাঙ্গনে সুষ্ঠু পরিবেশ বজায় রাখা জরুরি। শ্রেষ্ঠত্ব অর্জনের জন্য কঠোর অধ্যবসায় প্রয়োজন। গ্রন্থাগার হলো জ্ঞানের ভাণ্ডার। শিক্ষকদের শ্রদ্ধা ও সম্মান প্রদর্শন করা উচিত। মেধা ও মননের বিকাশেই শিক্ষার সার্থকতা। পাণ্ডিত্য ও প্রজ্ঞার সমন্বয়ে একজন প্রকৃত বিদ্বান তৈরি হয়। শিক্ষাঙ্গনে সুষ্ঠু পরিবেশ বজায় রাখা জরুরি।',
        difficulty: 'advanced',
        minWpm: 42,
        minAccuracy: 97
      },
      {
        id: 'l_adv_prac_8',
        title: 'Health & Medicine',
        description: 'Medical terms: স্যু, স্থ্য, ঞ্জ.',
        content: 'চিকিৎসা বিজ্ঞানে অভূতপূর্ব উন্নতি সাধিত হয়েছে। জটিল অস্ত্রোপচার এখন দেশেই সম্ভব। স্বাস্থ্য সচেতনতা রোগ প্রতিরোধের সর্বোত্তম উপায়। অপুষ্টিজনিত সমস্যা সমাধানে সুষম খাদ্য গ্রহণ প্রয়োজন। মানসিক স্বাস্থ্য শারীরিক সুস্থতার মতোই গুরুত্বপূর্ণ। নিয়মিত স্বাস্থ্য পরীক্ষা করা উচিত। চিকিৎসা বিজ্ঞানে অভূতপূর্ব উন্নতি সাধিত হয়েছে। জটিল অস্ত্রোপচার এখন দেশেই সম্ভব।',
        difficulty: 'advanced',
        minWpm: 42,
        minAccuracy: 97
      },
      {
        id: 'l_adv_prac_9',
        title: 'Justice & Law',
        description: 'Legal vocabulary: য়, ঙ্খ, ল্ফ.',
        content: 'ন্যায়বিচার প্রতিষ্ঠা করা রাষ্ট্রের প্রধান কর্তব্য। অপরাধীকে দৃষ্টান্তমূলক শাস্তি প্রদান করা উচিত। শৃঙ্খলা ও আইন মান্য করা সুনাগরিকের বৈশিষ্ট্য। মানবাধিকার লঙ্ঘন কোনোভাবেই কাম্য নয়। বিচার বিভাগের স্বাধীনতা গণতন্ত্রের রক্ষাকবচ। সত্য ও ন্যায়ের পথে অবিচল থাকা উচিত। ন্যায়বিচার প্রতিষ্ঠা করা রাষ্ট্রের প্রধান কর্তব্য। অপরাধীকে দৃষ্টান্তমূলক শাস্তি প্রদান করা উচিত।',
        difficulty: 'advanced',
        minWpm: 45,
        minAccuracy: 98
      },
      {
        id: 'l_adv_prac_10',
        title: 'Advanced Integration',
        description: 'Final dense mix of all types.',
        content: 'বৈচিত্র্যময় এই পৃথিবীতে টিকে থাকতে হলে যোগ্যতার প্রমাণ দিতে হবে। প্রতিদ্বন্দ্বিতা ও প্রতিযোগিতার এই যুগে অলসতার কোনো স্থান নেই। প্রযুক্তিগত দক্ষতা ও ভাষাগত জ্ঞান ক্যারিয়ার গঠনের জন্য অপরিহার্য। আত্মবিশ্বাস, ধৈর্য ও পরিশ্রম সাফল্যের স্বর্ণশিখরে পৌঁছে দেয়। স্বপ্ন দেখো, সাহস রাখো এবং জয়ের লক্ষ্যে এগিয়ে চলো। বৈচিত্র্যময় এই পৃথিবীতে টিকে থাকতে হলে যোগ্যতার প্রমাণ দিতে হবে।',
        difficulty: 'advanced',
        minWpm: 45,
        minAccuracy: 98
      }
    ]
  },
  
  {
    id: 'sec_advanced',
    title: 'Professional Mastery & Speed',
    description: 'Advanced real-world practice covering literature, science, law, and technical fields.',
    lessons: [
      {
        id: 'l_adv_lit_1',
        title: 'Classic Literature',
        description: 'Complex sentence structures from Bengali prose.',
        content: 'মেঘের কোলে রোদ হেসেছে, বাদল গেছে টুটি। আজ আমাদের ছুটি ও ভাই, আজ আমাদের ছুটি। বিশ্বকবির এই চরণে আছে প্রকৃতির এক অপরূপ বর্ণনা। সাহিত্যের প্রতিটি ছত্রে মিশে আছে জীবনের গভীর দর্শন। আনন্দ ও বেদনার সংমিশ্রণেই গড়ে ওঠে মানুষের অনুভূতি। বইয়ের পাতায় ডুব দিলে আমরা হারিয়ে যাই এক অজানা রাজ্যে। কল্পনার ডানা মেলে উড়ে চলি দূর বহু দূর।',
        difficulty: 'advanced',
        minWpm: 45,
        minAccuracy: 97
      },
      {
        id: 'l_adv_sci_1',
        title: 'Scientific Paradox',
        description: 'Technical text with heavy conjunct usage.',
        content: 'মহাবিশ্বের উৎপত্তি ও বিকাশ নিয়ে বিজ্ঞানীদের গবেষণার অন্ত নেই। কৃষ্ণগহ্বর বা ব্ল্যাকহোল এক মহাজাগতিক রহস্য। মাধ্যাকর্ষণ শক্তির প্রভাবে নক্ষত্রগুলো নির্দিষ্ট কক্ষপথে ঘোরে। আণবিক ও পারমাণবিক শক্তি মানবকल्याण এবং ধ্বংস—উভয় কাজেই ব্যবহৃত হতে পারে। ডিএনএ (DNA) এর গঠন আবিষ্কার জীববিজ্ঞানে এক বৈপ্লবিক পরিবর্তন এনেছে। সূক্ষ্ম যন্ত্রপাতি ব্যবহারে নির্ভুল ফলাফল পাওয়া সম্ভব।',
        difficulty: 'advanced',
        minWpm: 45,
        minAccuracy: 97
      },
      {
        id: 'l_adv_law_1',
        title: 'Constitution & Law',
        description: 'Formal language with varied punctuation.',
        content: 'গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান হলো রাষ্ট্রের সর্বোচ্চ আইন। আইনের দৃষ্টিতে সকল নাগরিক সমান এবং সমান আশ্রয় লাভের অধিকারী। মৌলিক অধিকার লঙ্ঘন হলে আদালতের দ্বারস্থ হওয়া যায়। বিচার বিভাগের স্বাধীনতা ও নিরপেক্ষতা নিশ্চিত করা অপরিহার্য। ন্যায়বিচার প্রতিষ্ঠায় আইনজীবী ও বিচারকদের ভূমিকা অত্যন্ত গুরুত্বপূর্ণ। অপরাধীকে শাস্তি প্রদান এবং নির্দোষকে মুক্তি দেওয়াই আইনের লক্ষ্য।',
        difficulty: 'advanced',
        minWpm: 48,
        minAccuracy: 98
      },
      {
        id: 'l_adv_tech_1',
        title: 'Tech & Symbols',
        description: 'Mixed script with code symbols for keyboard mastery.',
        content: 'আধুনিক যুগে কোডিং শেখা জরুরি। HTML-এ <tag> ব্যবহৃত হয়। CSS দিয়ে #id এবং .class ডিজাইন করা হয়। JavaScript-এ function() এবং var/const গুরুত্বপূর্ণ। ই-মেইল ঠিকানায় @ চিহ্ন থাকে (যেমন: user@example.com)। পাসওয়ার্ডে ! @ # % ^ & * ব্যবহার করলে নিরাপত্তা বাড়ে। ডেটাবেস কানেকশনের জন্য সঠিক পোর্ট (যেমন: ৮০৮০) ব্যবহার করতে হয়।',
        difficulty: 'advanced',
        minWpm: 48,
        minAccuracy: 98
      },
      {
        id: 'l_adv_col_1',
        title: 'Editorial Column',
        description: 'Standard journalistic Bangla.',
        content: 'আজকের দিনে তথ্যের অবাধ প্রবাহ নিশ্চিত করা অত্যন্ত জরুরি। সংবাদপত্রের স্বাধীনতা গণতন্ত্রের অন্যতম স্তম্ভ। সামাজিক যোগাযোগ মাধ্যম জনমত গঠনে বড় ভূমিকা রাখছে। তবে গুজব ছড়ানো ও অপপ্রচার রোধে আমাদের সতর্ক থাকতে হবে। দায়িত্বশীল সাংবাদিকতা সমাজের দর্পণ হিসেবে কাজ করে। সত্য ও ন্যায়ের পক্ষে কথা বলা প্রতিটি নাগরিকের নৈতিক দায়িত্ব।',
        difficulty: 'advanced',
        minWpm: 50,
        minAccuracy: 98
      }
    ]
  },

  // --- ULTIMATE MASTERY & MOTIVATION ---
  {
    id: 'sec_motivation_mastery',
    title: 'Grandmaster Gauntlet',
    description: 'The ultimate endurance test covering all keys, numbers, symbols, and complex conjuncts.',
    lessons: [
      {
        id: 'l_mot_gm_1',
        title: 'The Unstoppable Mindset',
        description: 'Long motivational text with rich vocabulary.',
        content: 'সফলতা কোনো গন্তব্য নয়, এটি একটি নিরবচ্ছিন্ন যাত্রা। প্রতিটি ব্যর্থতা আমাদের নতুন করে শিক্ষা দেয়। যারা হাল ছাড়ে না, তারাই ইতিহাসের পাতায় নিজেদের নাম স্বর্ণাক্ষরে লিখে রাখে। জীবনে চড়াই-উতরাই থাকবেই, কিন্তু মনের জোর হারালে চলবে না। আত্মবিশ্বাস ও কঠোর পরিশ্রমের সমন্বয়ে অসাধ্যকেও সাধন করা সম্ভব। তোমার স্বপ্নের পথে যত বাধাই আসুক, তাকে ডিঙিয়ে যাওয়ার সাহস অর্জন করো। মনে রেখো, বিজয়ীদের কখনো অজুহাত থাকে না।',
        difficulty: 'advanced',
        minWpm: 45,
        minAccuracy: 98
      },
      {
        id: 'l_mot_gm_2',
        title: 'Wisdom & Philosophy',
        description: 'Deep thoughts requiring concentration.',
        content: 'জ্ঞানার্জন কেবল বই পড়ার মধ্যে সীমাবদ্ধ নয়, এটি জীবনবোধের উন্মেষ ঘটায়। প্রজ্ঞা ও ধৈর্যের সাথে পরিস্থিতির মোকাবিলা করাই প্রকৃত শিক্ষার পরিচয়। মানুষের ব্যবহার ও বিনয় তার ব্যক্তিত্বের আয়না। অহংকার পতনের মূল কারণ, তাই সর্বদা বিনয়ী থাকো। সত্যের পথ কঠিন হতে পারে, কিন্তু তা কখনোই ভুল পথে চালিত করে না। নিজের বিবেককে জাগ্রত রাখো এবং ন্যায়ের পক্ষে অবিচল থাকো।',
        difficulty: 'advanced',
        minWpm: 45,
        minAccuracy: 98
      },
      {
        id: 'l_mot_gm_3',
        title: 'The Patriot\'s Call',
        description: 'Complex sentence structures about duty.',
        content: 'মাতৃভূমির প্রতি ভালোবাসা প্রতিটি নাগরিকের হৃদয়ে থাকা উচিত। স্বাধীনতা অর্জনের চেয়ে স্বাধীনতা রক্ষা করা কঠিন। আমাদের পূর্বপুরুষদের আত্মত্যাগের বিনিময়ে পাওয়া এই দেশ। দুর্নীতি ও অনিয়মের বিরুদ্ধে সোচ্চার হওয়া আমাদের দায়িত্ব। দেশের সম্পদ রক্ষা এবং উন্নয়নে অংশগ্রহণ করা দেশপ্রেমের অংশ। এসো, ভেদাভেদ ভুলে কাঁধে কাঁধ মিলিয়ে একটি সমৃদ্ধ ও উন্নত বাংলাদেশ গড়ে তুলি।',
        difficulty: 'advanced',
        minWpm: 48,
        minAccuracy: 98
      },
      {
        id: 'l_mot_gm_4',
        title: 'Innovation & Change',
        description: 'Text focusing on future and adaptation.',
        content: 'পরিবর্তনই পৃথিবীর একমাত্র ধ্রুব সত্য। সময়ের স্রোতে যারা গা ভাসায়, তারা হারিয়ে যায়; কিন্তু যারা স্রোতের বিপরীতে সাঁতার কাটে, তারাই টিকে থাকে। নতুন নতুন উদ্ভাবন পৃথিবীকে বদলে দিচ্ছে। সৃজনশীল চিন্তা ও প্রযুক্তির ব্যবহার আমাদের জীবনকে সহজ করছে। গতানুগতিকতার বাইরে গিয়ে নতুন কিছু করার সাহস দেখাও। তোমাকেই হতে হবে আগামীর পথপ্রদর্শক।',
        difficulty: 'advanced',
        minWpm: 48,
        minAccuracy: 98
      },
      {
        id: 'l_mot_gm_5',
        title: 'Integrity & Character',
        description: 'Endurance text on moral values.',
        content: 'চরিত্র মানবজীবনের অমূল্য সম্পদ। অর্থবিত্ত বা ক্ষমতা দিয়ে সম্মান কেনা যায় না, তা অর্জন করতে হয় সততা দিয়ে। সাময়িক লাভের জন্য নিজের নীতি বিসর্জন দেওয়া বোকামি। সত্যবাদী মানুষ সবার কাছে শ্রদ্ধার পাত্র। বিপদে ধৈর্য ধারণ এবং সুসময়ে কৃতজ্ঞতা প্রকাশ করা মহৎ গুণের লক্ষণ। তোমার কর্মই তোমাকে বাঁচিয়ে রাখবে মানুষের মনে।',
        difficulty: 'advanced',
        minWpm: 50,
        minAccuracy: 99
      },
      {
        id: 'l_mot_gm_6',
        title: 'Historical Timeline',
        description: 'Practice heavy usage of numbers and dates.',
        content: '১৭৫৭ সালে পলাশীর যুদ্ধ হয়। ১৮৫৭ সালে সিপাহী বিদ্রোহ সংঘটিত হয়। ১৯০৫ সালে বঙ্গভঙ্গ হয়। ১৯৫২ সালের ২১শে ফেব্রুয়ারি ভাষা আন্দোলন হয়। ১৯৭১ সালের ২৬শে মার্চ স্বাধীনতা দিবস এবং ১৬ই ডিসেম্বর বিজয় দিবস। ১৯৭৫ সালের ১৫ই আগস্ট জাতির জনককে হত্যা করা হয়। ১৯৯০ সালে স্বৈরাচার বিরোধী আন্দোলন হয়। ২০৪১ সালের মধ্যে স্মার্ট বাংলাদেশ গড়ার লক্ষ্যমাত্রা নির্ধারণ করা হয়েছে।',
        difficulty: 'advanced',
        minWpm: 50,
        minAccuracy: 98
      },
      {
        id: 'l_mot_gm_7',
        title: 'Financial Precision',
        description: 'Math, currency, and percentages.',
        content: 'বাজেট ২০২৪-২৫: শিক্ষা খাতে বরাদ্দ ১৫% বৃদ্ধি। ১ ডলার = ১১০৳ (আনুমানিক)। মোট আয় ৫,০০,০০০ কোটি টাকা। ভ্যাট ১৫% + ট্যাক্স ৫% = মোট ২০% কর্তন। শেয়ার বাজারে সূচক ৫০০০ পয়েন্ট অতিক্রম করেছে। ১ হালি ডিম ৫০ টাকা হলে, ১ ডজন ডিমের দাম ১৫০ টাকা। (৫০০ + ২০০) - ১০০ = ৬০০। গাণিতিক হিসাব: ১০^২ = ১০০।',
        difficulty: 'advanced',
        minWpm: 50,
        minAccuracy: 98
      },
      {
        id: 'l_mot_gm_8',
        title: 'Syntax & Logic',
        description: 'Programming syntax mixed with Bangla.',
        content: 'প্রোগ্রামিং এ লজিক গুরুত্বপূর্ণ। if (সত্য) { কাজ করো } else { থামো }। অ্যারে বা তালিকা: [১, ২, ৩]। অবজেক্ট: {নাম: "করিম", বয়স: ২৫}। ফাংশন কল: run();। মন্তব্য: // এটি একটি কমেন্ট। লুপ: for(i=0; i<10; i++)। >গ্রেটার দেন এবং <লেস দেন চিহ্ন। ইমেইল: admin@system.org। হ্যাশট্যাগ: #CodeLife।',
        difficulty: 'advanced',
        minWpm: 45,
        minAccuracy: 98
      },
      {
        id: 'l_mot_gm_9',
        title: 'The Chaos Theory',
        description: 'Random mix of symbols, numbers, and hard words.',
        content: 'প্রশ্ন: (৩+৩) = ৬? উত্তর: "হ্যাঁ"। ইমেইল: user_name@domain.com! ১০০% গ্যারান্টি*। ১লা বৈশাখ ১৪৩১। তাপমাত্রা: ৩৫° সে.। #ট্রেন্ডিং টপিক। [বিশেষ দ্রষ্টব্য: এটি গুরুত্বপূর্ণ]। ক-বিভাগ ও খ-বিভাগ। ১/২ অংশ জমি। ৫*৫=২৫। টাকা (৳) ও ডলার ($)। ওল, ঔষধ, এবং ঋতু। হ্যালো... শুনছেন? দাড়ি, কমা; সেমিকোলন:',
        difficulty: 'advanced',
        minWpm: 45,
        minAccuracy: 96
      },
      {
        id: 'l_mot_gm_10',
        title: 'Grandmaster Final Exam',
        description: 'The ultimate test covering every aspect of the keyboard.',
        content: '১৯৫২ থেকে ২০২৪: একটি দীর্ঘ যাত্রা। শিক্ষা (Education) ও প্রযুক্তি (Technology) হাত ধরাধরি করে চলছে। আমাদের লক্ষ্য: "স্মার্ট বাংলাদেশ"। জিডিপি প্রবৃদ্ধি ৬.৫% ধরে রাখা চ্যালেঞ্জ। ১টি ভালো বই = ১০০টি বন্ধু। ই-মেইল: info@bangla.gov.bd। গাণিতিক সত্য: ২+২=৪। জীবন = (সুখ + দুঃখ) * ধৈর্য। আমাদের বিজয় সুনিশ্চিত! থামবে না কোণো বাধায়।',
        difficulty: 'advanced',
        minWpm: 55,
        minAccuracy: 99
      }
    ]
  }
];

// ... (PLACEMENT_TEXT and BADGES remain unchanged) ...
export const PLACEMENT_TEXT = "আমাদের দেশের নাম বাংলাদেশ। এদেশের প্রকৃতি খুব সুন্দর। এখানে অনেক নদী আছে। পদ্মা, মেঘনা, যমুনা আমাদের বড় নদী। আমরা বাংলায় কথা বলি। বাংলা আমাদের মাতৃভাষা। আমাদের জাতীয় ফুল শাপলা। জাতীয় ফল কাঁঠাল। ইলিশ আমাদের জাতীয় মাছ। বাঘ আমাদের জাতীয় পশু। দোয়েল আমাদের জাতীয় পাখি। আমরা সবাই মিলে মিশে থাকি। এদেশের মানুষ খুব সহজ সরল। কৃষকরা মাঠে কাজ করে। জেলেরা মাছ ধরে। তাঁতিরা কাপড় বোনে। কামার ও কুমাররা তাদের কাজ করে। আমরা সবাই পরিশ্রমী। আমরা আমাদের দেশকে খুব ভালোবাসি।";

export const BADGES: Badge[] = [
  {
    id: 'speedster_1',
    title: 'Speed Demon',
    description: 'Reach 30 WPM in any lesson',
    icon: Zap,
    color: 'text-amber-500',
    condition: (p) => p.bestWpm >= 30
  },
  {
    id: 'speedster_2',
    title: 'Lightning Fast',
    description: 'Reach 50 WPM in any lesson',
    icon: Zap,
    color: 'text-yellow-600',
    condition: (p) => p.bestWpm >= 50
  },
  {
    id: 'accuracy_1',
    title: 'Sharpshooter',
    description: 'Complete a lesson with 100% accuracy',
    icon: Target,
    color: 'text-red-500',
    condition: (p) => Object.values(p.completedLessons).some(l => l.accuracy === 100)
  },
  {
    id: 'accuracy_2',
    title: 'Perfectionist',
    description: 'Maintain 98%+ accuracy in 5 lessons',
    icon: Target,
    color: 'text-rose-600',
    condition: (p) => Object.values(p.completedLessons).filter(l => l.accuracy >= 98).length >= 5
  },
  {
    id: 'dedication_1',
    title: 'Committed',
    description: 'Practice for 1 hour total',
    icon: Clock,
    color: 'text-blue-500',
    condition: (p) => p.totalPlayTime >= 3600
  },
  {
    id: 'dedication_2',
    title: 'Dedicated',
    description: 'Practice for 5 hours total',
    icon: Clock,
    color: 'text-indigo-600',
    condition: (p) => p.totalPlayTime >= 18000
  },
  {
    id: 'streak_1',
    title: 'On Fire',
    description: '3 Day Streak',
    icon: Flame,
    color: 'text-orange-500',
    condition: (p) => p.currentStreak >= 3
  },
  {
    id: 'streak_2',
    title: 'Unstoppable',
    description: '7 Day Streak',
    icon: Flame,
    color: 'text-orange-600',
    condition: (p) => p.currentStreak >= 7
  },
  {
    id: 'completion_1',
    title: 'Scholar',
    description: 'Complete 10 Lessons',
    icon: Medal,
    color: 'text-emerald-500',
    condition: (p) => p.lessonsCompleted >= 10
  },
  {
    id: 'completion_2',
    title: 'Master',
    description: 'Complete 50 Lessons',
    icon: Trophy,
    color: 'text-purple-500',
    condition: (p) => p.lessonsCompleted >= 50
  },
  {
    id: 'completion_3',
    title: 'Legend',
    description: 'Complete all lessons',
    icon: Crown,
    color: 'text-yellow-500',
    condition: (p) => {
        let total = 0;
        CURRICULUM.forEach(s => total += s.lessons.length);
        return p.lessonsCompleted >= total;
    }
  }
];
