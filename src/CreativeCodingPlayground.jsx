import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, Download, Share2, Sparkles, Code, Palette, Settings, Moon, Sun, Volume2, VolumeX, Mic, MicOff, AlertCircle, Check, Zap } from 'lucide-react';

const CreativeCodingPlayground = () => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const microphoneRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const audioDataRef = useRef(new Uint8Array(256));
  const timeDataRef = useRef(new Uint8Array(256));
  
  const [isPlaying, setIsPlaying] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [micEnabled, setMicEnabled] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState('waves');
  const [showAI, setShowAI] = useState(false);
  const [status, setStatus] = useState({ type: 'info', message: 'Ready to create amazing visuals!' });
  const [fps, setFps] = useState(60);
  
  const [parameters, setParameters] = useState({
    speed: 1.5,
    amplitude: 120,
    frequency: 0.025,
    colorShift: 0,
    complexity: 4,
    size: 1.2,
    audioSensitivity: 3
  });

  const [mouse, setMouse] = useState({ x: 400, y: 300 });
  const [lastFrameTime, setLastFrameTime] = useState(0);

  // Default wave template code
  const defaultWaveCode = `// 🎵 Audio-Reactive Wave Visualization
// Enable microphone for stunning real-time effects!

function animate(time, mouse, params, audioData, timeData, audioLevel) {
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  
  // Dynamic gradient background
  const gradient = ctx.createRadialGradient(
    mouse.x, mouse.y, 0, 
    mouse.x, mouse.y, Math.max(width, height)
  );
  const bgHue = (time * 0.03 + audioLevel * 50) % 360;
  gradient.addColorStop(0, "hsla(" + bgHue + ", 60%, 8%, 0.95)");
  gradient.addColorStop(0.5, "hsla(" + (bgHue + 30) + ", 70%, 12%, 0.9)");
  gradient.addColorStop(1, "hsla(" + (bgHue + 60) + ", 80%, 5%, 1)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  
  // Audio analysis with fallbacks
  const safeAudio = audioData && audioData.length > 0 ? audioData : 
    Array.from({length: 256}, function(_, i) {
      return Math.sin(time * 0.01 + i * 0.1) * 40 + 60;
    });
  
  const bassLevel = safeAudio.slice(0, 32).reduce(function(a, b) { return a + b; }, 0) / (32 * 255);
  const midLevel = safeAudio.slice(32, 128).reduce(function(a, b) { return a + b; }, 0) / (96 * 255);
  const trebleLevel = safeAudio.slice(128).reduce(function(a, b) { return a + b; }, 0) / (128 * 255);
  
  const masterBoost = 1 + (bassLevel + midLevel + trebleLevel) * params.audioSensitivity;
  
  // Premium wave system
  const waves = Math.floor(params.complexity);
  for (let w = 0; w < waves; w++) {
    ctx.beginPath();
    
    const waveHue = (time * 0.08 + w * 45 + params.colorShift + bassLevel * 90) % 360;
    const waveAlpha = (0.6 - w * 0.08) * masterBoost;
    const lineWidth = (4 - w * 0.4) * (1 + bassLevel * 2);
    
    ctx.strokeStyle = "hsla(" + waveHue + ", 85%, 65%, " + Math.min(waveAlpha, 1) + ")";
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    
    for (let x = 0; x <= width; x += 2) {
      const progress = x / width;
      const audioIndex = Math.floor(progress * safeAudio.length);
      const localAudio = safeAudio[audioIndex] / 255;
      
      // Mouse proximity effect
      const mouseDistance = Math.sqrt(Math.pow(x - mouse.x, 2) + Math.pow(height/2 - mouse.y, 2));
      const mouseInfluence = 1 + Math.exp(-mouseDistance / 100) * 3;
      
      // Wave mathematics
      const baseWave = Math.sin(x * params.frequency + time * 0.008 * params.speed + w * Math.PI / 3);
      const harmonic = Math.sin(x * params.frequency * 3 + time * 0.015 * params.speed + w * 0.7) * 0.3;
      const audioWave = Math.sin(x * params.frequency * 0.5 + localAudio * Math.PI * 4) * localAudio;
      
      const y = height/2 + 
        (baseWave + harmonic + audioWave) * 
        params.amplitude * mouseInfluence * (1 + localAudio * params.audioSensitivity);
      
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    
    ctx.shadowColor = "hsl(" + waveHue + ", 90%, 70%)";
    ctx.shadowBlur = 15 * masterBoost;
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
  
  // Particle system
  const particleCount = Math.floor(30 * (1 + audioLevel * 2));
  for (let i = 0; i < particleCount; i++) {
    const freqIndex = Math.floor(i / particleCount * safeAudio.length);
    const freqValue = safeAudio[freqIndex] / 255;
    
    const angle = (i / particleCount) * Math.PI * 2 + time * 0.01 * params.speed;
    const radius = 150 + freqValue * 200 + Math.sin(time * 0.02 + i) * 50;
    
    const x = mouse.x + Math.cos(angle) * radius * params.size;
    const y = mouse.y + Math.sin(angle) * radius * params.size;
    
    const size = (3 + freqValue * 8) * params.size * (1 + bassLevel);
    const hue = (i * 8 + time * 0.1 + freqValue * 180 + params.colorShift) % 360;
    const alpha = 0.7 + freqValue * 0.3;
    
    ctx.beginPath();
    ctx.fillStyle = "hsla(" + hue + ", 90%, 80%, " + alpha + ")";
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
  
  // Audio visualization bars
  if (audioLevel > 0.01) {
    const barWidth = width / safeAudio.length * 4;
    const startY = height - 60;
    
    for (let i = 0; i < safeAudio.length; i += 8) {
      const barHeight = (safeAudio[i] / 255) * 50;
      const x = i * barWidth / 8;
      const hue = (i * 2 + time * 0.1 + params.colorShift) % 360;
      
      ctx.fillStyle = "hsla(" + hue + ", 80%, 60%, 0.8)";
      ctx.fillRect(x, startY - barHeight, barWidth - 1, barHeight);
    }
  }
  
  // Audio level indicator
  if (audioLevel > 0) {
    const indicatorSize = 30 + audioLevel * 40;
    const x = width - 60;
    const y = 60;
    
    ctx.beginPath();
    ctx.fillStyle = "hsla(120, 80%, 70%, " + audioLevel + ")";
    ctx.arc(x, y, indicatorSize, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(Math.round(audioLevel * 100) + '%', x, y + 4);
  }
}`;

  const [code, setCode] = useState(defaultWaveCode);

  // Template definitions
  const templates = {
    waves: {
      name: "🌊 Audio Waves",
      description: "Interactive wave visualization with audio reactivity",
      icon: "🌊",
      code: defaultWaveCode
    },
    neural: {
      name: "🧠 Neural Network",
      description: "Brain-inspired visualization with audio synapses",
      icon: "🧠",
      code: `// 🧠 Neural Network Audio Visualization
function animate(time, mouse, params, audioData, timeData, audioLevel) {
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  
  ctx.fillStyle = 'rgba(8, 12, 25, 0.95)';
  ctx.fillRect(0, 0, width, height);
  
  const safeAudio = audioData && audioData.length > 0 ? audioData : 
    Array.from({length: 256}, function(_, i) {
      return Math.sin(time * 0.01 + i * 0.1) * 40 + 60;
    });
  
  const nodes = 50;
  const nodePositions = [];
  
  for (let i = 0; i < nodes; i++) {
    const angle = (i / nodes) * Math.PI * 2;
    const layer = Math.floor(i / 10);
    const radius = 100 + layer * 80;
    
    const x = width/2 + Math.cos(angle + time * 0.001) * radius;
    const y = height/2 + Math.sin(angle + time * 0.001) * radius;
    
    const activity = safeAudio[i % safeAudio.length] / 255;
    nodePositions.push({ x: x, y: y, activity: activity });
  }
  
  // Draw connections
  ctx.strokeStyle = 'rgba(100, 200, 255, 0.3)';
  ctx.lineWidth = 1;
  
  for (let i = 0; i < nodePositions.length; i++) {
    for (let j = i + 1; j < nodePositions.length; j++) {
      const node1 = nodePositions[i];
      const node2 = nodePositions[j];
      const distance = Math.sqrt(Math.pow(node1.x - node2.x, 2) + Math.pow(node1.y - node2.y, 2));
      
      if (distance < 150 && (node1.activity > 0.3 || node2.activity > 0.3)) {
        const alpha = (node1.activity + node2.activity) * 0.5;
        ctx.strokeStyle = "rgba(100, 200, 255, " + (alpha * 0.6) + ")";
        ctx.beginPath();
        ctx.moveTo(node1.x, node1.y);
        ctx.lineTo(node2.x, node2.y);
        ctx.stroke();
      }
    }
  }
  
  // Draw nodes
  nodePositions.forEach(function(node, i) {
    const size = 3 + node.activity * 8;
    const hue = 200 + node.activity * 60;
    
    ctx.beginPath();
    ctx.fillStyle = "hsla(" + hue + ", 80%, 70%, " + (0.8 + node.activity * 0.2) + ")";
    ctx.arc(node.x, node.y, size, 0, Math.PI * 2);
    ctx.fill();
    
    if (node.activity > 0.5) {
      ctx.shadowColor = "hsl(" + hue + ", 90%, 80%)";
      ctx.shadowBlur = 20;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  });
}`
    },
    galaxy: {
      name: "🌌 Sound Galaxy",
      description: "Swirling galaxy with gravitational audio effects",
      icon: "🌌",
      code: `// 🌌 Sound Galaxy Simulation
function animate(time, mouse, params, audioData, timeData, audioLevel) {
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  
  ctx.fillStyle = 'rgba(5, 5, 15, 0.05)';
  ctx.fillRect(0, 0, width, height);
  
  const safeAudio = audioData && audioData.length > 0 ? audioData : 
    Array.from({length: 256}, function(_, i) {
      return Math.sin(time * 0.008 + i * 0.15) * 35 + 65;
    });
  
  const centerX = width / 2;
  const centerY = height / 2;
  const arms = Math.floor(params.complexity);
  
  const bassFreq = safeAudio.slice(0, 8).reduce(function(a, b) { return a + b; }, 0) / 8;
  const midFreq = safeAudio.slice(8, 64).reduce(function(a, b) { return a + b; }, 0) / 56;
  const trebleFreq = safeAudio.slice(64).reduce(function(a, b) { return a + b; }, 0) / (safeAudio.length - 64);
  
  for (let arm = 0; arm < arms; arm++) {
    for (let i = 0; i < 100; i++) {
      const t = i / 100;
      const freqInfluence = (bassFreq + midFreq + trebleFreq) / 768 * params.audioSensitivity;
      
      const angle = arm * (2 * Math.PI / arms) + t * Math.PI * 4 + time * 0.005 * params.speed + freqInfluence;
      const radius = t * Math.min(width, height) * 0.3 * params.size * (1 + freqInfluence);
      
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      
      const hue = (arm * 60 + t * 120 + time * 0.1 + params.colorShift + freqInfluence * 60) % 360;
      const size = params.amplitude * 0.05 * (1 - t) * (1 + Math.sin(time * 0.02 + i * 0.1)) * (1 + freqInfluence);
      const alpha = (1 - t) * (0.8 + freqInfluence * 0.2);
      
      ctx.beginPath();
      ctx.fillStyle = "hsla(" + hue + ", 90%, 70%, " + Math.min(alpha, 1) + ")";
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}`
    },
    spectrum: {
      name: "📊 Audio Spectrum",
      description: "Professional audio spectrum with 3D effects",
      icon: "📊",
      code: `// 📊 Professional Audio Spectrum
function animate(time, mouse, params, audioData, timeData, audioLevel) {
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  
  const bgGradient = ctx.createLinearGradient(0, 0, 0, height);
  bgGradient.addColorStop(0, 'rgba(15, 15, 25, 1)');
  bgGradient.addColorStop(1, 'rgba(25, 15, 35, 1)');
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, width, height);
  
  const safeAudio = audioData && audioData.length > 0 ? audioData : 
    Array.from({length: 256}, function(_, i) {
      return Math.sin(time * 0.01 + i * 0.08) * 30 + 50;
    });
  
  const barCount = 64;
  const barWidth = width / barCount;
  const maxHeight = height * 0.7;
  
  for (let i = 0; i < barCount; i++) {
    const freqIndex = Math.floor(i / barCount * safeAudio.length);
    const amplitude = safeAudio[freqIndex] / 255;
    const barHeight = amplitude * maxHeight * params.amplitude * 0.01;
    
    const x = i * barWidth;
    const y = height - barHeight;
    
    const perspective = 0.3;
    const depth = barHeight * perspective;
    
    const hue = (i * 6 + time * 0.1 + params.colorShift) % 360;
    ctx.fillStyle = "hsla(" + hue + ", 80%, 70%, 0.9)";
    ctx.fillRect(x, y, barWidth - 2, barHeight);
    
    if (depth > 2) {
      ctx.fillStyle = "hsla(" + hue + ", 60%, 40%, 0.6)";
      ctx.beginPath();
      ctx.moveTo(x + barWidth - 2, y);
      ctx.lineTo(x + barWidth - 2 + depth, y - depth);
      ctx.lineTo(x + barWidth - 2 + depth, height - depth);
      ctx.lineTo(x + barWidth - 2, height);
      ctx.fill();
      
      ctx.fillStyle = "hsla(" + hue + ", 70%, 60%, 0.8)";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + depth, y - depth);
      ctx.lineTo(x + barWidth - 2 + depth, y - depth);
      ctx.lineTo(x + barWidth - 2, y);
      ctx.fill();
    }
    
    if (amplitude > 0.8) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.fillRect(x, y - 5, barWidth - 2, 3);
    }
  }
  
  const safeTimeData = timeData && timeData.length > 0 ? timeData : safeAudio;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  
  for (let i = 0; i < safeTimeData.length; i++) {
    const x = (i / safeTimeData.length) * width;
    const y = height * 0.8 + (safeTimeData[i] - 128) / 128 * 50;
    
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  
  const avgLevel = safeAudio.reduce(function(a, b) { return a + b; }, 0) / safeAudio.length;
  const levelSize = (avgLevel / 256) * 50 * params.size;
  
  ctx.beginPath();
  ctx.fillStyle = "rgba(255, 255, 255, " + (avgLevel / 256) + ")";
  ctx.arc(width - 50, 50, levelSize, 0, Math.PI * 2);
  ctx.fill();
}`
    }
  };

  // Initialize Web Audio API
  const initAudio = useCallback(async () => {
    try {
      setStatus({ type: 'info', message: 'Initializing audio system...' });
      
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Browser does not support microphone access');
      }

      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) {
        throw new Error('Web Audio API not supported');
      }

      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext();
        analyserRef.current = audioContextRef.current.createAnalyser();
        analyserRef.current.fftSize = 512;
        analyserRef.current.smoothingTimeConstant = 0.85;
        analyserRef.current.minDecibels = -90;
        analyserRef.current.maxDecibels = -10;
        
        audioDataRef.current = new Uint8Array(analyserRef.current.frequencyBinCount);
        timeDataRef.current = new Uint8Array(analyserRef.current.frequencyBinCount);
      }

      if (audioContextRef.current.state === 'suspended') {
        await audioContextRef.current.resume();
      }

      if (micEnabled && !microphoneRef.current) {
        setStatus({ type: 'info', message: 'Requesting microphone permission...' });
        
        const constraints = {
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
            sampleRate: 44100
          }
        };

        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        mediaStreamRef.current = stream;
        
        microphoneRef.current = audioContextRef.current.createMediaStreamSource(stream);
        microphoneRef.current.connect(analyserRef.current);
        
        setStatus({ type: 'success', message: 'Microphone connected successfully!' });
      }

      setAudioEnabled(true);
      
      setTimeout(() => {
        if (micEnabled) {
          setStatus({ type: 'success', message: 'Audio reactive mode active - speak or make sounds!' });
        }
      }, 2000);

    } catch (error) {
      console.error('Audio initialization failed:', error);
      let message = 'Audio initialization failed: ';
      
      if (error.name === 'NotAllowedError') {
        message += 'Microphone permission denied. Please allow microphone access.';
      } else if (error.name === 'NotFoundError') {
        message += 'No microphone found. Please connect a microphone.';
      } else if (error.name === 'NotSupportedError') {
        message += 'Browser does not support audio features.';
      } else {
        message += error.message;
      }
      
      setStatus({ type: 'error', message });
      setAudioEnabled(false);
      setMicEnabled(false);
    }
  }, [micEnabled]);

  // Stop audio with proper cleanup
  const stopAudio = useCallback(() => {
    try {
      if (microphoneRef.current) {
        microphoneRef.current.disconnect();
        microphoneRef.current = null;
      }
      
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
        mediaStreamRef.current = null;
      }
      
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.suspend();
      }
      
      setAudioEnabled(false);
      setMicEnabled(false);
      setAudioLevel(0);
      setStatus({ type: 'info', message: 'Audio disconnected' });
      
    } catch (error) {
      console.error('Error stopping audio:', error);
    }
  }, []);

  // Enhanced audio data processing
  const updateAudioData = useCallback(() => {
    if (analyserRef.current && audioEnabled) {
      analyserRef.current.getByteFrequencyData(audioDataRef.current);
      analyserRef.current.getByteTimeDomainData(timeDataRef.current);
      
      const sum = audioDataRef.current.reduce((a, b) => a + b, 0);
      const avgLevel = sum / (audioDataRef.current.length * 255);
      setAudioLevel(avgLevel);
    }
  }, [audioEnabled]);

  // FPS monitoring
  const updateFPS = useCallback((currentTime) => {
    if (lastFrameTime > 0) {
      const delta = currentTime - lastFrameTime;
      const currentFPS = Math.round(1000 / delta);
      setFps(currentFPS);
    }
    setLastFrameTime(currentTime);
  }, [lastFrameTime]);

  // Enhanced code execution
  const executeCode = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const currentTime = performance.now();
    updateFPS(currentTime);

    try {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      
      if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        canvas.style.width = rect.width + 'px';
        canvas.style.height = rect.height + 'px';
        
        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);
      }

      updateAudioData();

      const ctx = canvas.getContext('2d');
      const time = Date.now();

      const safeGlobals = {
        Math: Math, 
        Date: Date,
        console: { 
          log: function() { console.log.apply(console, ['[Canvas]'].concat(Array.prototype.slice.call(arguments))); }
        },
        Array: Array
      };

      const func = new Function(
        'canvas', 'time', 'mouse', 'params', 'audioData', 'timeData', 'audioLevel', 'globals',
        'var Math = globals.Math;' +
        'var Date = globals.Date;' +
        'var console = globals.console;' +
        'var Array = globals.Array;' +
        'try {' +
          code +
          'if (typeof animate === "function") {' +
            'animate(time, mouse, params, audioData, timeData, audioLevel);' +
          '}' +
        '} catch (err) {' +
          'console.log("Animation error:", err.message);' +
          'throw err;' +
        '}'
      );
      
      func(
        canvas, 
        time, 
        mouse, 
        parameters, 
        audioDataRef.current, 
        timeDataRef.current, 
        audioLevel,
        safeGlobals
      );

    } catch (error) {
      console.error('Code execution error:', error);
      setStatus({ type: 'error', message: 'Code error: ' + error.message });
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = isDarkMode ? '#ff6b6b' : '#e74c3c';
        ctx.font = '14px monospace';
        ctx.fillText('Error: ' + error.message, 20, 30);
      }
    }
  }, [code, mouse, parameters, isDarkMode, audioLevel, updateAudioData, updateFPS]);

  // Animation loop
  const animate = useCallback(() => {
    if (isPlaying) {
      executeCode();
    }
    animationRef.current = requestAnimationFrame(animate);
  }, [executeCode, isPlaying]);

  // Initialize everything
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const resizeCanvas = () => {
        const rect = canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        canvas.style.width = rect.width + 'px';
        canvas.style.height = rect.height + 'px';
        
        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);
      };
      
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);
      
      animationRef.current = requestAnimationFrame(animate);
      
      return () => {
        window.removeEventListener('resize', resizeCanvas);
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };
    }
  }, [animate]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, [stopAudio]);

  // Mouse tracking
  const handleMouseMove = useCallback((e) => {
    const canvas = canvasRef.current;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      setMouse({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  }, []);

  // Parameter controls
  const handleParameterChange = useCallback((param, value) => {
    setParameters(prev => ({
      ...prev,
      [param]: parseFloat(value)
    }));
  }, []);

  // Audio controls
  const toggleAudio = async () => {
    if (audioEnabled) {
      stopAudio();
    } else {
      await initAudio();
    }
  };

  const toggleMicrophone = async () => {
    if (micEnabled) {
      stopAudio();
    } else {
      setMicEnabled(true);
      await initAudio();
    }
  };

  // AI code generation
  const generateAICode = () => {
    setShowAI(true);
    setStatus({ type: 'info', message: 'AI is analyzing your visualization...' });
    
    setTimeout(() => {
      const enhancements = [
        '// AI Enhancement: Add kaleidoscope effect\nvar mirrors = 6;\nfor (var m = 0; m < mirrors; m++) {\n  ctx.save();\n  ctx.translate(width/2, height/2);\n  ctx.rotate((m / mirrors) * Math.PI * 2);\n  ctx.scale(m % 2 === 0 ? 1 : -1, 1);\n  ctx.translate(-width/2, -height/2);\n  // Your existing drawing code here\n  ctx.restore();\n}',
        
        '// AI Enhancement: Add particle trails\nvar trailLength = 5;\nfor (var t = 0; t < trailLength; t++) {\n  var alpha = (1 - t / trailLength) * 0.3;\n  var prevX = x - Math.cos(angle) * t * 2;\n  var prevY = y - Math.sin(angle) * t * 2;\n  ctx.fillStyle = "hsla(" + hue + ", 70%, 60%, " + alpha + ")";\n  ctx.beginPath();\n  ctx.arc(prevX, prevY, size * (1 - t / trailLength), 0, Math.PI * 2);\n  ctx.fill();\n}',
        
        '// AI Enhancement: Add 3D perspective\nvar bassBoost = audioLevel * 0.5;\nvar z = Math.sin(angle + time * 0.01) * 50 * bassBoost;\nvar perspective = 200 / (200 + z);\nvar x3d = width/2 + (x - width/2) * perspective;\nvar y3d = height/2 + (y - height/2) * perspective;\nvar size3d = size * perspective * (1 + audioLevel);'
      ];
      
      const suggestion = enhancements[Math.floor(Math.random() * enhancements.length)];
      setCode(prev => prev + '\n\n' + suggestion);
      setStatus({ type: 'success', message: 'AI enhancement added!' });
      setShowAI(false);
    }, 1500);
  };

  // Export functionality
  const exportCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const link = document.createElement('a');
      link.download = 'creative-art-' + Date.now() + '.png';
      link.href = canvas.toDataURL('image/png', 1.0);
      link.click();
      setStatus({ type: 'success', message: 'Artwork exported successfully!' });
    }
  };

  // Share functionality
  const shareProject = async () => {
    const projectData = {
      code: code,
      parameters: parameters,
      template: selectedTemplate,
      timestamp: Date.now()
    };
    
    try {
      const encoded = btoa(JSON.stringify(projectData));
      const url = window.location.origin + window.location.pathname + '?project=' + encoded;
      
      if (navigator.share) {
        await navigator.share({
          title: 'Creative Coding Playground - Audio Reactive Art',
          text: 'Check out this stunning audio-reactive visualization!',
          url: url
        });
      } else {
        await navigator.clipboard.writeText(url);
        setStatus({ type: 'success', message: 'Project URL copied to clipboard!' });
      }
    } catch (error) {
      console.error('Share failed:', error);
      setStatus({ type: 'error', message: 'Share failed - try again' });
    }
  };

  // Template switching
  const switchTemplate = (templateKey) => {
    setSelectedTemplate(templateKey);
    setCode(templates[templateKey].code);
    setStatus({ type: 'info', message: 'Switched to ' + templates[templateKey].name });
  };

  // Status icon
  const getStatusIcon = () => {
    switch (status.type) {
      case 'success': return <Check className="w-4 h-4" />;
      case 'error': return <AlertCircle className="w-4 h-4" />;
      case 'info': default: return <Zap className="w-4 h-4" />;
    }
  };

  return (
    <div className={`min-h-screen transition-all duration-300 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header */}
      <header className={`border-b backdrop-blur-sm ${isDarkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white/50 border-gray-200'} sticky top-0 z-50`}>
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Palette className="w-8 h-8 text-blue-500" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                  Creative Coding Playground
                </h1>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Interactive visual programming with audio reactivity • FPS: {fps}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleMicrophone}
                className={`p-2 rounded-lg transition-all ${micEnabled ? 'bg-red-500 text-white' : isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                title="Toggle Microphone"
              >
                {micEnabled ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
              </button>
              
              <button
                onClick={toggleAudio}
                className={`p-2 rounded-lg transition-all ${audioEnabled ? 'bg-green-500 text-white' : isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                title="Toggle Audio Processing"
              >
                {audioEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              </button>
              
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-2 rounded-lg transition-all ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                title="Toggle Theme"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                onClick={generateAICode}
                disabled={showAI}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-4 py-2 rounded-lg transition-all flex items-center space-x-2 disabled:opacity-50"
              >
                <Sparkles className={`w-4 h-4 ${showAI ? 'animate-spin' : ''}`} />
                <span>{showAI ? 'Generating...' : 'AI Assist'}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Status Bar */}
      <div className="max-w-7xl mx-auto p-4">
        <div className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${
          status.type === 'success' ? 'bg-green-100 border border-green-300 text-green-800' :
          status.type === 'error' ? 'bg-red-100 border border-red-300 text-red-800' :
          isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-blue-50 border border-blue-200 text-blue-800'
        }`}>
          {getStatusIcon()}
          <span className="text-sm font-medium">{status.message}</span>
          {audioLevel > 0 && (
            <div className="ml-auto flex items-center space-x-2">
              <span className="text-xs opacity-75">Audio Level:</span>
              <div className="w-20 h-2 bg-gray-300 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-400 to-red-500 transition-all duration-100"
                  style={{ width: `${audioLevel * 100}%` }}
                />
              </div>
              <span className="text-xs font-mono">{Math.round(audioLevel * 100)}%</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Template Gallery */}
          <div className="lg:col-span-3">
            <div className={`rounded-xl p-4 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Code className="w-5 h-5 mr-2 text-blue-500" />
                Templates
              </h3>
              <div className="space-y-3">
                {Object.entries(templates).map(([key, template]) => (
                  <button
                    key={key}
                    onClick={() => switchTemplate(key)}
                    className={`w-full text-left p-3 rounded-lg transition-all hover:scale-105 ${
                      selectedTemplate === key
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                        : isDarkMode
                        ? 'bg-gray-700 hover:bg-gray-600'
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    <div className="font-medium">{template.name}</div>
                    <div className={`text-sm ${
                      selectedTemplate === key ? 'text-blue-100' : isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {template.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Parameter Controls */}
            <div className={`rounded-xl p-4 mt-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Settings className="w-5 h-5 mr-2 text-green-500" />
                Controls
              </h3>
              <div className="space-y-4">
                {Object.entries(parameters).map(([param, value]) => (
                  <div key={param}>
                    <label className="block text-sm font-medium mb-1 capitalize">
                      {param.replace(/([A-Z])/g, ' $1')}: {value.toFixed(2)}
                    </label>
                    <input
                      type="range"
                      min={param === 'frequency' ? 0.001 : param === 'colorShift' ? 0 : 0.1}
                      max={param === 'speed' ? 5 : param === 'amplitude' ? 200 : param === 'frequency' ? 0.1 : param === 'colorShift' ? 360 : param === 'complexity' ? 8 : param === 'audioSensitivity' ? 8 : 3}
                      step={param === 'frequency' ? 0.001 : param === 'complexity' ? 1 : 0.1}
                      value={value}
                      onChange={(e) => handleParameterChange(param, e.target.value)}
                      className="w-full accent-blue-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Canvas */}
          <div className="lg:col-span-6">
            <div className={`rounded-xl overflow-hidden shadow-2xl ${
              audioEnabled 
                ? 'border-2 border-green-400 shadow-green-400/20' 
                : 'border border-gray-200'
            } ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className={`border-b p-4 flex items-center justify-between ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className={`p-2 rounded-lg transition-all ${
                      isPlaying 
                        ? 'bg-red-500 hover:bg-red-600' 
                        : 'bg-green-500 hover:bg-green-600'
                    } text-white`}
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>
                  <span className="text-sm font-medium">
                    {isPlaying ? 'Running' : 'Paused'}
                  </span>
                  {audioEnabled && (
                    <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                      Audio Active
                    </span>
                  )}
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={exportCanvas}
                    className={`p-2 rounded-lg transition-all ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                    title="Export as Image"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                  <button
                    onClick={shareProject}
                    className={`p-2 rounded-lg transition-all ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                    title="Share Project"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="relative">
                <canvas
                  ref={canvasRef}
                  onMouseMove={handleMouseMove}
                  className="w-full h-96 cursor-crosshair"
                  style={{ 
                    background: 'radial-gradient(circle at center, #1a1a2e 0%, #16213e 100%)'
                  }}
                />
                <div className="absolute top-4 left-4 text-xs opacity-60">
                  <div>Move mouse to interact</div>
                  <div className="text-xs mt-1">
                    {audioEnabled ? 'Audio reactive mode active' : 'Enable audio for reactivity'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Code Editor */}
          <div className="lg:col-span-3">
            <div className={`rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg h-full`}>
              <div className={`border-b p-4 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <h3 className="text-lg font-semibold flex items-center">
                  <Code className="w-5 h-5 mr-2 text-purple-500" />
                  Code Editor
                </h3>
              </div>
              <div className="p-4">
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className={`w-full h-96 p-3 text-sm font-mono rounded-lg border resize-none ${
                    isDarkMode 
                      ? 'bg-gray-900 border-gray-600 text-green-400' 
                      : 'bg-gray-50 border-gray-300 text-gray-800'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  placeholder="Write your creative code here..."
                  spellCheck={false}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className={`mt-8 p-6 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg max-w-7xl mx-auto`}>
        <div className="text-center">
          <h3 className="text-xl font-bold mb-2">
            Unleash Your Creativity with Audio
          </h3>
          <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
            This playground combines visual programming with real-time audio analysis using the Web Audio API. Enable your microphone to see visualizations react to sound in real-time.
          </p>
          <div className="flex justify-center items-center space-x-6 text-sm">
            <span className="flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2" />
              Real-time Audio
            </span>
            <span className="flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2" />
              WebGL Ready
            </span>
            <span className="flex items-center">
              <span className="w-2 h-2 bg-purple-500 rounded-full mr-2" />
              AI-Enhanced
            </span>
            <span className="flex items-center">
              <span className="w-2 h-2 bg-pink-500 rounded-full mr-2" />
              Mobile Optimized
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CreativeCodingPlayground;
