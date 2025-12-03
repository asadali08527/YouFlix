import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Share, Download, MoreHorizontal, Bell } from 'lucide-react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import CommentSection from './CommentSection';

const VideoPlayer = ({ video, onBack }) => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);

  const formatViews = (views) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M views`;
    } else if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K views`;
    }
    return `${views} views`;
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

  const handleSubscribe = () => {
    setIsSubscribed(!isSubscribed);
  };

  const handleLike = () => {
    if (isDisliked) setIsDisliked(false);
    setIsLiked(!isLiked);
  };

  const handleDislike = () => {
    if (isLiked) setIsLiked(false);
    setIsDisliked(!isDisliked);
  };

  return (
    <div className="max-w-7xl mx-auto p-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main video section */}
        <div className="lg:col-span-2">
          {/* Video player */}
          <div className="aspect-video bg-black rounded-lg mb-4 overflow-hidden">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${video.youtubeId}`}
              title={video.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>

          {/* Video title */}
          <h1 className="text-xl font-semibold mb-3 text-gray-900">
            {video.title}
          </h1>

          {/* Video stats and actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center text-sm text-gray-600">
              <span>{formatViews(video.views)}</span>
              <span className="mx-2">•</span>
              <span>{formatTimeAgo(video.uploadedAt)}</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center bg-gray-100 rounded-full">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`rounded-l-full px-4 h-9 ${isLiked ? 'text-blue-600' : ''}`}
                  onClick={handleLike}
                >
                  <ThumbsUp className="w-4 h-4 mr-2" />
                  345K
                </Button>
                <Separator orientation="vertical" className="h-6" />
                <Button
                  variant="ghost"
                  size="sm"
                  className={`rounded-r-full px-4 h-9 ${isDisliked ? 'text-blue-600' : ''}`}
                  onClick={handleDislike}
                >
                  <ThumbsDown className="w-4 h-4" />
                </Button>
              </div>

              <Button variant="ghost" size="sm" className="bg-gray-100 rounded-full px-4 h-9">
                <Share className="w-4 h-4 mr-2" />
                Share
              </Button>

              <Button variant="ghost" size="sm" className="bg-gray-100 rounded-full px-4 h-9">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>

              <Button variant="ghost" size="sm" className="bg-gray-100 rounded-full p-2 h-9">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Channel info */}
          <div className="flex items-start justify-between bg-gray-50 rounded-lg p-4 mb-4">
            <div className="flex items-start gap-3">
              <img
                src={video.channelAvatar}
                alt={video.channelName}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <h3 className="font-medium text-gray-900">{video.channelName}</h3>
                <p className="text-sm text-gray-600 mb-2">2.3M subscribers</p>
                <div className={`text-sm text-gray-700 ${showFullDescription ? '' : 'line-clamp-2'}`}>
                  {video.description}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-600 hover:text-gray-800 p-0 h-auto mt-1"
                  onClick={() => setShowFullDescription(!showFullDescription)}
                >
                  {showFullDescription ? 'Show less' : 'Show more'}
                </Button>
              </div>
            </div>
            <Button
              onClick={handleSubscribe}
              className={`rounded-full px-6 h-9 ${
                isSubscribed
                  ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  : 'bg-black text-white hover:bg-gray-800'
              }`}
            >
              {isSubscribed ? (
                <>
                  <Bell className="w-4 h-4 mr-2" />
                  Subscribed
                </>
              ) : (
                'Subscribe'
              )}
            </Button>
          </div>

          {/* Comments section */}
          <CommentSection videoId={video.id} />
        </div>

        {/* Sidebar with related videos */}
        <div className="lg:col-span-1">
          <div className="sticky top-20">
            <h3 className="text-lg font-medium mb-4">Related videos</h3>
            <div className="space-y-3">
              {/* This would show related videos - for now showing placeholder */}
              <div className="text-sm text-gray-600">
                Related videos would appear here
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;