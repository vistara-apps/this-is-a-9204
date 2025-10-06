import { Transcript, TimestampedSegment } from '../types';

class TranscriptService {
  // Mock video metadata extraction
  async extractVideoMetadata(url: string): Promise<{
    title: string;
    duration: number;
    platform: 'youtube' | 'tiktok' | 'instagram';
    thumbnail?: string;
  }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const platform = this.detectPlatform(url);
    
    // Mock data based on platform
    const mockData = {
      youtube: {
        title: "How to Build Amazing React Applications",
        duration: 1800, // 30 minutes
        thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop"
      },
      tiktok: {
        title: "Quick JavaScript Tips",
        duration: 60, // 1 minute
        thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=225&fit=crop"
      },
      instagram: {
        title: "Design System Best Practices",
        duration: 300, // 5 minutes
        thumbnail: "https://images.unsplash.com/photo-1559028006-448665bd7c7f?w=400&h=225&fit=crop"
      }
    };

    return {
      ...mockData[platform],
      platform
    };
  }

  // Mock transcript generation
  async generateTranscript(url: string, onProgress?: (progress: number) => void): Promise<{
    rawTranscript: TimestampedSegment[];
    processedContent: string;
    language: string;
  }> {
    // Simulate processing with progress updates
    if (onProgress) {
      const progressSteps = [0, 25, 50, 75, 90, 100];
      for (const step of progressSteps) {
        onProgress(step);
        await new Promise(resolve => setTimeout(resolve, 800));
      }
    }

    // Mock transcript data
    const mockSegments: TimestampedSegment[] = [
      {
        start: 0,
        end: 5.2,
        text: "Welcome to today's tutorial on building React applications."
      },
      {
        start: 5.2,
        end: 12.8,
        text: "In this video, we'll cover the fundamental concepts you need to know to get started with React development."
      },
      {
        start: 12.8,
        end: 18.4,
        text: "First, let's talk about components. Components are the building blocks of any React application."
      },
      {
        start: 18.4,
        end: 25.6,
        text: "They allow you to split the UI into independent, reusable pieces that can be composed together."
      },
      {
        start: 25.6,
        end: 32.1,
        text: "There are two main types of components: functional components and class components."
      },
      {
        start: 32.1,
        end: 39.8,
        text: "In modern React development, we primarily use functional components with hooks for state management."
      },
      {
        start: 39.8,
        end: 46.2,
        text: "Hooks like useState and useEffect allow us to add state and lifecycle methods to functional components."
      },
      {
        start: 46.2,
        end: 53.7,
        text: "Let's create a simple counter component to demonstrate these concepts in action."
      },
      {
        start: 53.7,
        end: 60.4,
        text: "We'll start by importing React and the useState hook from the React library."
      },
      {
        start: 60.4,
        end: 67.9,
        text: "Then we'll define our component function and initialize state using the useState hook."
      }
    ];

    const processedContent = mockSegments.map(s => s.text).join(' ');

    return {
      rawTranscript: mockSegments,
      processedContent,
      language: 'en'
    };
  }

  private detectPlatform(url: string): 'youtube' | 'tiktok' | 'instagram' {
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      return 'youtube';
    } else if (url.includes('tiktok.com')) {
      return 'tiktok';
    } else if (url.includes('instagram.com')) {
      return 'instagram';
    }
    return 'youtube'; // default
  }

  validateVideoUrl(url: string): boolean {
    const patterns = [
      /^https?:\/\/(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)/,
      /^https?:\/\/(www\.)?tiktok\.com\/@[\w.-]+\/video\/\d+/,
      /^https?:\/\/(www\.)?instagram\.com\/(p|reel)\/[\w-]+/
    ];

    return patterns.some(pattern => pattern.test(url));
  }
}

export const transcriptService = new TranscriptService();