import React, { useState, useEffect } from 'react';
import { ThumbsUp, ThumbsDown, MoreVertical } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { commentAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CommentSection = ({ videoId }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [sortBy, setSortBy] = useState('top');
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  // Load comments when component mounts
  useEffect(() => {
    const loadComments = async () => {
      try {
        setLoading(true);
        const commentsData = await commentAPI.getVideoComments(videoId);
        setComments(commentsData || []);
      } catch (error) {
        console.error('Error loading comments:', error);
        // Fallback comments
        setComments([
          {
            id: '1',
            user_name: 'John Developer',
            user_avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
            content: 'Great tutorial! This really helped me understand React better.',
            like_count: 245,
            created_at: new Date().toISOString(),
            replies: []
          },
          {
            id: '2',
            user_name: 'Sarah Wilson',
            user_avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1c0?w=32&h=32&fit=crop&crop=face',
            content: 'Could you make a video about React hooks next?',
            like_count: 89,
            created_at: new Date().toISOString(),
            replies: []
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    if (videoId) {
      loadComments();
    }
  }, [videoId]);

  const formatTimeAgo = (date) => {
    const now = new Date();
    const commentDate = new Date(date);
    const diffTime = Math.abs(now - commentDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.ceil(diffDays / 30)} months ago`;
    return `${Math.ceil(diffDays / 365)} years ago`;
  };

  const handleSubmitComment = async () => {
    if (newComment.trim() && isAuthenticated) {
      try {
        const commentData = await commentAPI.createComment({
          video_id: videoId,
          content: newComment
        });
        
        setComments([commentData, ...comments]);
        setNewComment('');
      } catch (error) {
        console.error('Error posting comment:', error);
        // Fallback: add comment locally
        const comment = {
          id: Date.now().toString(),
          user_name: 'You',
          user_avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
          content: newComment,
          like_count: 0,
          created_at: new Date().toISOString(),
          replies: []
        };
        setComments([comment, ...comments]);
        setNewComment('');
      }
    }
  };

  const Comment = ({ comment, isReply = false }) => (
    <div className={`flex gap-3 ${isReply ? 'ml-12 mt-3' : 'mb-4'}`}>
      <img
        src={comment.user_avatar || comment.authorAvatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'}
        alt={comment.user_name || comment.author}
        className="w-8 h-8 rounded-full flex-shrink-0"
      />
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-medium text-gray-900">
            {comment.user_name || comment.author}
          </span>
          <span className="text-xs text-gray-500">
            {formatTimeAgo(comment.created_at || comment.timestamp)}
          </span>
        </div>
        <p className="text-sm text-gray-700 mb-2">
          {comment.content}
        </p>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" className="p-0 h-auto text-gray-600 hover:text-gray-800">
            <ThumbsUp className="w-4 h-4 mr-1" />
            {(comment.like_count || comment.likes || 0) > 0 && (comment.like_count || comment.likes)}
          </Button>
          <Button variant="ghost" size="sm" className="p-0 h-auto text-gray-600 hover:text-gray-800">
            <ThumbsDown className="w-4 h-4" />
          </Button>
          {!isReply && (
            <Button variant="ghost" size="sm" className="p-0 h-auto text-gray-600 hover:text-gray-800 text-sm">
              Reply
            </Button>
          )}
          <Button variant="ghost" size="sm" className="p-0 h-auto text-gray-600 hover:text-gray-800">
            <MoreVertical className="w-4 h-4" />
          </Button>
        </div>
        
        {/* Replies */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-3">
            {comment.replies.map((reply) => (
              <Comment key={reply.id} comment={reply} isReply={true} />
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="mt-6">
      {/* Comments header */}
      <div className="flex items-center gap-6 mb-6">
        <h3 className="text-lg font-medium">
          {comments.length} Comments
        </h3>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className={`text-sm ${sortBy === 'top' ? 'text-black' : 'text-gray-600'}`}
            onClick={() => setSortBy('top')}
          >
            Top comments
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={`text-sm ${sortBy === 'newest' ? 'text-black' : 'text-gray-600'}`}
            onClick={() => setSortBy('newest')}
          >
            Newest first
          </Button>
        </div>
      </div>

      {/* Add comment */}
      {isAuthenticated ? (
        <div className="mb-6">
          <div className="flex gap-3">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
              alt="Your avatar"
              className="w-8 h-8 rounded-full flex-shrink-0"
            />
            <div className="flex-1">
              <Textarea
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="min-h-[60px] resize-none border-0 border-b-2 border-gray-200 rounded-none focus:border-gray-400 focus:ring-0"
              />
              {newComment && (
                <div className="flex justify-end gap-2 mt-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setNewComment('')}
                  >
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleSubmitComment}
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-4"
                  >
                    Comment
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg text-center">
          <p className="text-gray-600">Sign in to leave a comment</p>
        </div>
      )}

      {/* Comments list */}
      <div>
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600"></div>
            <span className="ml-2 text-gray-600">Loading comments...</span>
          </div>
        ) : comments.length > 0 ? (
          comments.map((comment) => (
            <Comment key={comment.id} comment={comment} />
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p>No comments yet. Be the first to comment!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentSection;