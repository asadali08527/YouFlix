import React, { useState } from 'react';
import { Search, Mic, Video, Bell, Menu, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useAuth } from '../context/AuthContext';
import VoiceSearchFallback from './VoiceSearchFallback';

const Header = ({ onMenuToggle, searchQuery, onSearchChange, onSearch, onSignInClick, onUploadClick, onStudioClick }) => {
  const [localSearch, setLocalSearch] = useState(searchQuery || '');
  const { user, isAuthenticated, signOut } = useAuth();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch(localSearch);
  };

  const handleSearchChange = (e) => {
    setLocalSearch(e.target.value);
    onSearchChange(e.target.value);
  };

  const handleVoiceResult = (transcript) => {
    setLocalSearch(transcript);
    onSearchChange(transcript);
    onSearch(transcript);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b h-14 flex items-center px-4 gap-4">
      {/* Left section */}
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="sm" 
          className="p-2 hover:bg-gray-100 rounded-full"
          onClick={onMenuToggle}
        >
          <Menu className="w-5 h-5" />
        </Button>
        <div className="flex items-center gap-1 cursor-pointer">
          <div className="w-8 h-8 bg-red-600 rounded-sm flex items-center justify-center">
            <div className="w-5 h-3 bg-white rounded-sm relative">
              <div className="absolute right-1 top-1 w-1.5 h-1 bg-red-600 rounded-sm"></div>
            </div>
          </div>
          <span className="text-xl font-normal tracking-tight text-black ml-1">
            YouTube
          </span>
        </div>
      </div>

      {/* Center section - Search */}
      <div className="flex-1 flex justify-center">
        <div className="flex items-center max-w-2xl w-full">
          <form onSubmit={handleSearchSubmit} className="flex w-full">
            <div className="flex-1 flex">
              <Input
                type="text"
                placeholder="Search"
                value={localSearch}
                onChange={handleSearchChange}
                className="rounded-l-full border-gray-300 border-r-0 h-10 px-4 focus:border-blue-500 focus:ring-0"
              />
              <Button
                type="submit"
                variant="outline"
                className="rounded-r-full border-gray-300 border-l-0 h-10 px-6 hover:bg-gray-50"
              >
                <Search className="w-5 h-5 text-gray-600" />
              </Button>
            </div>
          </form>
          <VoiceSearchFallback onVoiceResult={handleVoiceResult} />
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2">
        {isAuthenticated && (
          <>
            <Button 
              variant="ghost" 
              size="sm" 
              className="p-2 hover:bg-gray-100 rounded-full"
              onClick={onUploadClick}
              title="Create"
            >
              <Video className="w-5 h-5 text-gray-600" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2 hover:bg-gray-100 rounded-full">
              <Bell className="w-5 h-5 text-gray-600" />
            </Button>
            <div className="relative group">
              <Button variant="ghost" size="sm" className="p-1 hover:bg-gray-100 rounded-full">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full"
                />
              </Button>
              {/* Dropdown menu */}
              <div className="absolute right-0 top-full mt-2 w-64 bg-white border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="p-4 border-b">
                  <div className="flex items-center gap-3">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <div className="font-medium">{user.name}</div>
                      <div className="text-sm text-gray-600">{user.channelName}</div>
                    </div>
                  </div>
                </div>
                <div className="py-2">
                  <Button
                    variant="ghost"
                    className="w-full justify-start px-4 py-2 text-sm"
                    onClick={onStudioClick}
                  >
                    YouTube Studio
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start px-4 py-2 text-sm"
                    onClick={signOut}
                  >
                    Sign out
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
        {!isAuthenticated && (
          <Button 
            variant="outline" 
            className="text-blue-600 border-blue-600 hover:bg-blue-50 rounded-full px-4 h-9"
            onClick={onSignInClick}
          >
            Sign in
          </Button>
        )}
      </div>
    </header>
  );
};

export default Header;