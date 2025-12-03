import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import VideoGrid from './components/VideoGrid';
import VideoPlayer from './components/VideoPlayer';
import SignInModal from './components/SignInModal';
import UploadModal from './components/UploadModal';
import ShortsPage from './pages/ShortsPage';
import SubscriptionsPage from './pages/SubscriptionsPage';
import HistoryPage from './pages/HistoryPage';
import ExplorePage from './pages/ExplorePage';
import StudioPage from './pages/StudioPage';
import { videoAPI, searchAPI } from './services/api';
import { Toaster } from './components/ui/toaster';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showStudio, setShowStudio] = useState(false);
  const [loading, setLoading] = useState(false);

  // Load videos based on current page and search query
  useEffect(() => {
    const loadVideos = async () => {
      if (currentPage === 'home' && !searchQuery) {
        setLoading(true);
        try {
          const videosData = await videoAPI.getVideos({ limit: 20 });
          // If API returns empty, use fallback videos
          if (Array.isArray(videosData) && videosData.length > 0) {
            setVideos(videosData);
          } else {
            // Fallback videos for home page
            setVideos([
              {
                id: 'fallback1',
                title: 'Building a React App from Scratch - Complete Tutorial',
                thumbnail_url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop',
                creator_name: 'Code Academy',
                creator_avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=36&h=36&fit=crop&crop=face',
                view_count: 1234567,
                created_at: '2024-07-15T00:00:00Z',
                duration: 1260,
                video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
              },
              {
                id: 'fallback2',
                title: 'JavaScript ES6 Features You Should Know',
                thumbnail_url: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=225&fit=crop',
                creator_name: 'JavaScript Mastery',
                creator_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=36&h=36&fit=crop&crop=face',
                view_count: 892345,
                created_at: '2024-07-10T00:00:00Z',
                duration: 890,
                video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
              },
              {
                id: 'fallback3',
                title: 'Python Data Science Complete Course 2024',
                thumbnail_url: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=225&fit=crop',
                creator_name: 'Data Science Hub',
                creator_avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=36&h=36&fit=crop&crop=face',
                view_count: 3456789,
                created_at: '2024-07-01T00:00:00Z',
                duration: 4800,
                video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
              }
            ]);
          }
        } catch (error) {
          console.error('Error loading videos:', error);
          // Always show fallback videos on error
          setVideos([
            {
              id: 'fallback1',
              title: 'Building a React App from Scratch - Complete Tutorial',
              thumbnail_url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop',
              creator_name: 'Code Academy',
              creator_avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=36&h=36&fit=crop&crop=face',
              view_count: 1234567,
              created_at: '2024-07-15T00:00:00Z',
              duration: 1260,
              video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
            }
          ]);
        } finally {
          setLoading(false);
        }
      } else if (searchQuery) {
        setLoading(true);
        try {
          // Add search to history if user is authenticated
          const token = localStorage.getItem('access_token');
          if (token) {
            try {
              await searchAPI.addToSearchHistory(searchQuery);
            } catch (error) {
              console.error('Error saving search history:', error);
            }
          }

          // Search for videos
          const searchResults = await videoAPI.searchVideos({ q: searchQuery, limit: 20 });
          setVideos(searchResults.videos || []);
        } catch (error) {
          console.error('Error searching videos:', error);
          setVideos([]);
        } finally {
          setLoading(false);
        }
      } else {
        setVideos([]);
      }
    };

    loadVideos();
  }, [searchQuery, currentPage]);

  const handleMenuToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setSidebarOpen(false);
    setSelectedVideo(null);
    
    // Clear videos when changing pages (except home)
    if (page !== 'home') {
      setVideos([]);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage('search');
    setSelectedVideo(null);
  };

  const handleVideoClick = (video) => {
    setSelectedVideo(video);
  };

  const handleBackToHome = () => {
    setSelectedVideo(null);
  };

  const handleSignInClick = () => {
    setShowSignInModal(true);
  };

  const handleUploadClick = () => {
    setShowUploadModal(true);
  };

  const handleStudioClick = () => {
    setShowStudio(true);
    setCurrentPage('studio');
    setSelectedVideo(null);
  };

  const renderMainContent = () => {
    if (selectedVideo) {
      return <VideoPlayer video={selectedVideo} onBack={handleBackToHome} />;
    }

    if (showStudio) {
      return <StudioPage onUploadClick={handleUploadClick} />;
    }

    switch (currentPage) {
      case 'shorts':
        return <ShortsPage />;
      case 'subscriptions':
        return <SubscriptionsPage onVideoClick={handleVideoClick} />;
      case 'history':
        return <HistoryPage onVideoClick={handleVideoClick} />;
      case 'shopping':
      case 'music':
      case 'live':
      case 'gaming':
      case 'news':
      case 'sports':
      case 'courses':
      case 'fashion':
        return <ExplorePage category={currentPage} onVideoClick={handleVideoClick} />;
      case 'home':
      case 'search':
      default:
        return (
          <VideoGrid
            videos={videos}
            onVideoClick={handleVideoClick}
            searchQuery={searchQuery}
            loading={loading}
          />
        );
    }
  };

  return (
    <AuthProvider>
      <div className="App bg-white min-h-screen">
        <BrowserRouter>
          <Header
            onMenuToggle={handleMenuToggle}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSearch={handleSearch}
            onSignInClick={handleSignInClick}
            onUploadClick={handleUploadClick}
            onStudioClick={handleStudioClick}
          />
          
          <Sidebar
            isOpen={sidebarOpen}
            currentPage={currentPage}
            onPageChange={(page) => {
              handlePageChange(page);
              setShowStudio(false);
            }}
          />

          <main className={`pt-14 transition-all duration-300 ${
            showStudio ? '' : (sidebarOpen ? 'lg:ml-60' : 'lg:ml-60')
          }`}>
            {renderMainContent()}
          </main>

          {/* Modals */}
          <SignInModal
            isOpen={showSignInModal}
            onClose={() => setShowSignInModal(false)}
          />
          
          <UploadModal
            isOpen={showUploadModal}
            onClose={() => setShowUploadModal(false)}
          />
        </BrowserRouter>
        
        {/* Toast notifications */}
        <Toaster />
      </div>
    </AuthProvider>
  );
}

export default App;