import React, { useEffect, useRef, useState } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as cocoSsd from '@tensorflow-models/coco-ssd';
import { AlertTriangle } from 'lucide-react';

const VideoFeed = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [model, setModel] = useState(null);
  const [isHumanDetected, setIsHumanDetected] = useState(false);
  const [detectionConfidence, setDetectionConfidence] = useState(0);
  const detectionIntervalRef = useRef(null);

  // Load TensorFlow.js model on mount
  useEffect(() => {
    const loadModel = async () => {
      try {
        console.log('Loading COCO-SSD model...');
        await tf.ready();
        const loadedModel = await cocoSsd.load();
        setModel(loadedModel);
        console.log('Model loaded successfully');
      } catch (error) {
        console.error('Error loading model:', error);
      }
    };

    loadModel();

    return () => {
      if (detectionIntervalRef.current) {
        clearInterval(detectionIntervalRef.current);
      }
    };
  }, []);

  // Start detection when model is loaded
  useEffect(() => {
    if (model && videoRef.current) {
      startDetection();
    }

    return () => {
      if (detectionIntervalRef.current) {
        clearInterval(detectionIntervalRef.current);
      }
    };
  }, [model]);

  const startDetection = () => {
    if (detectionIntervalRef.current) {
      clearInterval(detectionIntervalRef.current);
    }

    detectionIntervalRef.current = setInterval(async () => {
      if (model && videoRef.current && canvasRef.current) {
        await detectObjects();
      }
    }, 500); // Run detection every 500ms
  };

  const detectObjects = async () => {
    try {
      const predictions = await model.detect(videoRef.current);
      
      // Clear previous drawings
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let humanFound = false;
      let maxConfidence = 0;

      predictions.forEach((prediction) => {
        if (prediction.class === 'person' && prediction.score > 0.6) {
          humanFound = true;
          maxConfidence = Math.max(maxConfidence, prediction.score);

          // Draw red bounding box
          const [x, y, width, height] = prediction.bbox;
          ctx.strokeStyle = '#ff003c';
          ctx.lineWidth = 3;
          ctx.strokeRect(x, y, width, height);

          // Draw label
          ctx.fillStyle = '#ff003c';
          ctx.fillRect(x, y - 25, width, 25);
          ctx.fillStyle = '#ffffff';
          ctx.font = '16px Courier New';
          ctx.fillText(
            `HUMAN: ${Math.round(prediction.score * 100)}%`,
            x + 5,
            y - 7
          );
        }
      });

      setIsHumanDetected(humanFound);
      setDetectionConfidence(maxConfidence);
    } catch (error) {
      console.error('Detection error:', error);
    }
  };

  return (
    <div className="relative bg-cyber-black border-2 border-neon-green rounded-lg overflow-hidden shadow-2xl">
      {/* Video Container */}
      <div className="relative aspect-video">
        {/* Placeholder Image/Video */}
        <img
          ref={videoRef}
          src="https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800&h=600&fit=crop"
          alt="Drone Feed"
          className="w-full h-full object-cover"
          crossOrigin="anonymous"
          onLoad={() => {
            if (canvasRef.current && videoRef.current) {
              canvasRef.current.width = videoRef.current.width;
              canvasRef.current.height = videoRef.current.height;
            }
          }}
        />

        {/* Detection Canvas Overlay */}
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-full pointer-events-none"
        />

        {/* HUD Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Corner Brackets */}
          <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-neon-green"></div>
          <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-neon-green"></div>
          <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-neon-green"></div>
          <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-neon-green"></div>

          {/* Crosshair */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 border border-neon-blue opacity-70">
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-neon-blue"></div>
              <div className="absolute left-1/2 top-0 w-[1px] h-full bg-neon-blue"></div>
            </div>
          </div>

          {/* REC Indicator */}
          <div className="absolute top-4 left-4 flex items-center space-x-2">
            <div className="w-3 h-3 bg-neon-red rounded-full animate-pulse"></div>
            <span className="text-neon-red font-mono text-sm font-bold">REC: ON</span>
          </div>

          {/* Status Info */}
          <div className="absolute top-4 right-4 bg-cyber-black bg-opacity-80 px-3 py-2 border border-neon-green">
            <p className="text-neon-green font-mono text-xs">
              {model ? 'AI: ACTIVE' : 'AI: LOADING...'}
            </p>
          </div>
        </div>

        {/* MASSIVE HUMAN DETECTED WARNING */}
        {isHumanDetected && (
          <div className="absolute inset-0 bg-neon-red bg-opacity-20 border-4 border-neon-red animate-pulse">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
              <AlertTriangle className="w-24 h-24 text-neon-red mx-auto mb-4 animate-bounce" />
              <h2 className="text-5xl font-bold text-neon-red font-mono mb-2">
                ⚠ HUMAN DETECTED ⚠
              </h2>
              <p className="text-2xl text-white font-mono">
                CONFIDENCE: {Math.round(detectionConfidence * 100)}%
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Info Bar */}
      <div className="bg-cyber-gray px-4 py-2 border-t-2 border-neon-green">
        <div className="flex justify-between items-center text-xs font-mono">
          <span className="text-gray-400">CAM-01 | 1920x1080</span>
          <span className="text-neon-blue">STREAM: ACTIVE</span>
        </div>
      </div>
    </div>
  );
};

export default VideoFeed;
