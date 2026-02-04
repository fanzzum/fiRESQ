import React from 'react';
import { Wifi, Battery } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-cyber-gray border-b-2 border-neon-green shadow-lg">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Title */}
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-neon-green rounded-full animate-pulse"></div>
          <h1 className="text-2xl md:text-3xl font-bold text-neon-green font-mono tracking-wider">
            HAZMAT SCOUT
          </h1>
        </div>

        {/* Status Icons */}
        <div className="flex items-center space-x-6">
          {/* WiFi Status */}
          <div className="flex items-center space-x-2">
            <Wifi className="text-neon-blue w-5 h-5" />
            <span className="text-neon-blue text-sm font-mono hidden sm:inline">
              LINK: 98%
            </span>
          </div>

          {/* Battery Status */}
          <div className="flex items-center space-x-2">
            <Battery className="text-neon-green w-5 h-5" />
            <span className="text-neon-green text-sm font-mono hidden sm:inline">
              BAT: 84%
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
