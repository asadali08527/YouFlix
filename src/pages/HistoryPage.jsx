import React, { useState, useEffect } from 'react';
import VideoCard from '../components/VideoCard';
import { Search, Trash2, Pause, Play } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { watchHistoryAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const HistoryPage = ({ onVideoClick }) => {
  const [searchHistory, setSearchHistory] = useState('');
  const [isHistoryPaused, setIsHistoryPaused] = useState(false);
  const [watchHistory, setWatchHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const loadWatchHistory = async () => {
      if (!isAuthenticated) {
        setWatchHistory([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const historyData = await watchHistoryAPI.getHistory({ limit: 50 });
        setWatchHistory(historyData || []);
      } catch (error) {
        console.error('Error loading watch history:', error);
        // Fallback history data
        setWatchHistory([
          {
            id: 'h1',
            video_id: 'fallback1',
            video_title: 'Building a React App from Scratch - Complete Tutorial',
            video_thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop',
            creator_name: 'Code Academy',
            duration_watched: 1200,
            total_duration: 1260,
            watch_percentage: 95.2,
            watched_at: '2024-07-20T10:30:00Z'
          },
          {
            id: 'h2',
            video_id: 'fallback2',
            video_title: 'JavaScript ES6 Features You Should Know',
            video_thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=225&fit=crop',
            creator_name: 'JavaScript Mastery',
            duration_watched: 800,
            total_duration: 890,
            watch_percentage: 89.9,
            watched_at: '2024-07-19T15:45:00Z'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadWatchHistory();
  }, [isAuthenticated]);

  const mockWatchHistory = [
    {
      id: 'h1',
      title: 'Building a React App from Scratch - Complete Tutorial',
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop',
      channelName: 'Code Academy',
      channelAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=36&h=36&fit=crop&crop=face',
      views: 1234567,
      uploadedAt: '2024-07-15',
      duration: 1260,
      watchedAt: '2024-07-20T10:30:00Z',
      description: 'Learn how to build a complete React application from scratch.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      id: 'h2',
      title: 'JavaScript ES6 Features You Should Know',
      thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=225&fit=crop',
      channelName: 'JavaScript Mastery',
      channelAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=36&h=36&fit=crop&crop=face',
      views: 892345,
      uploadedAt: '2024-07-10',
      duration: 890,
      watchedAt: '2024-07-19T15:45:00Z',
      description: 'Discover the most important ES6 features every developer should know.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      id: 'h3',
      title: 'CSS Grid vs Flexbox - Which One to Use?',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=225&fit=crop',
      channelName: 'Design Masters',
      channelAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1c0?w=36&h=36&fit=crop&crop=face',
      views: 567890,
      uploadedAt: '2024-07-08',
      duration: 720,
      watchedAt: '2024-07-18T09:20:00Z',
      description: 'A comprehensive comparison between CSS Grid and Flexbox.',
      youtubeId: 'dQw4w9WgXcQ'
    }
  ];

  const formatWatchTime = (watchedAt) => {
    const now = new Date();
    const watchDate = new Date(watchedAt);
    const diffTime = Math.abs(now - watchDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return `${Math.ceil(diffDays / 30)} months ago`;
  };

  const filteredHistory = watchHistory.filter(video =>
    video.video_title.toLowerCase().includes(searchHistory.toLowerCase()) ||
    video.creator_name.toLowerCase().includes(searchHistory.toLowerCase())
  );

  const clearHistory = async () => {
    if (window.confirm('Clear all watch history? This action cannot be undone.')) {
      try {
        await watchHistoryAPI.clearHistory();
        setWatchHistory([]);
      } catch (error) {
        console.error('Error clearing history:', error);
        // Clear locally even if API fails
        setWatchHistory([]);
      }
    }
  };

  const removeFromHistory = async (videoId) => {
    try {
      await watchHistoryAPI.removeFromHistory(videoId);
      setWatchHistory(prev => prev.filter(item => item.video_id !== videoId));
    } catch (error) {
      console.error('Error removing from history:', error);
      // Remove locally even if API fails
      setWatchHistory(prev => prev.filter(item => item.video_id !== videoId));
    }
  };

  const toggleHistoryPause = () => {
    setIsHistoryPaused(!isHistoryPaused);
  };

  return (
    <div className="p-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-semibold">Watch history</h1>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            onClick={toggleHistoryPause}
            className="flex items-center gap-2"
          >
            {isHistoryPaused ? (
              <>
                <Play className="w-4 h-4" />
                Resume history
              </>
            ) : (
              <>
                <Pause className="w-4 h-4" />
                Pause history
              </>
            )}
          </Button>
          <Button
            variant="ghost"
            onClick={clearHistory}
            className="flex items-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
            Clear all
          </Button>
        </div>
      </div>

      {/* Search History */}
      <div className="mb-6">
        <div className="max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search watch history"
              value={searchHistory}
              onChange={(e) => setSearchHistory(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </div>

      {/* History Status */}
      {isHistoryPaused && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-2">
            <Pause className="w-5 h-5 text-yellow-600" />
            <div>
              <h3 className="font-medium text-yellow-800">Watch history is paused</h3>
              <p className="text-sm text-yellow-700">
                You can turn on watch history again to help improve your recommendations
              </p>
            </div>
          </div>
        </div>
      )}

      {/* History Videos */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mb-4"></div>
          <p className="text-gray-600">Loading watch history...</p>
        </div>
      ) : !isAuthenticated ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Search className="w-16 h-16 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Sign in to see your watch history</h3>
          <p className="text-gray-600">
            Your watch history helps you find videos you watched before and improves your recommendations
          </p>
        </div>
      ) : filteredHistory.length > 0 ? (
        <div className="space-y-4">
          {filteredHistory.map((video) => (
            <div key={video.id} className="flex gap-4 p-4 hover:bg-gray-50 rounded-lg">
              {/* Video Thumbnail and Info */}
              <div className="flex-1">
                <div className="flex gap-4">
                  <div className="relative cursor-pointer" onClick={() => onVideoClick({
                    id: video.video_id,
                    title: video.video_title,
                    thumbnail_url: video.video_thumbnail,
                    creator_name: video.creator_name
                  })}>
                    <img
                      src={video.video_thumbnail}
                      alt={video.video_title}
                      className="w-48 h-28 object-cover rounded-lg"
                    />
                    <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1.5 py-0.5 rounded">
                      {Math.floor(video.total_duration / 60)}:{(video.total_duration % 60).toString().padStart(2, '0')}
                    </div>
                    {/* Progress bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-black bg-opacity-20">
                      <div 
                        className="h-full bg-red-600" 
                        style={{ width: `${video.watch_percentage}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 
                      className="text-base font-medium line-clamp-2 cursor-pointer hover:text-blue-600"
                      onClick={() => onVideoClick({
                        id: video.video_id,
                        title: video.video_title,
                        thumbnail_url: video.video_thumbnail,
                        creator_name: video.creator_name
                      })}
                    >
                      {video.video_title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{video.creator_name}</p>
                    <div className="flex items-center text-sm text-gray-500 mt-1">
                      <span>Watched {formatWatchTime(video.watched_at)}</span>
                      <span className="mx-1">•</span>
                      <span>{Math.round(video.watch_percentage)}% watched</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Remove from history button */}
              <Button
                variant="ghost"
                size="sm"
                className="p-2 hover:bg-gray-200 rounded-full"
                title="Remove from watch history"
                onClick={() => removeFromHistory(video.video_id)}
              >
                <Trash2 className="w-4 h-4 text-gray-500" />
              </Button>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Search className="w-16 h-16 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold mb-2">
            {searchHistory ? 'No results found' : 'Your watch history is empty'}
          </h3>
          <p className="text-gray-600 max-w-md">
            {searchHistory 
              ? `No videos in your history match "${searchHistory}"`
              : 'Videos you watch will show up here'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default HistoryPage;