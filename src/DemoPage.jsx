import React, { useState } from 'react';
import CreativeCodingPlayground from './CreativeCodingPlayground';

const DemoPage = () => {
  const [activeTab, setActiveTab] = useState('playground');
  const [showInstructions, setShowInstructions] = useState(true);

  const tabs = [
    { id: 'playground', name: '🎨 Playground', icon: '🎨' },
    { id: 'examples', name: '📚 Examples', icon: '📚' },
    { id: 'features', name: '✨ Features', icon: '✨' },
    { id: 'docs', name: '📖 Documentation', icon: '📖' }
  ];

  const examples = [
    {
      title: 'Simple Circle',
      description: 'Basic animated circle that follows the mouse',
      code: `function animate(time, mouse, params, audioData, timeData, audioLevel) {
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  
  // Clear with fade effect
  ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
  ctx.fillRect(0, 0, width, height);
  
  // Audio-reactive circle
  const size = 30 + audioLevel * 100;
  const hue = (time * 0.1) % 360;
  
  ctx.fillStyle = \`hsl(\${hue}, 70%, 60%)\`;
  ctx.beginPath();
  ctx.arc(mouse.x, mouse.y, size, 0, Math.PI * 2);
  ctx.fill();
}`
    },
    {
      title: 'Audio Waves',
      description: 'Smooth waves that respond to audio input',
      code: `function animate(time, mouse, params, audioData, timeData, audioLevel) {
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  
  ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
  ctx.fillRect(0, 0, width, height);
  
  const waves = 3;
  for (let w = 0; w < waves; w++) {
    ctx.beginPath();
    ctx.strokeStyle = \`hsl(\${(time * 0.05 + w * 60) % 360}, 80%, 60%)\`;
    ctx.lineWidth = 3;
    
    for (let x = 0; x <= width; x += 5) {
      const y = height/2 + 
        Math.sin(x * 0.01 + time * 0.005 + w) * 
        (50 + audioLevel * 100);
      
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}`
    },
    {
      title: 'Particle System',
      description: 'Dynamic particles that react to audio',
      code: `function animate(time, mouse, params, audioData, timeData, audioLevel) {
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  
  ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
  ctx.fillRect(0, 0, width, height);
  
  const particles = 50;
  for (let i = 0; i < particles; i++) {
    const angle = (i / particles) * Math.PI * 2 + time * 0.01;
    const radius = 100 + audioLevel * 200;
    
    const x = width/2 + Math.cos(angle) * radius;
    const y = height/2 + Math.sin(angle) * radius;
    
    const size = 3 + audioLevel * 10;
    const hue = (i * 7 + time * 0.1) % 360;
    
    ctx.fillStyle = \`hsl(\${hue}, 80%, 60%)\`;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
}`
    }
  ];

  const features = [
    {
      icon: '🎵',
      title: 'Real-time Audio',
      description: 'Connect your microphone and see visualizations respond to sound in real-time using the Web Audio API.'
    },
    {
      icon: '🎮',
      title: 'Interactive Controls',
      description: 'Adjust parameters on the fly with intuitive sliders for speed, amplitude, frequency, and more.'
    },
    {
      icon: '🌊',
      title: 'Multiple Templates',
      description: 'Choose from pre-built templates including waves, neural networks, galaxies, and spectrum analyzers.'
    },
    {
      icon: '✏️',
      title: 'Live Code Editor',
      description: 'Write and modify code in real-time with instant visual feedback and syntax highlighting.'
    },
    {
      icon: '🤖',
      title: 'AI Assistance',
      description: 'Get AI-powered code enhancements and suggestions to improve your visualizations.'
    },
    {
      icon: '💾',
      title: 'Export & Share',
      description: 'Save your artwork as high-quality images and share projects through generated URLs.'
    },
    {
      icon: '🌙',
      title: 'Theme Support',
      description: 'Toggle between beautiful dark and light themes for comfortable coding in any environment.'
    },
    {
      icon: '📱',
      title: 'Mobile Optimized',
      description: 'Fully responsive design that works perfectly on desktop, tablet, and mobile devices.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white">
      {/* Header */}
      <header className="border-b border-white/20 backdrop-blur-sm sticky top-0 z-50 bg-black/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="text-4xl">🎨</div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Creative Coding Playground
                </h1>
                <p className="text-sm text-blue-200">
                  Interactive audio-reactive visualizations
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowInstructions(!showInstructions)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                {showInstructions ? 'Hide Help' : 'Show Help'}
              </button>
              
              <a
                href="https://github.com/rajshah9305/voiceplaygroundai"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Instructions Banner */}
      {showInstructions && (
        <div className="bg-blue-900/50 border-b border-blue-500/50">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">💡</span>
                <div>
                  <p className="font-medium">Getting Started:</p>
                  <p className="text-sm text-blue-200">
                    1. Enable your microphone 2. Choose a template 3. Adjust parameters 4. Write custom code
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowInstructions(false)}
                className="text-blue-300 hover:text-white"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="border-b border-white/20 bg-black/20">
        <div className="container mx-auto px-4">
          <nav className="flex space-x-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 rounded-t-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-white/20 text-white border-b-2 border-blue-400'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {activeTab === 'playground' && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">🎨 Interactive Playground</h2>
              <p className="text-xl text-blue-200">
                Create stunning audio-reactive visualizations in real-time
              </p>
            </div>
            <CreativeCodingPlayground />
          </div>
        )}

        {activeTab === 'examples' && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">📚 Code Examples</h2>
              <p className="text-xl text-blue-200">
                Learn from these examples and modify them to create your own visualizations
              </p>
            </div>
            
            <div className="grid gap-6">
              {examples.map((example, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                  <h3 className="text-xl font-bold mb-2">{example.title}</h3>
                  <p className="text-gray-300 mb-4">{example.description}</p>
                  <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-sm text-green-400">
                    <code>{example.code}</code>
                  </pre>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'features' && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">✨ Features</h2>
              <p className="text-xl text-blue-200">
                Everything you need to create amazing audio-reactive art
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 hover:bg-white/20 transition-all">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-300">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'docs' && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">📖 Documentation</h2>
              <p className="text-xl text-blue-200">
                Learn how to use the playground and create your own visualizations
              </p>
            </div>
            
            <div className="grid gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <h3 className="text-xl font-bold mb-4">🚀 Quick Start</h3>
                <ol className="list-decimal list-inside space-y-2 text-gray-300">
                  <li>Enable your microphone by clicking the microphone button</li>
                  <li>Choose a template from the left sidebar</li>
                  <li>Adjust parameters using the sliders</li>
                  <li>Modify the code in the right panel</li>
                  <li>Export your artwork or share your project</li>
                </ol>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <h3 className="text-xl font-bold mb-4">📝 Code Structure</h3>
                <p className="text-gray-300 mb-4">
                  Each visualization is defined by an <code className="bg-gray-800 px-2 py-1 rounded">animate()</code> function that receives:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li><strong>time:</strong> Current timestamp for animation</li>
                  <li><strong>mouse:</strong> Mouse position {x, y}</li>
                  <li><strong>params:</strong> Current parameter values</li>
                  <li><strong>audioData:</strong> Frequency domain audio data</li>
                  <li><strong>timeData:</strong> Time domain audio data</li>
                  <li><strong>audioLevel:</strong> Overall audio level (0-1)</li>
                </ul>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <h3 className="text-xl font-bold mb-4">🎯 Tips & Tricks</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li>Use <code className="bg-gray-800 px-2 py-1 rounded">audioLevel</code> to make elements pulse with sound</li>
                  <li>Access <code className="bg-gray-800 px-2 py-1 rounded">audioData[i]</code> for specific frequency responses</li>
                  <li>Use <code className="bg-gray-800 px-2 py-1 rounded">mouse.x</code> and <code className="bg-gray-800 px-2 py-1 rounded">mouse.y</code> for interactive effects</li>
                  <li>Experiment with different color schemes using HSL values</li>
                  <li>Use the AI Assist feature for code suggestions</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-white/20 bg-black/30 mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-gray-400 mb-4">
              Built with React, Web Audio API, and Canvas
            </p>
            <div className="flex justify-center space-x-6 text-sm">
              <span className="text-gray-500">Made with ❤️ for creative coders</span>
              <span className="text-gray-500">•</span>
              <span className="text-gray-500">Open Source</span>
              <span className="text-gray-500">•</span>
              <span className="text-gray-500">MIT License</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DemoPage;
