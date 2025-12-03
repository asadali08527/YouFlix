import React from 'react';
import { 
  Home, 
  Zap, 
  Users, 
  User, 
  History, 
  ShoppingBag, 
  Music, 
  Radio, 
  Gamepad2, 
  Newspaper, 
  Trophy, 
  GraduationCap, 
  Shirt 
} from 'lucide-react';
import { Button } from './ui/button';

const Sidebar = ({ isOpen, currentPage, onPageChange }) => {
  const mainItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'shorts', label: 'Shorts', icon: Zap },
    { id: 'subscriptions', label: 'Subscriptions', icon: Users },
  ];

  const youItems = [
    { id: 'history', label: 'History', icon: History },
  ];

  const exploreItems = [
    { id: 'shopping', label: 'Shopping', icon: ShoppingBag },
    { id: 'music', label: 'Music', icon: Music },
    { id: 'live', label: 'Live', icon: Radio },
    { id: 'gaming', label: 'Gaming', icon: Gamepad2 },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'sports', label: 'Sports', icon: Trophy },
    { id: 'courses', label: 'Courses', icon: GraduationCap },
    { id: 'fashion', label: 'Fashion & Beauty', icon: Shirt },
  ];

  const renderMenuItem = (item) => (
    <Button
      key={item.id}
      variant="ghost"
      className={`w-full justify-start h-10 px-3 text-sm font-normal hover:bg-gray-100 ${
        currentPage === item.id ? 'bg-gray-100' : ''
      }`}
      onClick={() => onPageChange(item.id)}
    >
      <item.icon className="w-6 h-6 mr-3" />
      {item.label}
    </Button>
  );

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => onPageChange(currentPage)}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        fixed top-14 left-0 bottom-0 w-60 bg-white z-40 transform transition-transform duration-300 ease-in-out overflow-y-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="py-3">
          {/* Main section */}
          <div className="px-3 mb-3">
            {mainItems.map(renderMenuItem)}
          </div>

          <hr className="my-3 border-gray-200" />

          {/* You section */}
          <div className="px-3 mb-3">
            <div className="flex items-center px-3 py-2">
              <User className="w-6 h-6 mr-3" />
              <span className="text-sm font-medium">You</span>
            </div>
            {youItems.map(renderMenuItem)}
            <div className="px-3 py-2">
              <p className="text-sm text-gray-600">
                Sign in to like videos, comment, and subscribe.
              </p>
              <Button variant="outline" className="text-blue-600 border-blue-600 hover:bg-blue-50 rounded-full mt-2 h-8 px-3 text-sm">
                Sign in
              </Button>
            </div>
          </div>

          <hr className="my-3 border-gray-200" />

          {/* Explore section */}
          <div className="px-3">
            <div className="px-3 py-2">
              <span className="text-sm font-medium">Explore</span>
            </div>
            {exploreItems.map(renderMenuItem)}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;