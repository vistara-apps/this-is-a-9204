import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, Clock, Copy, Download, Share2, ExternalLink, ArrowLeft, Search } from 'lucide-react';
import { useTranscripts } from '../context/TranscriptContext';
import { useUser } from '../context/UserContext';
import RepurposePanel from '../components/RepurposePanel';

export default function TranscriptPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getTranscript } = useTranscripts();
  const { user } = useUser();
  
  const [selectedTimestamp, setSelectedTimestamp] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedSegments, setHighlightedSegments] = useState<number[]>([]);

  const transcript = id ? getTranscript(id) : null;

  useEffect(() => {
    if (!transcript || transcript.userId !== user?.id) {
      navigate('/archive');
    }
  }, [transcript, user, navigate]);

  useEffect(() => {
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const matches = transcript?.rawTranscript
        .map((segment, index) => ({ segment, index }))
        .filter(({ segment }) => segment.text.toLowerCase().includes(query))
        .map(({ index }) => index) || [];
      setHighlightedSegments(matches);
    } else {
      setHighlightedSegments([]);
    }
  }, [searchQuery, transcript]);

  if (!transcript) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text mb-2">Transcript not found</h1>
          <p className="text-textMuted mb-6">The transcript you're looking for doesn't exist or you don't have access to it.</p>
          <button
            onClick={() => navigate('/archive')}
            className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primaryHover transition-colors"
          >
            Back to Archive
          </button>
        </div>
      </div>
    );
  }

  const formatTimestamp = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const copyTranscript = () => {
    const fullText = transcript.rawTranscript.map(segment => segment.text).join(' ');
    navigator.clipboard.writeText(fullText);
    // In a real app, show a toast notification
  };

  const downloadTranscript = () => {
    const content = transcript.rawTranscript
      .map(segment => `[${formatTimestamp(segment.start)}] ${segment.text}`)
      .join('\n\n');
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${transcript.videoTitle.replace(/[^a-zA-Z0-9]/g, '_')}_transcript.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const jumpToTimestamp = (timestamp: number) => {
    setSelectedTimestamp(timestamp);
    // In a real app, this would also control video playback
  };

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/archive')}
            className="flex items-center space-x-2 text-textMuted hover:text-text transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Archive</span>
          </button>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium capitalize">
                  {transcript.platform}
                </span>
                <span className="px-2 py-1 bg-surface border border-border rounded text-xs text-textMuted">
                  {Math.floor(transcript.videoDuration / 60)}m {transcript.videoDuration % 60}s
                </span>
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-text mb-2">
                {transcript.videoTitle}
              </h1>
              <p className="text-textMuted">
                Transcribed on {new Date(transcript.createdAt).toLocaleDateString()}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => window.open(transcript.videoUrl, '_blank')}
                className="flex items-center space-x-2 px-4 py-2 bg-surface border border-border rounded-lg hover:border-primary/30 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Original Video</span>
              </button>
              <button
                onClick={copyTranscript}
                className="flex items-center space-x-2 px-4 py-2 bg-surface border border-border rounded-lg hover:border-primary/30 transition-colors"
              >
                <Copy className="w-4 h-4" />
                <span>Copy</span>
              </button>
              <button
                onClick={downloadTranscript}
                className="flex items-center space-x-2 px-4 py-2 bg-surface border border-border rounded-lg hover:border-primary/30 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Timeline Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-surface rounded-lg border border-border p-6">
              <h3 className="text-lg font-semibold text-text mb-4">Timeline</h3>
              
              {/* Search within transcript */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-textMuted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search in transcript..."
                  className="w-full pl-10 pr-4 py-2 bg-bg border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-sm text-text placeholder-textMuted"
                />
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {transcript.rawTranscript.map((segment, index) => {
                  const isHighlighted = highlightedSegments.includes(index);
                  const isSelected = selectedTimestamp === segment.start;
                  
                  return (
                    <button
                      key={index}
                      onClick={() => jumpToTimestamp(segment.start)}
                      className={`w-full text-left p-3 rounded-lg transition-all ${
                        isSelected 
                          ? 'bg-primary/20 border border-primary/40' 
                          : isHighlighted
                          ? 'bg-accent/10 border border-accent/20'
                          : 'hover:bg-surfaceHover border border-transparent'
                      }`}
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        <Clock className={`w-3 h-3 ${isSelected ? 'text-primary' : 'text-textMuted'}`} />
                        <span className={`text-xs font-medium ${isSelected ? 'text-primary' : 'text-textMuted'}`}>
                          {formatTimestamp(segment.start)}
                        </span>
                      </div>
                      <p className={`text-sm line-clamp-3 ${
                        isSelected ? 'text-text' : isHighlighted ? 'text-accent' : 'text-textMuted'
                      }`}>
                        {segment.text}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Video Thumbnail */}
            {transcript.thumbnail && (
              <div className="aspect-video bg-surface rounded-lg border border-border overflow-hidden">
                <img
                  src={transcript.thumbnail}
                  alt={transcript.videoTitle}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Full Transcript */}
            <div className="bg-surface rounded-lg border border-border p-6">
              <h3 className="text-lg font-semibold text-text mb-4">Full Transcript</h3>
              <div className="space-y-4">
                {transcript.rawTranscript.map((segment, index) => {
                  const isHighlighted = highlightedSegments.includes(index);
                  const isSelected = selectedTimestamp === segment.start;
                  
                  return (
                    <div
                      key={index}
                      className={`p-4 rounded-lg transition-all ${
                        isSelected 
                          ? 'bg-primary/10 border border-primary/20' 
                          : isHighlighted
                          ? 'bg-accent/5 border border-accent/20'
                          : 'bg-bg border border-border hover:border-primary/20'
                      }`}
                    >
                      <button
                        onClick={() => jumpToTimestamp(segment.start)}
                        className={`text-xs font-medium mb-2 hover:text-primary transition-colors ${
                          isSelected ? 'text-primary' : 'text-textMuted'
                        }`}
                      >
                        {formatTimestamp(segment.start)}
                      </button>
                      <p className={`leading-relaxed ${
                        isSelected ? 'text-text font-medium' : isHighlighted ? 'text-accent' : 'text-text'
                      }`}>
                        {segment.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Repurpose Panel */}
            <RepurposePanel transcript={transcript} />
          </div>
        </div>
      </div>
    </div>
  );
}