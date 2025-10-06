import React, { useState } from 'react';
import { Twitter, Linkedin, FileText, GraduationCap, Quote, Copy, Download, Sparkles, Loader2 } from 'lucide-react';
import { Transcript, RepurposedContent } from '../types';
import { useTranscripts } from '../context/TranscriptContext';
import { contentService } from '../services/contentService';

interface RepurposePanelProps {
  transcript: Transcript;
}

type ContentType = 'twitter_thread' | 'linkedin_post' | 'blog_outline' | 'lecture_notes' | 'citations';

export default function RepurposePanel({ transcript }: RepurposePanelProps) {
  const { addRepurposedContent } = useTranscripts();
  const [activeTab, setActiveTab] = useState<ContentType>('twitter_thread');
  const [generatedContent, setGeneratedContent] = useState<Record<ContentType, string>>({
    twitter_thread: '',
    linkedin_post: '',
    blog_outline: '',
    lecture_notes: '',
    citations: ''
  });
  const [loadingStates, setLoadingStates] = useState<Record<ContentType, boolean>>({
    twitter_thread: false,
    linkedin_post: false,
    blog_outline: false,
    lecture_notes: false,
    citations: false
  });

  const contentTypes = [
    {
      id: 'twitter_thread' as ContentType,
      name: 'Twitter Thread',
      icon: Twitter,
      description: 'Hook + 8 tweets optimized for engagement',
      color: 'text-blue-400'
    },
    {
      id: 'linkedin_post' as ContentType,
      name: 'LinkedIn Post',
      icon: Linkedin,
      description: 'Professional framing with emoji bullets',
      color: 'text-blue-600'
    },
    {
      id: 'blog_outline' as ContentType,
      name: 'Blog Outline',
      icon: FileText,
      description: 'H2/H3 structure with paragraph starters',
      color: 'text-green-500'
    },
    {
      id: 'lecture_notes' as ContentType,
      name: 'Lecture Notes',
      icon: GraduationCap,
      description: 'Key concepts, definitions, timestamps',
      color: 'text-purple-500'
    },
    {
      id: 'citations' as ContentType,
      name: 'Citations',
      icon: Quote,
      description: 'APA/MLA/Chicago formatted quotes',
      color: 'text-orange-500'
    }
  ];

  const generateContent = async (type: ContentType) => {
    if (generatedContent[type]) return; // Already generated

    setLoadingStates(prev => ({ ...prev, [type]: true }));

    try {
      let content = '';
      const transcriptText = transcript.processedContent;

      switch (type) {
        case 'twitter_thread':
          content = await contentService.generateTwitterThread(transcriptText);
          break;
        case 'linkedin_post':
          content = await contentService.generateLinkedInPost(transcriptText);
          break;
        case 'blog_outline':
          content = await contentService.generateBlogOutline(transcriptText);
          break;
        case 'lecture_notes':
          content = await contentService.generateLectureNotes(transcriptText);
          break;
        case 'citations':
          content = await contentService.generateCitations(transcriptText);
          break;
      }

      setGeneratedContent(prev => ({ ...prev, [type]: content }));

      // Save to context
      const repurposedContent: RepurposedContent = {
        id: `repurposed_${Date.now()}_${type}`,
        transcriptId: transcript.id,
        contentType: type,
        generatedContent: content,
        createdAt: new Date()
      };
      addRepurposedContent(repurposedContent);

    } catch (error) {
      console.error('Content generation failed:', error);
    } finally {
      setLoadingStates(prev => ({ ...prev, [type]: false }));
    }
  };

  const generateAllContent = async () => {
    const promises = contentTypes.map(type => generateContent(type.id));
    await Promise.all(promises);
  };

  const copyContent = (content: string) => {
    navigator.clipboard.writeText(content);
    // In a real app, show toast notification
  };

  const downloadContent = (content: string, type: ContentType) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${transcript.videoTitle.replace(/[^a-zA-Z0-9]/g, '_')}_${type}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const activeContent = generatedContent[activeTab];
  const isLoading = loadingStates[activeTab];
  const activeType = contentTypes.find(t => t.id === activeTab)!;

  return (
    <div className="bg-surface rounded-lg border border-border overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-text mb-1">Repurpose Content</h3>
            <p className="text-textMuted text-sm">
              Transform your transcript into social media posts, notes, and citations
            </p>
          </div>
          <button
            onClick={generateAllContent}
            className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primaryHover transition-colors font-medium"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate All</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border overflow-x-auto">
        <div className="flex min-w-max">
          {contentTypes.map((type) => {
            const Icon = type.icon;
            const isActive = activeTab === type.id;
            const isGenerated = !!generatedContent[type.id];
            const isGenerating = loadingStates[type.id];
            
            return (
              <button
                key={type.id}
                onClick={() => setActiveTab(type.id)}
                className={`flex items-center space-x-2 px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
                  isActive
                    ? 'border-primary text-primary bg-primary/5'
                    : 'border-transparent text-textMuted hover:text-text hover:bg-surfaceHover'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? type.color : ''}`} />
                <span className="font-medium">{type.name}</span>
                {isGenerated && !isGenerating && (
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                )}
                {isGenerating && (
                  <Loader2 className="w-3 h-3 animate-spin" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {!activeContent && !isLoading ? (
          <div className="text-center py-12">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${
              activeType.color.includes('blue') ? 'bg-blue-500/10' :
              activeType.color.includes('green') ? 'bg-green-500/10' :
              activeType.color.includes('purple') ? 'bg-purple-500/10' :
              activeType.color.includes('orange') ? 'bg-orange-500/10' :
              'bg-primary/10'
            }`}>
              <activeType.icon className={`w-6 h-6 ${activeType.color}`} />
            </div>
            <h4 className="text-lg font-medium text-text mb-2">{activeType.name}</h4>
            <p className="text-textMuted mb-6">{activeType.description}</p>
            <button
              onClick={() => generateContent(activeTab)}
              className="flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primaryHover transition-colors font-medium mx-auto"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate {activeType.name}</span>
            </button>
          </div>
        ) : isLoading ? (
          <div className="text-center py-12">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Loader2 className="w-6 h-6 text-primary animate-spin" />
            </div>
            <h4 className="text-lg font-medium text-text mb-2">Generating {activeType.name}</h4>
            <p className="text-textMuted">AI is crafting your content...</p>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium text-text">{activeType.name}</h4>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => copyContent(activeContent)}
                  className="flex items-center space-x-1 px-3 py-1 text-textMuted hover:text-text transition-colors text-sm"
                >
                  <Copy className="w-3 h-3" />
                  <span>Copy</span>
                </button>
                <button
                  onClick={() => downloadContent(activeContent, activeTab)}
                  className="flex items-center space-x-1 px-3 py-1 text-textMuted hover:text-text transition-colors text-sm"
                >
                  <Download className="w-3 h-3" />
                  <span>Download</span>
                </button>
                <button
                  onClick={() => {
                    setGeneratedContent(prev => ({ ...prev, [activeTab]: '' }));
                    generateContent(activeTab);
                  }}
                  className="px-3 py-1 bg-surfaceHover text-textMuted hover:text-text rounded transition-colors text-sm"
                >
                  Regenerate
                </button>
              </div>
            </div>
            
            <div className="bg-bg border border-border rounded-lg p-4 max-h-96 overflow-y-auto">
              <pre className="whitespace-pre-wrap text-sm text-text leading-relaxed font-mono">
                {activeContent}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}