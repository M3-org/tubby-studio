# 🎭 VRM Studio

**A comprehensive web-based VRM model viewer and animation converter**

VRM Studio is a powerful, browser-based tool for viewing VRM models, extracting detailed information, and converting various animation formats to VRMA. Built with Three.js and modern web technologies, it provides a professional-grade solution for VRM content creators and developers.

![VRM Studio Interface](https://via.placeholder.com/800x400/667eea/ffffff?text=VRM+Studio+Interface)

## ✨ Features

### 🎯 VRM Model Viewer
- **High-Quality Rendering**: Professional-grade 3D rendering with multiple lighting setups
- **Interactive Controls**: Orbit around, zoom, and examine your VRM models in detail
- **Multiple Background Options**: Gradient, studio, transparent, and solid color backgrounds
- **Lighting Presets**: Studio, outdoor, soft, and dramatic lighting configurations
- **Visual Options**: Wireframe mode, grid display, and auto-rotation
- **Screenshot Export**: Capture high-quality images of your VRM models

### 🔄 Animation Converter
- **Multiple Format Support**: Convert BVH, FBX, GLB, and VMD animations to VRMA
- **Real-time Preview**: Preview animations on your VRM model before conversion
- **Conversion Options**: Optimize keyframes, compress rotations, and adjust quality
- **Quality Control**: Customizable compression settings from 50% to 100%
- **Batch Processing**: Handle multiple animation files efficiently

### 📊 Model Information Extractor
- **Comprehensive Metadata**: Extract title, author, version, and contact information
- **Technical Details**: View mesh count, materials, textures, polygons, and bone structure
- **Usage Rights**: Display licensing and usage permission information
- **Expression Analysis**: List all available facial expressions and blend shapes
- **Spring Bone Data**: Analyze physics simulation components

### 🎨 Professional UI/UX
- **Modern Design**: Clean, intuitive interface with smooth animations
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark/Light Themes**: Elegant color schemes for different preferences
- **Toast Notifications**: Real-time feedback for all operations
- **Progress Indicators**: Visual feedback for loading and conversion processes

## 🚀 Getting Started

### Prerequisites
- Modern web browser with WebGL support (Chrome, Firefox, Safari, Edge)
- Node.js (for local development)
- Python 3.x (for simple HTTP server)

### Installation

1. **Clone or download** this repository
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   # Option 1: Python HTTP server (recommended)
   python -m http.server 8000
   
   # Option 2: npm scripts
   npm run start  # Python server
   npm run dev    # Live server with auto-reload
   npm run serve  # Static file server
   ```
4. **Open your browser** and navigate to `http://localhost:8000`

### Usage

1. **Load a VRM Model**: 
   - Drag and drop a `.vrm` file onto the viewer
   - Or click the upload area to browse for files

2. **Explore the Model**:
   - Use mouse/touch to orbit around the model
   - Adjust lighting and background settings
   - Toggle visual options like wireframe and grid

3. **Convert Animations**:
   - Switch to the Animation Converter tab
   - Upload animation files (BVH, FBX, GLB, VMD)
   - Adjust quality settings
   - Preview the animation
   - Convert to VRMA format and download

4. **View Model Information**:
   - Switch to the Model Info tab
   - Browse detailed technical specifications
   - Check licensing and usage rights

## 🎛️ Controls & Features

### Viewer Controls
| Control | Description |
|---------|-------------|
| **Left Mouse** | Rotate camera around model |
| **Right Mouse** | Pan camera |
| **Mouse Wheel** | Zoom in/out |
| **Auto Rotate** | Automatically rotate the model |
| **Grid** | Show/hide ground grid |
| **Wireframe** | Toggle wireframe display mode |

### Supported File Formats

#### VRM Models
- `.vrm` - VRM 0.x and 1.0 models

#### Animation Formats
- `.bvh` - BioVision Hierarchy (fully supported)
- `.glb/.gltf` - glTF with animations (fully supported)
- `.fbx` - Autodesk FBX (coming soon)
- `.vmd` - Vocaloid Motion Data (coming soon)

#### Export Formats
- `.vrma` - VRM Animation format
- `.png` - Screenshot images
- `.gltf` - glTF export (coming soon)

## 🛠️ Technical Implementation

### Architecture
- **Frontend**: Modern ES6+ JavaScript with Three.js WebGL rendering
- **Module System**: ES6 modules with local npm packages
- **Rendering Engine**: Three.js with VRM extension support
- **File Processing**: Client-side parsing for multiple animation formats
- **UI Framework**: Custom CSS with responsive design

### Key Dependencies
- **Three.js**: 3D graphics library for WebGL rendering
- **@pixiv/three-vrm**: Official VRM format support for Three.js
- **OrbitControls**: Camera interaction controls
- **GLTFLoader**: 3D model loading capabilities

### Supported Formats
- **Input**: VRM models, BVH/FBX/GLB/VMD animations
- **Output**: VRMA animations, PNG screenshots, glTF exports

## 📁 Project Structure
```
vrm-studio/
├── index.html          # Main application HTML
├── script.js           # Core application logic (~1200 lines)
├── styles.css          # Complete styling and responsive design
├── package.json        # npm dependencies and scripts
├── README.md           # This documentation
├── DEMO.md             # Step-by-step usage guide
└── node_modules/       # Local dependencies (Three.js, VRM library)
```

## 🎨 Customization

### Adding New Lighting Presets
```javascript
setupCustomLighting() {
    // Remove existing lights
    this.scene.children.filter(child => child.isLight).forEach(light => {
        this.scene.remove(light);
    });
    
    // Add your custom lights
    const customLight = new THREE.DirectionalLight(0xffffff, 1.0);
    customLight.position.set(x, y, z);
    this.scene.add(customLight);
}
```

### Extending Animation Support
```javascript
async parseCustomFormat(file) {
    // Implement your custom animation parser
    const data = await file.arrayBuffer();
    // Parse and return animation data
    return {
        type: 'custom',
        data: parsedData,
        duration: animationDuration
    };
}
```

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Bug Reports**: Open an issue with detailed reproduction steps
2. **Feature Requests**: Suggest new features or improvements
3. **Code Contributions**: Fork, develop, and submit pull requests
4. **Documentation**: Help improve this README and code comments
5. **Testing**: Test with different VRM models and animation files

### Development Setup
1. Fork this repository
2. Make your changes
3. Test thoroughly with various VRM and animation files
4. Submit a pull request with a clear description

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **[@pixiv/three-vrm](https://github.com/pixiv/three-vrm)** - VRM support for Three.js
- **[Three.js](https://threejs.org/)** - 3D graphics library
- **[VRM Consortium](https://vrm.dev/)** - VRM specification and standards
- **FontAwesome** - Icons used throughout the interface
- **Inter Font** - Beautiful typography

## 🔗 Related Resources

- [VRM Specification](https://vrm.dev/en/vrm_spec/)
- [VRMA Animation Format](https://github.com/vrm-c/vrm-specification/tree/master/specification/VRMC_vrm_animation-1.0)
- [Three.js Documentation](https://threejs.org/docs/)
- [BVH File Format](https://research.cs.wisc.edu/graphics/Courses/cs-838-1999/Jeff/BVH.html)

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/your-username/vrm-studio/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-username/vrm-studio/discussions)
- **Documentation**: This README and inline code comments

---

**Made with ❤️ for the VRM community**

*VRM Studio - Bringing VRM models and animations to life in your browser*

## 🌐 Browser Compatibility

- **Chrome**: Full support (recommended)
- **Firefox**: Full support
- **Safari**: Full support (macOS/iOS)
- **Edge**: Full support

**Requirements**: WebGL 1.0+, ES6 module support

## 🔧 Development

### Local Development
```bash
# Install dependencies
npm install

# Start development server with auto-reload
npm run dev

# Run on different port
npx live-server . --port=3000
```

### Building for Production
This is a static web application - simply upload all files to any web server that supports ES6 modules. 