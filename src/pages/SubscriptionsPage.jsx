import React, { useState, useEffect } from 'react';
import VideoCard from '../components/VideoCard';
import { Bell, BellOff } from 'lucide-react';
import { Button } from '../components/ui/button';
import { subscriptionAPI, videoAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const SubscriptionsPage = ({ onVideoClick }) => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [latestVideos, setLatestVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const loadSubscriptionsData = async () => {
      setLoading(true);
      try {
        if (isAuthenticated) {
          // Load user's subscriptions
          const subscriptionsData = await subscriptionAPI.getSubscriptions();
          setSubscriptions(subscriptionsData || []);
          
          // Load latest videos from subscribed channels
          const videosData = await videoAPI.getVideos({ limit: 10 });
          setLatestVideos(videosData || []);
        } else {
          // Fallback data for non-authenticated users
          setSubscriptions([]);
          setLatestVideos([]);
        }
      } catch (error) {
        console.error('Error loading subscriptions:', error);
        // Fallback subscriptions data
        setSubscriptions([
          {
            id: 'ch1',
            channel_name: 'Code Academy',
            avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
            subscriber_count: 2300000,
            is_verified: true
          },
          {
            id: 'ch2',
            channel_name: 'JavaScript Mastery',
            avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
            subscriber_count: 1800000,
            is_verified: false
          }
        ]);
        
        // Fallback videos
        setLatestVideos([
          {
            id: 'sub1',
            title: 'Advanced React Hooks Tutorial - useCallback, useMemo, useRef',
            thumbnail_url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop',
            creator_name: 'Code Academy',
            creator_avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=36&h=36&fit=crop&crop=face',
            view_count: 234567,
            created_at: '2024-07-20T00:00:00Z',
            duration: 1680,
            video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadSubscriptionsData();
  }, [isAuthenticated]);

  const mockSubscriptions = [
    {
      id: 'ch1',
      name: 'Code Academy',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      subscribers: '2.3M',
      isNotificationOn: true
    },
    {
      id: 'ch2',
      name: 'JavaScript Mastery',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      subscribers: '1.8M',
      isNotificationOn: false
    },
    {
      id: 'ch3',
      name: 'Design Masters',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1c0?w=40&h=40&fit=crop&crop=face',
      subscribers: '987K',
      isNotificationOn: true
    }
  ];

  const mockLatestVideos = [
    {
      id: 'sub1',
      title: 'Advanced React Hooks Tutorial - useCallback, useMemo, useRef',
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop',
      channelName: 'Code Academy',
      channelAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=36&h=36&fit=crop&crop=face',
      views: 234567,
      uploadedAt: '2024-07-20',
      duration: 1680,
      description: 'Master advanced React hooks with practical examples and best practices.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      id: 'sub2',
      title: 'Modern JavaScript ES2024 Features You Need to Know',
      thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=225&fit=crop',
      channelName: 'JavaScript Mastery',
      channelAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=36&h=36&fit=crop&crop=face',
      views: 456789,
      uploadedAt: '2024-07-19',
      duration: 1420,
      description: 'Explore the latest JavaScript features and how to use them in your projects.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      id: 'sub3',
      title: 'UI/UX Design Trends 2024 - Complete Guide',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=225&fit=crop',
      channelName: 'Design Masters',
      channelAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1c0?w=36&h=36&fit=crop&crop=face',
      views: 123456,
      uploadedAt: '2024-07-18',
      duration: 2100,
      description: 'Discover the latest UI/UX design trends and how to implement them.',
      youtubeId: 'dQw4w9WgXcQ'
    }
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mb-4"></div>
        <p className="text-gray-600">Loading subscriptions...</p>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-7xl mx-auto">
      {/* Subscribed Channels */}
      {isAuthenticated && subscriptions.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Your subscriptions</h2>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {subscriptions.map((channel) => (
            <div key={channel.id} className="flex-shrink-0 w-32">
              <div className="flex flex-col items-center text-center">
                <img
                  src={channel.avatar}
                  alt={channel.name}
                  className="w-16 h-16 rounded-full mb-2"
                />
                <h3 className="text-sm font-medium truncate w-full">{channel.name}</h3>
                <p className="text-xs text-gray-600 mb-2">{channel.subscribers}</p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-1 hover:bg-gray-100 rounded-full"
                >
                  {channel.isNotificationOn ? (
                    <Bell className="w-4 h-4 text-gray-600" />
                  ) : (
                    <BellOff className="w-4 h-4 text-gray-400" />
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      )}

      {/* Latest Videos */}
      <div>
        <h2 className="text-xl font-semibold mb-4">
          {isAuthenticated ? 'Latest videos' : 'Popular videos'}
        </h2>
        {latestVideos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
            {latestVideos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onVideoClick={onVideoClick}
            />
          ))}
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Bell className="w-16 h-16 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">
              {isAuthenticated ? "No subscriptions yet" : "Don't miss new videos"}
            </h3>
            <p className="text-gray-600 mb-4 max-w-md">
              {isAuthenticated 
                ? "Subscribe to channels to see their latest videos here"
                : "Sign in to see updates from your favorite YouTube channels"
              }
            </p>
            {!isAuthenticated && (
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6">
                Sign in
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SubscriptionsPage;