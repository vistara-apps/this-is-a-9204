export interface User {
  id: string;
  email: string;
  displayName: string;
  creditsRemaining: number;
  createdAt: Date;
  subscriptionTier: 'free' | 'bundle20' | 'bundle100';
}

export interface Transcript {
  id: string;
  userId: string;
  videoUrl: string;
  platform: 'youtube' | 'tiktok' | 'instagram';
  videoTitle: string;
  videoDuration: number;
  language: string;
  rawTranscript: TimestampedSegment[];
  processedContent: string;
  status: 'processing' | 'completed' | 'failed';
  createdAt: Date;
  costCredits: number;
  thumbnail?: string;
}

export interface TimestampedSegment {
  start: number;
  end: number;
  text: string;
  speaker?: string;
}

export interface RepurposedContent {
  id: string;
  transcriptId: string;
  contentType: 'twitter_thread' | 'linkedin_post' | 'blog_outline' | 'lecture_notes' | 'citations';
  generatedContent: string;
  createdAt: Date;
}

export interface PaymentTransaction {
  id: string;
  userId: string;
  amount: number;
  creditsAdded: number;
  paymentMethod: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: Date;
}

export interface SearchResult {
  transcript: Transcript;
  matchedText: string;
  timestamp: number;
  relevanceScore: number;
}