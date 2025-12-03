import React, { useState, useEffect } from 'react';
import VideoCard from '../components/VideoCard';
import { categoryAPI } from '../services/api';

const ExplorePage = ({ category, onVideoClick }) => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCategoryVideos = async () => {
      setLoading(true);
      try {
        let videosData = [];
        
        switch (category) {
          case 'shopping':
            videosData = await categoryAPI.getShopping();
            break;
          case 'music':
            videosData = await categoryAPI.getMusic();
            break;
          case 'live':
            videosData = await categoryAPI.getLive();
            break;
          case 'gaming':
            videosData = await categoryAPI.getGaming();
            break;
          case 'news':
            videosData = await categoryAPI.getNews();
            break;
          case 'sports':
            videosData = await categoryAPI.getSports();
            break;
          case 'courses':
            videosData = await categoryAPI.getCourses();
            break;
          case 'fashion':
            videosData = await categoryAPI.getFashion();
            break;
          default:
            videosData = [];
        }
        
        setVideos(videosData);
      } catch (error) {
        console.error('Error loading category videos:', error);
        setVideos([]);
      } finally {
        setLoading(false);
      }
    };

    loadCategoryVideos();
  }, [category]);

  const getCategoryContent = (category) => {
    switch (category) {
      case 'shopping':
        return {
          title: 'Shopping',
          description: 'Discover products and shopping recommendations',
          videos: [
            {
              id: 'shop1',
              title: 'Best Tech Gadgets 2024 - Complete Review',
              thumbnail: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=400&h=225&fit=crop',
              channelName: 'Tech Reviews',
              channelAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=36&h=36&fit=crop&crop=face',
              views: 892345,
              uploadedAt: '2024-07-15',
              duration: 1260,
              description: 'Review of the latest tech gadgets and shopping recommendations.',
              youtubeId: 'dQw4w9WgXcQ'
            }
          ]
        };
      case 'music':
        return {
          title: 'Music',
          description: 'Trending music videos and live performances',
          videos: [
            {
              id: 'music1',
              title: 'Top 100 Songs of 2024 - Music Mix',
              thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=225&fit=crop',
              channelName: 'Music Central',
              channelAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1c0?w=36&h=36&fit=crop&crop=face',
              views: 2345678,
              uploadedAt: '2024-07-10',
              duration: 3600,
              description: 'The best music hits of 2024 in one amazing playlist.',
              youtubeId: 'dQw4w9WgXcQ'
            }
          ]
        };
      case 'live':
        return {
          title: 'Live',
          description: 'Live streams and real-time content',
          videos: [
            {
              id: 'live1',
              title: '🔴 LIVE: Coding Session - Building a Full Stack App',
              thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=225&fit=crop',
              channelName: 'Live Coding',
              channelAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=36&h=36&fit=crop&crop=face',
              views: 12453,
              uploadedAt: '2024-07-20',
              duration: 7200,
              description: 'Join us for a live coding session building a complete application.',
              youtubeId: 'dQw4w9WgXcQ'
            }
          ]
        };
      case 'gaming':
        return {
          title: 'Gaming',
          description: 'Latest gaming content and gameplay videos',
          videos: [
            {
              id: 'game1',
              title: 'Epic Gaming Moments 2024 Compilation',
              thumbnail: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=225&fit=crop',
              channelName: 'Gaming Hub',
              channelAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=36&h=36&fit=crop&crop=face',
              views: 1876543,
              uploadedAt: '2024-07-12',
              duration: 1980,
              description: 'The most epic gaming moments from 2024 games.',
              youtubeId: 'dQw4w9WgXcQ'
            }
          ]
        };
      case 'news':
        return {
          title: 'News',
          description: 'Latest news and current events',
          videos: [
            {
              id: 'news1',
              title: 'Tech News Weekly - AI, Startups & Innovation',
              thumbnail: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&h=225&fit=crop',
              channelName: 'Tech News Today',
              channelAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=36&h=36&fit=crop&crop=face',
              views: 654321,
              uploadedAt: '2024-07-18',
              duration: 1440,
              description: 'Your weekly dose of technology news and innovation updates.',
              youtubeId: 'dQw4w9WgXcQ'
            }
          ]
        };
      case 'sports':
        return {
          title: 'Sports',
          description: 'Sports highlights and athletic content',
          videos: [
            {
              id: 'sport1',
              title: 'Best Sports Highlights of the Week',
              thumbnail: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=225&fit=crop',
              channelName: 'Sports Central',
              channelAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=36&h=36&fit=crop&crop=face',
              views: 987654,
              uploadedAt: '2024-07-16',
              duration: 900,
              description: 'Amazing sports moments and highlights from this week.',
              youtubeId: 'dQw4w9WgXcQ'
            }
          ]
        };
      case 'courses':
        return {
          title: 'Courses',
          description: 'Educational content and online learning',
          videos: [
            {
              id: 'course1',
              title: 'Complete Web Development Course 2024',
              thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=225&fit=crop',
              channelName: 'EduTech Academy',
              channelAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=36&h=36&fit=crop&crop=face',
              views: 2234567,
              uploadedAt: '2024-07-08',
              duration: 14400,
              description: 'Master web development with this comprehensive course.',
              youtubeId: 'dQw4w9WgXcQ'
            }
          ]
        };
      case 'fashion':
        return {
          title: 'Fashion & Beauty',
          description: 'Latest fashion trends and beauty tips',
          videos: [
            {
              id: 'fashion1',
              title: 'Summer Fashion Trends 2024 Lookbook',
              thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=225&fit=crop',
              channelName: 'Fashion Forward',
              channelAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1c0?w=36&h=36&fit=crop&crop=face',
              views: 543210,
              uploadedAt: '2024-07-14',
              duration: 720,
              description: 'Discover the hottest fashion trends for summer 2024.',
              youtubeId: 'dQw4w9WgXcQ'
            }
          ]
        };
      default:
        return {
          title: 'Explore',
          description: 'Discover trending content',
          videos: []
        };
    }
  };

  const content = getCategoryContent(category);

  return (
    <div className="p-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">{content.title}</h1>
        <p className="text-gray-600">{content.description}</p>
      </div>

      {/* Category Videos */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mb-4"></div>
          <p className="text-gray-600">Loading {content.title.toLowerCase()} videos...</p>
        </div>
      ) : videos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
          {videos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onVideoClick={onVideoClick}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <div className="text-4xl">🎬</div>
          </div>
          <h3 className="text-xl font-semibold mb-2">No videos found</h3>
          <p className="text-gray-600">
            {content.title} content will be available here soon
          </p>
        </div>
      )}

      {/* Trending section for each category */}
      <div className="mt-12">
        <h2 className="text-xl font-semibold mb-4">Trending in {content.title}</h2>
        <div className="bg-gray-50 rounded-lg p-8 text-center">
          <p className="text-gray-600">Trending content for {content.title} will appear here</p>
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;