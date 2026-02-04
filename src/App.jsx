import React, { useState } from 'react';
import Header from './components/Header';
import VideoFeed from './components/VideoFeed';
import SensorPanel from './components/SensorPanel';
import MissionLog from './components/MissionLog';
import './App.css';

function App() {
  // Dummy data for sensors
  const [sensorData] = useState({
    airQuality: 125,
    temperature: 34,
    fireAlert: false, // Set to true to test fire alert
  });

  return (
    <div className="min-h-screen bg-cyber-black">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Video Feed - Takes 3/4 width on desktop */}
          <div className="lg:col-span-3 space-y-6">
            <VideoFeed />
            
            {/* Mission Log - Below video on desktop */}
            <div className="hidden lg:block">
              <MissionLog />
            </div>
          </div>

          {/* Sensor Panel - Right sidebar on desktop, stacked on mobile */}
          <div className="lg:col-span-1 space-y-6">
            <SensorPanel
              airQuality={sensorData.airQuality}
              temperature={sensorData.temperature}
              fireAlert={sensorData.fireAlert}
            />

            {/* Mission Log - Visible on mobile/tablet */}
            <div className="lg:hidden">
              <MissionLog />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-cyber-gray border-t-2 border-neon-green mt-8 py-4">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm font-mono">
            HAZMAT SCOUT v1.0.0 | ROBOTICS COMPETITION 2026 | STATUS: OPERATIONAL
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
