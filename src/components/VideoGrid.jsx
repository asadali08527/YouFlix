import React from 'react';
import VideoCard from './VideoCard';

const VideoGrid = ({ videos, onVideoClick, searchQuery, loading }) => {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mb-4"></div>
          <p className="text-gray-600">Loading videos...</p>
        </div>
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="text-center">
          <h2 className="text-xl font-normal text-gray-900 mb-2">
            {searchQuery ? `No results found for "${searchQuery}"` : 'Try searching to get started'}
          </h2>
          <p className="text-gray-600">
            {searchQuery 
              ? 'Try different keywords or remove search filters' 
              : 'Start watching videos to help us build a feed of videos you\'ll love.'
            }
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 p-4">
      {videos.map((video) => (
        <VideoCard
          key={video.id}
          video={video}
          onVideoClick={onVideoClick}
        />
      ))}
    </div>
  );
};

export default VideoGrid;