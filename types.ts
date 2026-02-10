
export interface AnalysisResult {
  detectedLanguage: string;
  detectedLanguageCode: string;
  ocrText: string;
  imageDescription: string;
  translatedText: string;
  translatedDescription: string;
  languageDetectionAccuracy: number;
  confidenceScores: {
    engineAlpha: number; // Multimodal Vision OCR
    engineBeta: number;  // Contextual Semantic Analysis
  };
  languageDistribution: Array<{
    name: string;
    value: number;
  }>;
  processingLogs: string[]; // New field for backend algorithm logs
}

export interface AppState {
  image: string | null;
  analyzing: boolean;
  result: AnalysisResult | null;
  targetLanguage: string;
  error: string | null;
}

export const SUPPORTED_LANGUAGES = [
  { name: 'English', code: 'en' },
  { name: 'Spanish', code: 'es' },
  { name: 'French', code: 'fr' },
  { name: 'German', code: 'de' },
  { name: 'Chinese', code: 'zh' },
  { name: 'Japanese', code: 'ja' },
  { name: 'Korean', code: 'ko' },
  { name: 'Hindi', code: 'hi' },
  { name: 'Arabic', code: 'ar' },
  { name: 'Portuguese', code: 'pt' },
  { name: 'Russian', code: 'ru' },
  { name: 'Italian', code: 'it' },
  { name: 'Turkish', code: 'tr' },
  { name: 'Vietnamese', code: 'vi' },
  { name: 'Thai', code: 'th' },
  { name: 'Dutch', code: 'nl' },
  { name: 'Greek', code: 'el' },
  { name: 'Bengali', code: 'bn' },
  { name: 'Punjabi', code: 'pa' },
  { name: 'Marathi', code: 'mr' },
  { name: 'Telugu', code: 'te' },
  { name: 'Tamil', code: 'ta' }
];
