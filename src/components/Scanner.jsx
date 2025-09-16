import React, { useState, useRef, useEffect } from 'react';
import { Camera, CheckCircle, X, MapPin, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Scanner = ({ onComplete }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scannedItem, setScannedItem] = useState(null);
  const [location, setLocation] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState('camera'); // camera, confirm, success
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const { addRecycleEvent } = useApp();

  // Mock recyclable items database
  const recyclableItems = [
    { name: 'Plastic Water Bottle', material: 'PET Plastic', reward: 15, co2Impact: 0.8 },
    { name: 'Aluminum Can', material: 'Aluminum', reward: 20, co2Impact: 1.2 },
    { name: 'Glass Bottle', material: 'Glass', reward: 25, co2Impact: 1.5 },
    { name: 'Cardboard Box', material: 'Cardboard', reward: 10, co2Impact: 0.6 },
    { name: 'Paper Cup', material: 'Paper', reward: 8, co2Impact: 0.4 },
    { name: 'Plastic Container', material: 'HDPE Plastic', reward: 12, co2Impact: 0.7 }
  ];

  useEffect(() => {
    // Get user location for verification
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => {
          console.warn('Location access denied:', error);
        }
      );
    }
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsScanning(true);
      }
    } catch (error) {
      console.error('Camera access denied:', error);
      alert('Camera access is required to scan items. Please allow camera permissions and try again.');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsScanning(false);
  };

  const captureImage = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    const context = canvas.getContext('2d');

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0);

    // Mock AI recognition - randomly select an item
    setIsProcessing(true);
    
    setTimeout(() => {
      const randomItem = recyclableItems[Math.floor(Math.random() * recyclableItems.length)];
      setScannedItem({
        ...randomItem,
        imageData: canvas.toDataURL('image/jpeg'),
        confidence: 0.85 + Math.random() * 0.15, // 85-100% confidence
        scanLocation: location
      });
      setIsProcessing(false);
      setStep('confirm');
      stopCamera();
    }, 2000);
  };

  const confirmRecycle = () => {
    if (scannedItem) {
      addRecycleEvent({
        itemName: scannedItem.name,
        materialType: scannedItem.material,
        reward: scannedItem.reward,
        co2Impact: scannedItem.co2Impact,
        scanLocation: scannedItem.scanLocation,
        imageData: scannedItem.imageData,
        confidence: scannedItem.confidence
      });
      setStep('success');
    }
  };

  const reset = () => {
    setScannedItem(null);
    setStep('camera');
    setIsProcessing(false);
  };

  const close = () => {
    stopCamera();
    onComplete();
  };

  if (step === 'success') {
    return (
      <div className="p-6 text-center max-w-md mx-auto">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-text-primary mb-4">Great Job!</h2>
        <p className="text-text-secondary mb-6">
          You've successfully recycled a <strong>{scannedItem?.name}</strong> and earned{' '}
          <strong className="text-green-600">{scannedItem?.reward} ECOx tokens</strong>!
        </p>
        <div className="bg-green-50 p-4 rounded-lg mb-6">
          <p className="text-sm text-green-800">
            🌍 You've saved <strong>{scannedItem?.co2Impact}kg CO₂</strong> from entering the atmosphere!
          </p>
        </div>
        <div className="space-y-3">
          <button onClick={reset} className="btn-secondary w-full">
            Scan Another Item
          </button>
          <button onClick={close} className="btn-primary w-full">
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (step === 'confirm' && scannedItem) {
    return (
      <div className="p-6 max-w-md mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Confirm Item</h2>
          <button onClick={reset} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="card mb-6">
          <img 
            src={scannedItem.imageData} 
            alt="Scanned item" 
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
          <div className="space-y-3">
            <div>
              <h3 className="font-semibold text-lg">{scannedItem.name}</h3>
              <p className="text-text-secondary">{scannedItem.material}</p>
            </div>
            <div className="flex justify-between items-center">
              <div className="text-sm">
                <span className="text-text-secondary">Confidence: </span>
                <span className="font-medium">{(scannedItem.confidence * 100).toFixed(1)}%</span>
              </div>
              <div className="text-sm">
                <span className="text-text-secondary">Reward: </span>
                <span className="font-medium text-green-600">+{scannedItem.reward} ECOx</span>
              </div>
            </div>
            {location && (
              <div className="flex items-center text-sm text-text-secondary">
                <MapPin className="w-4 h-4 mr-1" />
                Location verified
              </div>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <button onClick={confirmRecycle} className="btn-primary w-full">
            Confirm & Earn Tokens
          </button>
          <button onClick={reset} className="btn-secondary w-full">
            Scan Different Item
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Scan Recyclable Item</h2>
        <button onClick={close} className="p-2 hover:bg-gray-100 rounded-lg">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="card mb-6">
        {!isScanning ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Camera className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="font-semibold mb-2">Ready to Scan</h3>
            <p className="text-text-secondary text-sm mb-6">
              Point your camera at a recyclable item to get started
            </p>
            <button onClick={startCamera} className="btn-primary">
              Start Camera
            </button>
          </div>
        ) : (
          <div className="relative">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-64 object-cover rounded-lg"
            />
            <canvas ref={canvasRef} className="hidden" />
            
            {/* Scanning overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-48 border-2 border-white rounded-lg relative">
                <div className="absolute inset-0 border border-green-400 rounded-lg animate-pulse"></div>
                {isProcessing && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
                    <div className="text-white text-center">
                      <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2" />
                      <p className="text-sm">Analyzing...</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
              <button
                onClick={captureImage}
                disabled={isProcessing}
                className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform disabled:opacity-50"
              >
                {isProcessing ? (
                  <Loader2 className="w-8 h-8 animate-spin text-green-600" />
                ) : (
                  <Camera className="w-8 h-8 text-green-600" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-semibold text-sm mb-2">💡 Pro Tips:</h4>
        <ul className="text-sm text-text-secondary space-y-1">
          <li>• Ensure good lighting for best results</li>
          <li>• Clean items work better than dirty ones</li>
          <li>• Hold steady for clear image capture</li>
        </ul>
      </div>
    </div>
  );
};

export default Scanner;