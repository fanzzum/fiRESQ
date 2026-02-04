import React, { useEffect, useRef, useState } from 'react';
import { Terminal } from 'lucide-react';

const MissionLog = ({ logs: externalLogs }) => {
  const logContainerRef = useRef(null);
  const [internalLogs, setInternalLogs] = useState([
    { time: '09:45:12', type: 'SYS', message: 'System initialized' },
    { time: '09:45:15', type: 'NET', message: 'Connected to control station' },
    { time: '09:45:18', type: 'CAM', message: 'Video feed active' },
    { time: '09:45:22', type: 'AI', message: 'TensorFlow.js model loaded' },
    { time: '09:45:25', type: 'SNS', message: 'All sensors online' },
    { time: '09:45:30', type: 'NAV', message: 'GPS lock acquired' },
    { time: '09:45:35', type: 'SYS', message: 'Mission ready' },
  ]);

  // Use external logs if provided, otherwise use internal
  const logs = externalLogs || internalLogs;

  // Auto-scroll to bottom when new logs are added
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Simulate new logs every few seconds (only if using internal logs)
  useEffect(() => {
    if (!externalLogs) {
      const messages = [
        'Scanning area sector A-3',
        'Temperature spike detected',
        'Human presence algorithm active',
        'Object classification in progress',
        'Environmental data logged',
        'Navigation waypoint reached',
        'Battery level optimal',
        'Signal strength excellent',
      ];

      const interval = setInterval(() => {
        const now = new Date();
        const time = now.toTimeString().split(' ')[0];
        const types = ['SYS', 'AI', 'SNS', 'NAV', 'CAM'];
        const randomType = types[Math.floor(Math.random() * types.length)];
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];

        setInternalLogs((prev) => [
          ...prev,
          { time, type: randomType, message: randomMessage },
        ]);
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [externalLogs]);

  const getTypeColor = (type) => {
    switch (type) {
      case 'SYS':
        return 'text-neon-green';
      case 'NET':
        return 'text-neon-blue';
      case 'CAM':
        return 'text-yellow-500';
      case 'AI':
        return 'text-purple-400';
      case 'SNS':
        return 'text-cyan-400';
      case 'NAV':
        return 'text-blue-400';
      case 'ALERT':
        return 'text-neon-red';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <div className="bg-cyber-gray border-2 border-neon-green rounded-lg shadow-lg h-full flex flex-col">
      {/* Header */}
      <div className="bg-cyber-black border-b-2 border-neon-green px-4 py-3 flex items-center space-x-2">
        <Terminal className="text-neon-green w-5 h-5" />
        <h3 className="text-neon-green font-mono font-bold">MISSION LOG</h3>
        <div className="ml-auto w-2 h-2 bg-neon-green rounded-full animate-pulse"></div>
      </div>

      {/* Log Container */}
      <div
        ref={logContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-2 max-h-96 min-h-[300px]"
      >
        {logs.map((log, index) => (
          <div
            key={index}
            className="font-mono text-sm flex space-x-3 hover:bg-cyber-black hover:bg-opacity-50 px-2 py-1 rounded transition-colors"
          >
            <span className="text-gray-500">[{log.time}]</span>
            <span className={`font-bold ${getTypeColor(log.type)}`}>
              {log.type}:
            </span>
            <span className="text-gray-300">{log.message}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="bg-cyber-black border-t border-gray-700 px-4 py-2">
        <p className="text-xs text-gray-500 font-mono">
          {logs.length} entries | Last update: {logs[logs.length - 1]?.time || 'N/A'}
        </p>
      </div>
    </div>
  );
};

export default MissionLog;
