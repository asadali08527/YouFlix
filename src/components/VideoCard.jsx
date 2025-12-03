import React from 'react';
import { MoreVertical } from 'lucide-react';
import { Button } from './ui/button';

const VideoCard = ({ video, onVideoClick }) => {
  const formatViews = (views) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M views`;
    } else if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K views`;
    }
    return `${views} views`;
  };

  const formatDuration = (duration) => {
    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const videoDate = new Date(date);
    const diffTime = Math.abs(now - videoDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.ceil(diffDays / 30)} months ago`;
    return `${Math.ceil(diffDays / 365)} years ago`;
  };

  return (
    <div className="cursor-pointer group" onClick={() => onVideoClick(video)}>
      {/* Thumbnail */}
      <div className="relative aspect-video mb-3 bg-gray-200 rounded-lg overflow-hidden">
        <img
          src={video.thumbnail_url || video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1.5 py-0.5 rounded">
          {formatDuration(video.duration)}
        </div>
      </div>

      {/* Video info */}
      <div className="flex gap-3">
        {/* Channel avatar */}
        <div className="flex-shrink-0">
          <img
            src={video.creator_avatar || video.channelAvatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=36&h=36&fit=crop&crop=face'}
            alt={video.creator_name || video.channelName}
            className="w-9 h-9 rounded-full"
          />
        </div>

        {/* Video details */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start">
            <h3 className="text-sm font-medium line-clamp-2 text-gray-900 group-hover:text-black">
              {video.title}
            </h3>
            <Button variant="ghost" size="sm" className="p-1 hover:bg-gray-100 rounded-full ml-2">
              <MoreVertical className="w-4 h-4 text-gray-600" />
            </Button>
          </div>
          
          <p className="text-sm text-gray-600 hover:text-gray-900 cursor-pointer mt-1">
            {video.creator_name || video.channelName}
          </p>
          
          <div className="flex items-center text-sm text-gray-600 mt-1">
            <span>{formatViews(video.view_count || video.views || 0)}</span>
            <span className="mx-1">•</span>
            <span>{formatTimeAgo(video.created_at || video.uploadedAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;