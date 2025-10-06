import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Search, FileText, GraduationCap, Quote, ArrowRight } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { useTranscripts } from '../context/TranscriptContext';
import VideoInputCard from '../components/VideoInputCard';
import ProcessingModal from '../components/ProcessingModal';
import LoginModal from '../components/LoginModal';
import CreditBadge from '../components/CreditBadge';
import { transcriptService } from '../services/transcriptService';
import { Transcript } from '../types';

export default function HomePage() {
  const { user, spendCredits } = useUser();
  const { addTranscript, transcripts } = useTranscripts();
  const navigate = useNavigate();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleVideoSubmit = async (url: string) => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    if (!spendCredits(1)) {
      navigate('/pricing');
      return;
    }

    setIsProcessing(true);
    setProgress(0);
    setCurrentStep('Extracting video metadata...');

    try {
      // Step 1: Extract metadata
      const metadata = await transcriptService.extractVideoMetadata(url);
      setProgress(25);
      setCurrentStep('Processing audio...');

      // Step 2: Generate transcript
      const transcriptData = await transcriptService.generateTranscript(url, (progressValue) => {
        setProgress(25 + (progressValue * 0.7)); // 25% to 95%
        if (progressValue === 100) {
          setCurrentStep('Finalizing transcript...');
        }
      });

      setProgress(100);
      setCurrentStep('Complete!');

      // Create transcript object
      const newTranscript: Transcript = {
        id: `transcript_${Date.now()}`,
        userId: user.id,
        videoUrl: url,
        platform: metadata.platform,
        videoTitle: metadata.title,
        videoDuration: metadata.duration,
        language: transcriptData.language,
        rawTranscript: transcriptData.rawTranscript,
        processedContent: transcriptData.processedContent,
        status: 'completed',
        createdAt: new Date(),
        costCredits: 1,
        thumbnail: metadata.thumbnail
      };

      addTranscript(newTranscript);

      // Small delay to show completion
      setTimeout(() => {
        setIsProcessing(false);
        navigate(`/transcript/${newTranscript.id}`);
      }, 1000);

    } catch (error) {
      console.error('Transcription failed:', error);
      setIsProcessing(false);
      // In a real app, show error message
    }
  };

  const features = [
    {
      icon: Sparkles,
      title: 'Universal Video Transcription',
      description: 'Paste any YouTube, TikTok, or Instagram link and get timestamped, searchable transcripts in under 60 seconds.',
      color: 'from-primary to-accent'
    },
    {
      icon: Search,
      title: 'Smart Search Archive',
      description: 'Find any quote, fact, or moment across your entire video collection with full-text search and jump-to-timestamp links.',
      color: 'from-accent to-primary'
    },
    {
      icon: FileText,
      title: 'One-Click Content Repurposing',
      description: 'Transform transcripts into Twitter threads, LinkedIn posts, or blog outlines with AI-powered templates.',
      color: 'from-primary to-accent'
    },
    {
      icon: GraduationCap,
      title: 'Lecture Note Generator',
      description: 'Auto-generate structured notes from educational videos with key concepts, definitions, and timestamps.',
      color: 'from-accent to-primary'
    },
    {
      icon: Quote,
      title: 'Research Citation Extractor',
      description: 'Extract quotable moments with speaker attribution and format citations in APA, MLA, or Chicago styles.',
      color: 'from-primary to-accent'
    }
  ];

  const recentTranscripts = transcripts
    .filter(t => t.userId === user?.id && t.status === 'completed')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text mb-6 tracking-tight">
              Turn any video into{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                searchable knowledge
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-textMuted max-w-3xl mx-auto mb-8 leading-relaxed">
              Instant transcripts, smart notes, and shareable content from YouTube, TikTok, and Instagram videos. 
              Extract maximum value from any video in seconds.
            </p>

            {user && user.creditsRemaining <= 2 && (
              <div className="max-w-md mx-auto mb-8">
                <CreditBadge credits={user.creditsRemaining} variant="low" />
              </div>
            )}
          </div>

          <VideoInputCard onSubmit={handleVideoSubmit} isProcessing={isProcessing} />

          {/* Free Credits Badge */}
          {!user && (
            <div className="text-center mt-8">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-accent/10 text-accent border border-accent/20 rounded-full text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                <span>10 Free Transcripts • No Credit Card Required</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Recent Transcripts */}
      {user && recentTranscripts.length > 0 && (
        <section className="py-12 border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-semibold text-text">Recent Transcripts</h2>
              <button
                onClick={() => navigate('/archive')}
                className="flex items-center space-x-2 text-primary hover:text-primaryHover transition-colors text-sm font-medium"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentTranscripts.map((transcript) => (
                <div
                  key={transcript.id}
                  onClick={() => navigate(`/transcript/${transcript.id}`)}
                  className="group cursor-pointer bg-surface rounded-lg border border-border hover:border-primary/30 transition-all duration-300 overflow-hidden hover:shadow-card"
                >
                  {transcript.thumbnail && (
                    <div className="aspect-video bg-surfaceHover">
                      <img
                        src={transcript.thumbnail}
                        alt={transcript.videoTitle}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-medium text-text mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {transcript.videoTitle}
                    </h3>
                    <div className="flex items-center justify-between text-xs text-textMuted">
                      <span className="capitalize">{transcript.platform}</span>
                      <span>{Math.floor(transcript.videoDuration / 60)}m {transcript.videoDuration % 60}s</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-16 lg:py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">
              Everything you need to unlock video knowledge
            </h2>
            <p className="text-lg text-textMuted max-w-2xl mx-auto">
              From transcription to content creation, ReelScript handles it all with enterprise-grade accuracy and speed.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group flex items-start space-x-4 p-6 rounded-xl bg-surface border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-card"
                >
                  <div className={`flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center group-hover:scale-105 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text mb-2 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-textMuted leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modals */}
      <ProcessingModal
        isOpen={isProcessing}
        progress={progress}
        currentStep={currentStep}
      />

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />
    </div>
  );
}