import React, { useState } from 'react';
import { Mic, MicOff, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

const VoiceSearchFallback = ({ onVoiceResult }) => {
  const [isListening, setIsListening] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [transcript, setTranscript] = useState('');

  const startVoiceSearch = () => {
    // Check if browser supports speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      alert('Voice search is not supported in your browser. Please use a modern browser like Chrome or Edge.');
      return;
    }

    setShowModal(true);
    setIsListening(true);
    setTranscript('');

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      console.log('Voice recognition started');
      setTranscript('Listening... Speak now!');
    };

    recognition.onresult = (event) => {
      const result = event.results[0][0].transcript;
      console.log('Voice recognition result:', result);
      setTranscript(`You said: "${result}"`);
      
      setTimeout(() => {
        onVoiceResult(result);
        setShowModal(false);
        setIsListening(false);
      }, 1500);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      let errorMessage = 'Voice search failed';
      
      switch (event.error) {
        case 'not-allowed':
          errorMessage = 'Microphone permission denied. Please allow microphone access and try again.';
          break;
        case 'no-speech':
          errorMessage = 'No speech detected. Please speak clearly and try again.';
          break;
        case 'network':
          errorMessage = 'Network error. Please check your connection.';
          break;
        case 'audio-capture':
          errorMessage = 'No microphone found. Please check your device.';
          break;
        default:
          errorMessage = `Voice search error: ${event.error}`;
      }
      
      setTranscript(`Error: ${errorMessage}`);
      setIsListening(false);
      
      setTimeout(() => {
        setShowModal(false);
      }, 3000);
    };

    recognition.onend = () => {
      console.log('Voice recognition ended');
      setIsListening(false);
    };

    // Request microphone permission and start
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(() => {
        recognition.start();
      })
      .catch((error) => {
        console.error('Microphone permission error:', error);
        setTranscript('Error: Please allow microphone access to use voice search');
        setIsListening(false);
        setTimeout(() => {
          setShowModal(false);
        }, 3000);
      });
  };

  const stopListening = () => {
    setIsListening(false);
    setShowModal(false);
  };

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        onClick={startVoiceSearch}
        className="ml-2 p-2 rounded-full hover:bg-gray-100 text-gray-600"
        title="Search with your voice"
      >
        <Mic className="w-5 h-5" />
      </Button>

      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">Voice Search</DialogTitle>
          </DialogHeader>
          
          <div className="flex flex-col items-center py-6">
            <div className={`p-4 rounded-full mb-4 ${
              isListening ? 'bg-red-100' : 'bg-gray-100'
            }`}>
              {isListening ? (
                <MicOff className="w-8 h-8 text-red-600 animate-pulse" />
              ) : (
                <Mic className="w-8 h-8 text-gray-600" />
              )}
            </div>
            
            <p className="text-center text-gray-700 mb-4">
              {transcript || 'Click to start voice search'}
            </p>
            
            {isListening ? (
              <Button onClick={stopListening} variant="outline">
                Stop Listening
              </Button>
            ) : (
              <Button onClick={() => setShowModal(false)} variant="outline">
                Close
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default VoiceSearchFallback;