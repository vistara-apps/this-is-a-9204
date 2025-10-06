import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Transcript, RepurposedContent, SearchResult } from '../types';
import { transcriptService } from '../services/transcriptService';

interface TranscriptContextType {
  transcripts: Transcript[];
  repurposedContent: RepurposedContent[];
  addTranscript: (transcript: Transcript) => void;
  updateTranscript: (id: string, updates: Partial<Transcript>) => void;
  getTranscript: (id: string) => Transcript | undefined;
  addRepurposedContent: (content: RepurposedContent) => void;
  searchTranscripts: (query: string) => SearchResult[];
  deleteTranscript: (id: string) => void;
}

const TranscriptContext = createContext<TranscriptContextType | undefined>(undefined);

export function useTranscripts() {
  const context = useContext(TranscriptContext);
  if (context === undefined) {
    throw new Error('useTranscripts must be used within a TranscriptProvider');
  }
  return context;
}

interface TranscriptProviderProps {
  children: ReactNode;
}

export function TranscriptProvider({ children }: TranscriptProviderProps) {
  const [transcripts, setTranscripts] = useState<Transcript[]>([]);
  const [repurposedContent, setRepurposedContent] = useState<RepurposedContent[]>([]);

  useEffect(() => {
    // Load transcripts from localStorage
    const savedTranscripts = localStorage.getItem('reelscript_transcripts');
    if (savedTranscripts) {
      setTranscripts(JSON.parse(savedTranscripts));
    }

    const savedContent = localStorage.getItem('reelscript_repurposed');
    if (savedContent) {
      setRepurposedContent(JSON.parse(savedContent));
    }
  }, []);

  const addTranscript = (transcript: Transcript) => {
    const updatedTranscripts = [...transcripts, transcript];
    setTranscripts(updatedTranscripts);
    localStorage.setItem('reelscript_transcripts', JSON.stringify(updatedTranscripts));
  };

  const updateTranscript = (id: string, updates: Partial<Transcript>) => {
    const updatedTranscripts = transcripts.map(t => 
      t.id === id ? { ...t, ...updates } : t
    );
    setTranscripts(updatedTranscripts);
    localStorage.setItem('reelscript_transcripts', JSON.stringify(updatedTranscripts));
  };

  const getTranscript = (id: string): Transcript | undefined => {
    return transcripts.find(t => t.id === id);
  };

  const addRepurposedContent = (content: RepurposedContent) => {
    const updatedContent = [...repurposedContent, content];
    setRepurposedContent(updatedContent);
    localStorage.setItem('reelscript_repurposed', JSON.stringify(updatedContent));
  };

  const searchTranscripts = (query: string): SearchResult[] => {
    if (!query.trim()) return [];

    const results: SearchResult[] = [];
    const searchTerms = query.toLowerCase().split(' ');

    transcripts
      .filter(t => t.status === 'completed')
      .forEach(transcript => {
        const content = transcript.processedContent.toLowerCase();
        const title = transcript.videoTitle.toLowerCase();
        
        // Search in processed content and title
        const contentMatches = searchTerms.every(term => 
          content.includes(term) || title.includes(term)
        );

        if (contentMatches) {
          // Find the best matching segment
          const segments = transcript.rawTranscript;
          let bestMatch = { text: '', timestamp: 0, score: 0 };

          segments.forEach(segment => {
            const segmentText = segment.text.toLowerCase();
            const matchCount = searchTerms.filter(term => segmentText.includes(term)).length;
            
            if (matchCount > bestMatch.score) {
              bestMatch = {
                text: segment.text,
                timestamp: segment.start,
                score: matchCount
              };
            }
          });

          results.push({
            transcript,
            matchedText: bestMatch.text || transcript.processedContent.substring(0, 200),
            timestamp: bestMatch.timestamp,
            relevanceScore: bestMatch.score / searchTerms.length
          });
        }
      });

    return results.sort((a, b) => b.relevanceScore - a.relevanceScore);
  };

  const deleteTranscript = (id: string) => {
    const updatedTranscripts = transcripts.filter(t => t.id !== id);
    setTranscripts(updatedTranscripts);
    localStorage.setItem('reelscript_transcripts', JSON.stringify(updatedTranscripts));

    // Also remove associated repurposed content
    const updatedContent = repurposedContent.filter(c => c.transcriptId !== id);
    setRepurposedContent(updatedContent);
    localStorage.setItem('reelscript_repurposed', JSON.stringify(updatedContent));
  };

  return (
    <TranscriptContext.Provider value={{
      transcripts,
      repurposedContent,
      addTranscript,
      updateTranscript,
      getTranscript,
      addRepurposedContent,
      searchTranscripts,
      deleteTranscript
    }}>
      {children}
    </TranscriptContext.Provider>
  );
}