import React, { useState, useRef } from 'react';
import { Camera, CheckCircle, XCircle, Loader, MapPin, Bluetooth } from 'lucide-react';

export function ScanPage() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [location, setLocation] = useState(null);
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);

  const startCamera = async () => {
    try {
      setError(null);
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setError('Camera access denied. Please use file upload instead.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy
          });
        },
        (error) => {
          console.log('Location access denied');
        }
      );
    }
  };

  const mockAIRecognition = async (imageData) => {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock AI results
    const mockResults = [
      { type: 'Plastic Bottle', material: 'PET Plastic', confidence: 95, reward: 15.5 },
      { type: 'Aluminum Can', material: 'Aluminum', confidence: 92, reward: 12.0 },
      { type: 'Glass Bottle', material: 'Glass', confidence: 88, reward: 18.5 },
      { type: 'Cardboard Box', material: 'Cardboard', confidence: 90, reward: 8.5 }
    ];
    
    return mockResults[Math.floor(Math.random() * mockResults.length)];
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setScanning(true);
    setError(null);
    getLocation();

    try {
      // Create a preview URL for the image
      const imageUrl = URL.createObjectURL(file);
      
      // Simulate AI processing
      const recognition = await mockAIRecognition(imageUrl);
      
      setResult({
        ...recognition,
        imageUrl,
        timestamp: new Date().toISOString(),
        location: location
      });
    } catch (err) {
      setError('Failed to process image. Please try again.');
    } finally {
      setScanning(false);
    }
  };

  const capturePhoto = async () => {
    if (!videoRef.current) return;

    setScanning(true);
    setError(null);
    getLocation();

    try {
      // Create canvas to capture frame
      const canvas = document.createElement('canvas');
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0);
      
      const imageUrl = canvas.toDataURL('image/jpeg');
      
      // Simulate AI processing
      const recognition = await mockAIRecognition(imageUrl);
      
      setResult({
        ...recognition,
        imageUrl,
        timestamp: new Date().toISOString(),
        location: location
      });
      
      stopCamera();
    } catch (err) {
      setError('Failed to capture image. Please try again.');
    } finally {
      setScanning(false);
    }
  };

  const confirmRecycling = () => {
    // In real app, this would submit to blockchain
    alert('Recycling confirmed! ECOx tokens have been added to your wallet.');
    setResult(null);
  };

  const rejectResult = () => {
    setResult(null);
    setError(null);
  };

  const resetScan = () => {
    setResult(null);
    setError(null);
    setScanning(false);
    stopCamera();
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:ml-72">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-eco-text-primary mb-2">
          Scan Recyclable Item
        </h1>
        <p className="text-eco-text-secondary">
          Use your camera or upload a photo to identify and verify recyclable items
        </p>
      </div>

      {!result && !scanning && !stream && (
        <div className="eco-card p-8 text-center">
          <div className="mb-6">
            <div className="w-24 h-24 bg-eco-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Camera className="w-12 h-12 text-eco-primary" />
            </div>
            <h2 className="text-lg font-semibold text-eco-text-primary mb-2">
              Ready to Scan
            </h2>
            <p className="text-eco-text-secondary">
              Choose how you'd like to capture your recyclable item
            </p>
          </div>

          <div className="space-y-4">
            <button 
              onClick={startCamera}
              className="w-full eco-button-primary py-4"
            >
              <div className="flex items-center justify-center space-x-2">
                <Camera className="w-5 h-5" />
                <span>Use Camera</span>
              </div>
            </button>

            <button 
              onClick={() => fileInputRef.current?.click()}
              className="w-full eco-button-secondary py-4"
            >
              <div className="flex items-center justify-center space-x-2">
                <span>Upload Photo</span>
              </div>
            </button>
          </div>

          <input 
            ref={fileInputRef}
            type="file" 
            accept="image/*" 
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      )}

      {stream && !result && (
        <div className="eco-card p-4">
          <div className="relative">
            <video 
              ref={videoRef}
              autoPlay 
              playsInline
              className="w-full rounded-eco-md"
            />
            <div className="absolute inset-0 border-4 border-eco-primary border-dashed rounded-eco-md pointer-events-none"></div>
          </div>
          
          <div className="flex space-x-4 mt-4">
            <button 
              onClick={capturePhoto}
              className="flex-1 eco-button-primary py-3"
            >
              Capture Photo
            </button>
            <button 
              onClick={stopCamera}
              className="eco-button-secondary px-6 py-3"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {scanning && (
        <div className="eco-card p-8 text-center">
          <div className="mb-6">
            <Loader className="w-12 h-12 text-eco-primary animate-spin mx-auto mb-4" />
            <h2 className="text-lg font-semibold text-eco-text-primary mb-2">
              Analyzing Image...
            </h2>
            <p className="text-eco-text-secondary">
              Our AI is identifying your recyclable item
            </p>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-eco-primary h-2 rounded-full animate-pulse" style={{ width: '70%' }}></div>
          </div>
        </div>
      )}

      {result && (
        <div className="space-y-6">
          <div className="eco-card p-6">
            <div className="flex items-center space-x-2 mb-4">
              <CheckCircle className="w-6 h-6 text-green-500" />
              <h2 className="text-lg font-semibold text-eco-text-primary">
                Item Identified
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <img 
                  src={result.imageUrl} 
                  alt="Scanned item"
                  className="w-full h-48 object-cover rounded-eco-md"
                />
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-eco-text-primary">{result.type}</h3>
                  <p className="text-eco-text-secondary">Material: {result.material}</p>
                  <p className="text-eco-text-secondary">Confidence: {result.confidence}%</p>
                </div>

                <div className="bg-eco-primary bg-opacity-10 p-4 rounded-eco-md">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-eco-text-primary">Reward</span>
                    <span className="text-xl font-bold text-eco-primary">
                      +{result.reward} ECOx
                    </span>
                  </div>
                </div>

                {location && (
                  <div className="flex items-center space-x-2 text-sm text-eco-text-secondary">
                    <MapPin className="w-4 h-4" />
                    <span>Location verified</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="eco-card p-6">
            <h3 className="font-semibold text-eco-text-primary mb-4">
              Verification Options
            </h3>
            
            <div className="space-y-4">
              <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-eco-md hover:bg-gray-50">
                <div className="flex items-center space-x-3">
                  <Bluetooth className="w-5 h-5 text-eco-accent" />
                  <div className="text-left">
                    <p className="font-medium text-eco-text-primary">Smart Bin Verification</p>
                    <p className="text-sm text-eco-text-secondary">Connect to nearby recycling bin</p>
                  </div>
                </div>
                <span className="text-eco-primary font-medium">+50% Bonus</span>
              </button>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={confirmRecycling}
                  className="eco-button-primary py-3"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <CheckCircle className="w-5 h-5" />
                    <span>Confirm Recycling</span>
                  </div>
                </button>
                
                <button 
                  onClick={rejectResult}
                  className="eco-button-secondary py-3"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <XCircle className="w-5 h-5" />
                    <span>Not Correct</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="eco-card p-6 border-l-4 border-red-500">
          <div className="flex items-center space-x-2 mb-2">
            <XCircle className="w-5 h-5 text-red-500" />
            <h3 className="font-semibold text-red-800">Error</h3>
          </div>
          <p className="text-red-700 mb-4">{error}</p>
          <button 
            onClick={resetScan}
            className="eco-button-secondary"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}