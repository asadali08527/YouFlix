import React from 'react';
import { Play, Heart, MessageCircle, Share, MoreVertical } from 'lucide-react';
import { Button } from '../components/ui/button';

const ShortsPage = () => {
  const mockShorts = [
    {
      id: '1',
      title: 'Quick React Tips #shorts',
      creator: 'Code Academy',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=500&fit=crop',
      likes: '12K',
      comments: '234',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      id: '2',
      title: 'CSS Grid in 60 seconds',
      creator: 'Design Masters',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1c0?w=32&h=32&fit=crop&crop=face',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=500&fit=crop',
      likes: '8.5K',
      comments: '156',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      id: '3',
      title: 'JavaScript Array Methods',
      creator: 'JS Mastery',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',
      thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=300&h=500&fit=crop',
      likes: '15K',
      comments: '89',
      youtubeId: 'dQw4w9WgXcQ'
    }
  ];

  return (
    <div className="h-screen bg-black overflow-y-auto snap-y snap-mandatory">
      {mockShorts.map((short) => (
        <div key={short.id} className="relative h-screen snap-start flex items-center justify-center">
          {/* Video Container */}
          <div className="relative w-full max-w-sm mx-auto h-full bg-gray-900 rounded-lg overflow-hidden">
            {/* Thumbnail/Video */}
            <div className="absolute inset-0">
              <img
                src={short.thumbnail}
                alt={short.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                <Button variant="ghost" className="text-white hover:bg-white/20 rounded-full p-4">
                  <Play className="w-8 h-8" />
                </Button>
              </div>
            </div>

            {/* Overlay Content */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <div className="text-white">
                <h3 className="text-lg font-semibold mb-2">{short.title}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <img
                    src={short.avatar}
                    alt={short.creator}
                    className="w-6 h-6 rounded-full"
                  />
                  <span className="text-sm">{short.creator}</span>
                </div>
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="absolute right-4 bottom-20 flex flex-col gap-4">
              <Button variant="ghost" className="text-white hover:bg-white/20 rounded-full p-3 flex flex-col items-center">
                <Heart className="w-6 h-6 mb-1" />
                <span className="text-xs">{short.likes}</span>
              </Button>
              <Button variant="ghost" className="text-white hover:bg-white/20 rounded-full p-3 flex flex-col items-center">
                <MessageCircle className="w-6 h-6 mb-1" />
                <span className="text-xs">{short.comments}</span>
              </Button>
              <Button variant="ghost" className="text-white hover:bg-white/20 rounded-full p-3">
                <Share className="w-6 h-6" />
              </Button>
              <Button variant="ghost" className="text-white hover:bg-white/20 rounded-full p-3">
                <MoreVertical className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation hint */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm bg-black/50 px-3 py-1 rounded-full">
        Scroll for more Shorts
      </div>
    </div>
  );
};

export default ShortsPage;