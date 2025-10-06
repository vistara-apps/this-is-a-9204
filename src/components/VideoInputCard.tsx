import React, { useState } from 'react';
import { Link2, Upload, Sparkles, AlertCircle } from 'lucide-react';
import { transcriptService } from '../services/transcriptService';

interface VideoInputCardProps {
  onSubmit: (url: string) => void;
  variant?: 'default' | 'compact';
  isProcessing?: boolean;
}

export default function VideoInputCard({ onSubmit, variant = 'default', isProcessing = false }: VideoInputCardProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!url.trim()) {
      setError('Please enter a video URL');
      return;
    }

    if (!transcriptService.validateVideoUrl(url)) {
      setError('Please enter a valid YouTube, TikTok, or Instagram video URL');
      return;
    }

    onSubmit(url.trim());
    setUrl('');
  };

  const exampleUrls = [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'https://www.tiktok.com/@creator/video/1234567890',
    'https://www.instagram.com/p/ABC123DEF456/',
  ];

  if (variant === 'compact') {
    return (
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <div className="flex-1">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste video URL here..."
            className="w-full px-4 py-3 bg-bg border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-text placeholder-textMuted"
            disabled={isProcessing}
          />
          {error && (
            <p className="text-error text-xs mt-1 flex items-center space-x-1">
              <AlertCircle className="w-3 h-3" />
              <span>{error}</span>
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={isProcessing || !url.trim()}
          className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primaryHover disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium flex items-center space-x-2"
        >
          <Upload className="w-4 h-4" />
          <span>Transcribe</span>
        </button>
      </form>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="gradient-border rounded-xl p-8 bg-surface">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
            <Upload className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-semibold text-text mb-2">Transcribe Your Video</h2>
          <p className="text-textMuted">
            Paste any YouTube, TikTok, or Instagram video URL and get accurate transcripts in seconds
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="relative">
              <Link2 className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-textMuted" />
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste your video URL here..."
                className="w-full pl-12 pr-4 py-4 bg-bg border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-text placeholder-textMuted text-lg"
                disabled={isProcessing}
              />
            </div>
            {error && (
              <p className="text-error text-sm mt-2 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isProcessing || !url.trim()}
            className="w-full py-4 bg-primary text-white rounded-lg hover:bg-primaryHover disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium text-lg flex items-center justify-center space-x-3"
          >
            {isProcessing ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Processing...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Transcribe Video</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-xs text-textMuted text-center mb-3">Try with these example URLs:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {exampleUrls.map((exampleUrl, index) => (
              <button
                key={index}
                onClick={() => setUrl(exampleUrl)}
                className="px-3 py-1 text-xs bg-surfaceHover text-textMuted hover:text-text rounded-md transition-colors"
                disabled={isProcessing}
              >
                {index === 0 ? 'YouTube' : index === 1 ? 'TikTok' : 'Instagram'}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}