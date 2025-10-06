import React, { useState } from 'react';
import { Search, Filter, Play, Clock, Trash2, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranscripts } from '../context/TranscriptContext';
import { useUser } from '../context/UserContext';
import { SearchResult } from '../types';

export default function ArchivePage() {
  const { user } = useUser();
  const { transcripts, searchTranscripts, deleteTranscript } = useTranscripts();
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const userTranscripts = transcripts.filter(t => 
    t.userId === user?.id && t.status === 'completed'
  );

  const filteredTranscripts = userTranscripts.filter(transcript => {
    if (selectedPlatform !== 'all' && transcript.platform !== selectedPlatform) {
      return false;
    }
    return true;
  });

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      setIsSearching(true);
      // Simulate search delay
      setTimeout(() => {
        const results = searchTranscripts(query);
        setSearchResults(results);
        setIsSearching(false);
      }, 300);
    } else {
      setSearchResults([]);
      setIsSearching(false);
    }
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  const formatTimestamp = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleDeleteTranscript = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this transcript?')) {
      deleteTranscript(id);
    }
  };

  const displayTranscripts = searchQuery.trim() 
    ? searchResults.map(result => result.transcript)
    : filteredTranscripts;

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">Your Video Archive</h1>
          <p className="text-textMuted">
            Search across all your transcribed videos or browse by platform
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-textMuted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search across all your transcripts..."
              className="w-full pl-12 pr-4 py-4 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-text placeholder-textMuted"
            />
            {isSearching && (
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <div className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin"></div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-textMuted" />
              <span className="text-sm text-textMuted">Filter by platform:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {['all', 'youtube', 'tiktok', 'instagram'].map((platform) => (
                <button
                  key={platform}
                  onClick={() => setSelectedPlatform(platform)}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    selectedPlatform === platform
                      ? 'bg-primary text-white'
                      : 'bg-surface text-textMuted hover:text-text hover:bg-surfaceHover border border-border'
                  }`}
                >
                  {platform === 'all' ? 'All Platforms' : platform.charAt(0).toUpperCase() + platform.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        {searchQuery.trim() && (
          <div className="mb-6">
            <p className="text-sm text-textMuted">
              {isSearching ? 'Searching...' : `Found ${searchResults.length} results`}
            </p>
          </div>
        )}

        {/* Transcripts Grid */}
        {displayTranscripts.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-textMuted" />
            </div>
            <h3 className="text-lg font-medium text-text mb-2">
              {searchQuery.trim() ? 'No results found' : 'No transcripts yet'}
            </h3>
            <p className="text-textMuted mb-6">
              {searchQuery.trim() 
                ? 'Try different keywords or check your spelling'
                : 'Start by transcribing your first video'
              }
            </p>
            {!searchQuery.trim() && (
              <button
                onClick={() => navigate('/')}
                className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primaryHover transition-colors font-medium"
              >
                Transcribe Video
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayTranscripts.map((transcript) => {
              const searchResult = searchResults.find(r => r.transcript.id === transcript.id);
              
              return (
                <div
                  key={transcript.id}
                  className="group bg-surface rounded-lg border border-border hover:border-primary/30 transition-all duration-300 overflow-hidden hover:shadow-card cursor-pointer"
                  onClick={() => navigate(`/transcript/${transcript.id}`)}
                >
                  {/* Thumbnail */}
                  <div className="aspect-video bg-surfaceHover relative">
                    {transcript.thumbnail ? (
                      <img
                        src={transcript.thumbnail}
                        alt={transcript.videoTitle}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Play className="w-12 h-12 text-textMuted" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="w-12 h-12 bg-primary/80 rounded-full flex items-center justify-center">
                        <Play className="w-6 h-6 text-white ml-1" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium text-text group-hover:text-primary transition-colors line-clamp-2 flex-1">
                        {transcript.videoTitle}
                      </h3>
                      <button
                        onClick={(e) => handleDeleteTranscript(transcript.id, e)}
                        className="ml-2 p-1 text-textMuted hover:text-error transition-colors opacity-0 group-hover:opacity-100"
                        title="Delete transcript"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Search match snippet */}
                    {searchResult && (
                      <div className="mb-3 p-2 bg-primary/5 border border-primary/20 rounded text-xs">
                        <div className="flex items-center space-x-2 mb-1">
                          <Clock className="w-3 h-3 text-primary" />
                          <span className="text-primary font-medium">
                            {formatTimestamp(searchResult.timestamp)}
                          </span>
                        </div>
                        <p className="text-textMuted line-clamp-2">
                          {searchResult.matchedText}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-xs text-textMuted">
                      <div className="flex items-center space-x-3">
                        <span className="capitalize bg-surfaceHover px-2 py-1 rounded">
                          {transcript.platform}
                        </span>
                        <span>{formatDuration(transcript.videoDuration)}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(transcript.videoUrl, '_blank');
                          }}
                          className="p-1 hover:text-text transition-colors"
                          title="Open original video"
                        >
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-2 text-xs text-textMuted">
                      {new Date(transcript.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}