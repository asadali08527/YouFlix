import React, { useState, useEffect } from 'react';
import { Mic, MicOff, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { useToast } from '../hooks/use-toast';

const VoiceSearch = ({ onVoiceResult }) => {
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [isSupported, setIsSupported] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Check if browser supports speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      setIsSupported(true);
      const recognitionInstance = new SpeechRecognition();
      
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = 'en-US';

      recognitionInstance.onstart = () => {
        console.log('Voice recognition started');
        setIsListening(true);
        toast({
          title: "Listening...",
          description: "Speak now to search",
          duration: 2000,
        });
      };

      recognitionInstance.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        console.log('Voice recognition result:', transcript);
        onVoiceResult(transcript);
        setIsListening(false);
        toast({
          title: "Voice search completed",
          description: `Searched for: "${transcript}"`,
          duration: 3000,
        });
      };

      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        
        let errorMessage = 'Voice search failed';
        switch (event.error) {
          case 'not-allowed':
            errorMessage = 'Microphone permission denied. Please allow microphone access.';
            break;
          case 'no-speech':
            errorMessage = 'No speech detected. Please try again.';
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
        
        toast({
          title: "Voice search error",
          description: errorMessage,
          variant: "destructive",
          duration: 4000,
        });
      };

      recognitionInstance.onend = () => {
        console.log('Voice recognition ended');
        setIsListening(false);
      };

      setRecognition(recognitionInstance);
    } else {
      setIsSupported(false);
      console.warn('Speech Recognition API not supported');
    }
  }, [onVoiceResult, toast]);

  const toggleListening = async () => {
    if (!isSupported) {
      toast({
        title: "Not supported",
        description: "Voice search is not supported in your browser. Try Chrome or Edge.",
        variant: "destructive",
        duration: 4000,
      });
      return;
    }

    if (!recognition) {
      toast({
        title: "Error",
        description: "Voice recognition not initialized",
        variant: "destructive",
        duration: 3000,
      });
      return;
    }

    try {
      if (isListening) {
        recognition.stop();
        toast({
          title: "Stopped listening",
          description: "Voice search cancelled",
          duration: 2000,
        });
      } else {
        // Request microphone permission first
        try {
          await navigator.mediaDevices.getUserMedia({ audio: true });
          recognition.start();
        } catch (permissionError) {
          console.error('Microphone permission error:', permissionError);
          toast({
            title: "Permission required",
            description: "Please allow microphone access to use voice search",
            variant: "destructive",
            duration: 4000,
          });
        }
      }
    } catch (error) {
      console.error('Voice search error:', error);
      setIsListening(false);
      toast({
        title: "Error",
        description: "Failed to start voice search",
        variant: "destructive",
        duration: 3000,
      });
    }
  };

  if (!isSupported) {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleListening}
        className="p-2 rounded-full hover:bg-gray-100 opacity-50 cursor-not-allowed"
        title="Voice search not supported in this browser"
      >
        <AlertCircle className="w-5 h-5 text-gray-400" />
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleListening}
      className={`ml-2 p-2 rounded-full transition-colors ${
        isListening 
          ? 'bg-red-100 hover:bg-red-200 text-red-600 animate-pulse' 
          : 'hover:bg-gray-100 text-gray-600'
      }`}
      title={isListening ? 'Stop listening (click to cancel)' : 'Search with your voice'}
    >
      {isListening ? (
        <MicOff className="w-5 h-5" />
      ) : (
        <Mic className="w-5 h-5" />
      )}
    </Button>
  );
};

export default VoiceSearch;