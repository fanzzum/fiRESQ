import React from 'react';
import { Wind, Thermometer, Flame } from 'lucide-react';

const SensorPanel = ({ airQuality = 125, temperature = 34, fireAlert = false }) => {
  // Calculate progress bar percentage (example max values)
  const airQualityPercent = Math.min((airQuality / 500) * 100, 100);
  const temperaturePercent = Math.min((temperature / 100) * 100, 100);

  // Determine color based on values
  const getAirQualityColor = (value) => {
    if (value < 50) return 'bg-neon-green';
    if (value < 150) return 'bg-yellow-500';
    return 'bg-neon-red';
  };

  const getTempColor = (value) => {
    if (value < 25) return 'bg-neon-blue';
    if (value < 40) return 'bg-yellow-500';
    return 'bg-neon-red';
  };

  return (
    <div className="space-y-4">
      {/* Air Quality Card */}
      <div className="bg-cyber-gray border-2 border-neon-blue rounded-lg p-4 shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Wind className="text-neon-blue w-6 h-6" />
            <h3 className="text-neon-blue font-mono font-bold">AIR QUALITY</h3>
          </div>
          <span className="text-white text-2xl font-mono font-bold">{airQuality}</span>
        </div>
        
        <div className="mb-2">
          <div className="flex justify-between text-xs text-gray-400 font-mono mb-1">
            <span>PPM</span>
            <span>{Math.round(airQualityPercent)}%</span>
          </div>
          <div className="w-full bg-cyber-black rounded-full h-3 border border-gray-600">
            <div
              className={`h-full rounded-full transition-all duration-300 ${getAirQualityColor(airQuality)}`}
              style={{ width: `${airQualityPercent}%` }}
            ></div>
          </div>
        </div>

        <p className="text-xs text-gray-400 font-mono mt-2">
          {airQuality < 50 ? '✓ SAFE' : airQuality < 150 ? '⚠ MODERATE' : '✗ HAZARDOUS'}
        </p>
      </div>

      {/* Temperature Card */}
      <div className="bg-cyber-gray border-2 border-yellow-500 rounded-lg p-4 shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Thermometer className="text-yellow-500 w-6 h-6" />
            <h3 className="text-yellow-500 font-mono font-bold">TEMPERATURE</h3>
          </div>
          <span className="text-white text-2xl font-mono font-bold">{temperature}°C</span>
        </div>
        
        <div className="mb-2">
          <div className="flex justify-between text-xs text-gray-400 font-mono mb-1">
            <span>CELSIUS</span>
            <span>{Math.round(temperaturePercent)}%</span>
          </div>
          <div className="w-full bg-cyber-black rounded-full h-3 border border-gray-600">
            <div
              className={`h-full rounded-full transition-all duration-300 ${getTempColor(temperature)}`}
              style={{ width: `${temperaturePercent}%` }}
            ></div>
          </div>
        </div>

        <p className="text-xs text-gray-400 font-mono mt-2">
          {temperature < 25 ? '✓ NORMAL' : temperature < 40 ? '⚠ ELEVATED' : '✗ CRITICAL'}
        </p>
      </div>

      {/* Fire Alert Card - Conditional */}
      {fireAlert && (
        <div className="bg-neon-red bg-opacity-20 border-2 border-neon-red rounded-lg p-4 shadow-lg animate-pulse">
          <div className="flex items-center space-x-3">
            <Flame className="text-neon-red w-8 h-8 animate-bounce" />
            <div>
              <h3 className="text-neon-red font-mono font-bold text-lg">FIRE DETECTED</h3>
              <p className="text-white text-sm font-mono">IMMEDIATE ACTION REQUIRED</p>
            </div>
          </div>
        </div>
      )}

      {/* Additional Info */}
      <div className="bg-cyber-gray border border-gray-600 rounded-lg p-3">
        <h4 className="text-neon-green font-mono text-sm font-bold mb-2">SENSOR STATUS</h4>
        <div className="space-y-1 text-xs font-mono">
          <div className="flex justify-between">
            <span className="text-gray-400">CO2 Sensor:</span>
            <span className="text-neon-green">ONLINE</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Thermal Cam:</span>
            <span className="text-neon-green">ONLINE</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Gas Detector:</span>
            <span className="text-neon-green">ONLINE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SensorPanel;
