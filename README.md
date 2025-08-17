# Voice Playground AI 🎵🤖

An AI-powered voice-reactive creative coding playground that combines real-time audio analysis with interactive visual programming. Create stunning audio-reactive visualizations, experiment with AI-enhanced templates, and unleash your creativity through voice and sound!

## ✨ Features

- **🎵 Real-time Audio Reactivity** - Connect your microphone and see visualizations respond to sound
- **🌊 Multiple Templates** - Pre-built templates including Audio Waves, Neural Networks, Sound Galaxy, and Audio Spectrum
- **🎮 Interactive Controls** - Real-time parameter adjustment with sliders
- **🤖 AI Assistance** - Get AI-powered code enhancements and suggestions
- **🎨 Live Code Editor** - Write and modify code in real-time
- **🌙 Dark/Light Themes** - Toggle between beautiful themes
- **📱 Responsive Design** - Works perfectly on desktop and mobile devices
- **💾 Export & Share** - Save your artwork and share projects with others

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ 
- Modern browser with Web Audio API support
- Microphone (optional, for audio reactivity)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd creative-coding-playground
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## 🎯 How to Use

### Getting Started

1. **Choose a Template** - Select from the available templates in the left sidebar
2. **Enable Audio** - Click the microphone button to enable audio reactivity
3. **Adjust Parameters** - Use the sliders to modify visualization behavior
4. **Write Code** - Modify the code in the right panel to create custom effects
5. **Export & Share** - Save your artwork or share your project

### Audio Setup

1. **Enable Microphone** - Click the microphone button and allow browser permissions
2. **Audio Processing** - The green audio button enables Web Audio API processing
3. **Real-time Reactivity** - Speak, play music, or make sounds to see the visualization respond

### Code Structure

Each template provides an `animate()` function that receives:
- `time` - Current timestamp
- `mouse` - Mouse position {x, y}
- `params` - Current parameter values
- `audioData` - Frequency domain audio data
- `timeData` - Time domain audio data
- `audioLevel` - Overall audio level (0-1)

### Example Code

```javascript
function animate(time, mouse, params, audioData, timeData, audioLevel) {
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  
  // Clear canvas
  ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
  ctx.fillRect(0, 0, width, height);
  
  // Create audio-reactive circle
  const size = 50 + audioLevel * 100;
  const hue = (time * 0.1) % 360;
  
  ctx.fillStyle = `hsl(${hue}, 70%, 60%)`;
  ctx.beginPath();
  ctx.arc(mouse.x, mouse.y, size, 0, Math.PI * 2);
  ctx.fill();
}
```

## 🎨 Templates

### 🌊 Audio Waves
Interactive wave visualization that responds to audio input with dynamic colors and particle effects.

### 🧠 Neural Network
Brain-inspired visualization with interconnected nodes that pulse and connect based on audio activity.

### 🌌 Sound Galaxy
Swirling galaxy simulation with gravitational effects influenced by audio frequencies.

### 📊 Audio Spectrum
Professional audio spectrum analyzer with 3D perspective effects and real-time frequency data.

## ⚙️ Parameters

- **Speed** - Animation speed multiplier
- **Amplitude** - Wave/effect intensity
- **Frequency** - Wave frequency and density
- **Color Shift** - Color palette rotation
- **Complexity** - Number of elements/iterations
- **Size** - Overall scale factor
- **Audio Sensitivity** - How much audio affects the visualization

## 🛠️ Development

### Project Structure

```
creative-coding-playground/
├── src/
│   ├── CreativeCodingPlayground.jsx  # Main component
│   ├── main.jsx                      # Entry point
│   └── index.css                     # Styles
├── public/                           # Static assets
├── package.json                      # Dependencies
├── vite.config.js                    # Build configuration
├── tailwind.config.js               # CSS framework config
└── README.md                        # This file
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues

### Adding New Templates

1. Add template definition to the `templates` object
2. Include a unique `name`, `description`, `icon`, and `code`
3. Ensure the code has an `animate()` function
4. Test with different audio inputs

## 🌐 Browser Support

- Chrome 66+
- Firefox 60+
- Safari 14+
- Edge 79+

**Note**: Web Audio API support is required for audio functionality.

## 📱 Mobile Support

The playground is fully responsive and works on mobile devices. Touch interactions are supported for parameter controls and canvas interaction.

## 🔧 Troubleshooting

### Audio Not Working
- Ensure microphone permissions are granted
- Check browser console for errors
- Verify Web Audio API support
- Try refreshing the page

### Performance Issues
- Reduce canvas size
- Lower complexity parameter
- Close other audio applications
- Use hardware acceleration if available

### Code Errors
- Check browser console for error messages
- Verify JavaScript syntax
- Ensure `animate()` function is defined
- Test with simpler code first

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Web Audio API for audio processing
- Canvas API for graphics rendering
- React for the user interface
- Tailwind CSS for styling
- Lucide React for icons

## 📞 Support

If you encounter any issues or have questions:
- Check the troubleshooting section
- Review browser console for errors
- Create an issue on GitHub
- Check browser compatibility

---

**Happy Coding! 🎨✨**
