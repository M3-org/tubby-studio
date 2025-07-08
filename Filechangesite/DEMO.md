# 🎬 VRM Studio Demo Guide

This guide will walk you through the key features of VRM Studio step by step.

## 🚀 Getting Started

1. **Open the website**: Navigate to `http://localhost:8000` in your browser
2. **Check compatibility**: Ensure WebGL is enabled (modern browsers should work automatically)

## 📋 Demo Checklist

### ✅ Step 1: Model Viewer
1. **Load a VRM Model**:
   - Click on the upload area or drag a `.vrm` file
   - Watch the loading animation
   - See the model appear with automatic camera positioning

2. **Test Controls**:
   - **Mouse Left**: Rotate around the model
   - **Mouse Right**: Pan the view
   - **Mouse Wheel**: Zoom in and out
   - **Auto Rotate**: Toggle the checkbox to see automatic rotation

3. **Try Different Lighting**:
   - **Studio**: Professional 3-point lighting setup
   - **Outdoor**: Natural sunlight simulation
   - **Soft**: Gentle, even lighting
   - **Dramatic**: High contrast with strong shadows

4. **Background Options**:
   - **Gradient**: Subtle background gradient
   - **Studio**: Professional photography background
   - **Transparent**: No background
   - **Color**: Solid blue background

5. **Visual Features**:
   - **Grid**: Toggle ground grid for reference
   - **Wireframe**: See the model's polygon structure
   - **Screenshot**: Capture and download images

### ✅ Step 2: Animation Converter
1. **Prerequisites**:
   - Load a VRM model first (required for bone mapping)

2. **Upload Animation**:
   - Switch to "Animation Converter" tab
   - Upload a BVH or GLB file with animations
   - See file information displayed

3. **Conversion Options**:
   - **Optimize Keyframes**: Reduce file size by removing redundant keyframes
   - **Compress Rotations**: Use quaternion compression
   - **Remove Unused Bones**: Clean up unused bone tracks
   - **Quality Slider**: Adjust compression from 50% to 100%

4. **Convert & Download**:
   - Click "Convert to VRMA"
   - Wait for processing
   - Download the converted `.vrma` file

### ✅ Step 3: Model Information
1. **View Metadata**:
   - Switch to "Model Info" tab
   - See basic information (title, author, version)
   - Check usage rights and licensing

2. **Technical Details**:
   - **Mesh Count**: Number of mesh objects
   - **Materials**: Unique materials used
   - **Textures**: Texture maps loaded
   - **Polygons**: Total polygon count
   - **Bones**: Skeletal structure complexity

3. **VRM-Specific Data**:
   - **Expressions**: Available facial expressions
   - **Spring Bones**: Physics simulation components
   - **Usage Rights**: Commercial, violent, sexual usage permissions

## 📁 Sample Files for Testing

If you don't have VRM files to test with, you can find sample files at:

- **VRM Models**: 
  - [VRoid Hub](https://hub.vroid.com/) (free VRM models)
  - [Booth](https://booth.pm/) (commercial VRM models)
  - [VRM Sample Models](https://github.com/vrm-c/UniVRM/releases)

- **Animation Files**:
  - **BVH**: [CMU Motion Capture Database](http://mocap.cs.cmu.edu/)
  - **GLB**: [Mixamo](https://www.mixamo.com/) (export as GLB with animations)

## 🐛 Troubleshooting

### Model Not Loading
- **Check file format**: Ensure the file is a valid `.vrm` file
- **File size**: Large files (>50MB) may take longer to load
- **Browser console**: Check for error messages (F12 → Console)

### Animation Issues
- **Load VRM first**: The converter requires a VRM model for bone mapping
- **Supported formats**: Currently BVH and GLB are fully supported
- **Bone naming**: Some animations may not map correctly due to different bone naming conventions

### Performance Issues
- **Large models**: Complex models with high polygon counts may affect performance
- **Multiple tabs**: Close other browser tabs to free up memory
- **Graphics drivers**: Update your graphics drivers for better WebGL performance

## 🎯 Feature Demonstrations

### Professional Lighting Setup
1. Load a character VRM model
2. Switch to "Studio" lighting
3. Try different backgrounds to see the 3-point lighting effect
4. Use wireframe mode to understand the model structure

### Animation Workflow
1. Load a VRM model
2. Upload a walking or dancing BVH animation
3. Preview the animation on your model
4. Adjust quality settings
5. Convert and download the VRMA file
6. Test the VRMA in VRM-compatible applications

### Information Extraction
1. Load different VRM models to compare:
   - Technical complexity (polygon count, materials)
   - License and usage restrictions
   - Available expressions and features

## 📊 Performance Benchmarks

**Typical Loading Times** (on modern hardware):
- Small VRM (1-5MB): 1-3 seconds
- Medium VRM (5-20MB): 3-8 seconds
- Large VRM (20-50MB): 8-15 seconds

**Animation Conversion** (BVH to VRMA):
- Short animation (1-10 seconds): < 1 second
- Medium animation (10-60 seconds): 1-5 seconds
- Long animation (1-5 minutes): 5-30 seconds

## 🎨 Creative Uses

### Character Showcase
- Create professional portfolio images with studio lighting
- Generate multiple angles with auto-rotate and screenshot
- Document model details for technical specifications

### Animation Pipeline
- Convert motion capture data for VRM avatars
- Prepare animations for VRChat, VSeeFace, or other VRM applications
- Quality control and optimization before distribution

### Technical Analysis
- Audit VRM models for performance optimization
- Verify licensing and usage rights
- Compare different models' technical specifications

---

**🎉 Congratulations!** You've completed the VRM Studio demo. Explore the advanced features and customize the tool for your specific needs.

**Next Steps**:
- Try with your own VRM models and animations
- Experiment with different lighting and background combinations
- Use the information extractor for model documentation
- Share your creations with the VRM community! 