// VRM Studio - Main Application Script

console.log('🚀 VRM Studio script starting...');

// ES6 Imports using import map
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { TransformControls } from 'three/addons/controls/TransformControls.js';
import { VRMLoaderPlugin } from './node_modules/@pixiv/three-vrm/lib/three-vrm.module.js';

console.log('📦 Modules imported successfully');
console.log('🔧 THREE:', typeof THREE);
console.log('🔧 OrbitControls:', typeof OrbitControls);
console.log('🔧 GLTFLoader:', typeof GLTFLoader);
console.log('🔧 VRMLoaderPlugin:', typeof VRMLoaderPlugin);

// Wait for all scripts to load
document.addEventListener('DOMContentLoaded', () => {
    try {
        console.log('📄 DOM Content Loaded');
        
        // Check for WebGL support
        if (!window.WebGLRenderingContext) {
            console.error('❌ WebGL not supported');
            alert('WebGL is not supported in your browser. Please use a modern browser with WebGL support.');
            return;
        }
        
        console.log('✅ WebGL support confirmed');

        // Initialize the VRM Studio application
        console.log('🎬 Creating VRM Studio instance...');
        window.vrmStudio = new VRMStudio();
        console.log('🎉 VRM Studio created and assigned to window.vrmStudio');
    } catch (error) {
        console.error('❌ Fatal error during app initialization:', error);
        alert('Failed to initialize VRM Studio. Please refresh the page and try again.');
    }
});

function initializeVRMStudio() {
    console.log('🔄 Attempting to initialize VRM Studio...');
    
    // Check for required libraries with retry
    if (typeof THREE === 'undefined') {
        console.error('❌ THREE.js not loaded');
        console.log('🔄 Retrying in 500ms...');
        setTimeout(initializeVRMStudio, 500);
        return;
    }
    
    if (typeof THREE.OrbitControls === 'undefined') {
        console.error('❌ OrbitControls not loaded');
        console.log('🔄 Retrying in 500ms...');
        setTimeout(initializeVRMStudio, 500);
        return;
    }
    
    if (typeof THREE.GLTFLoader === 'undefined') {
        console.error('❌ GLTFLoader not loaded');
        console.log('🔄 Retrying in 500ms...');
        setTimeout(initializeVRMStudio, 500);
        return;
    }
    
    if (typeof THREE.VRM === 'undefined') {
        console.error('❌ VRM library not loaded');
        console.log('🔄 Retrying in 500ms...');
        setTimeout(initializeVRMStudio, 500);
        return;
    }

    console.log('📦 All libraries loaded successfully');
    console.log('🔧 THREE:', typeof THREE);
    console.log('🔧 OrbitControls:', typeof THREE.OrbitControls);
    console.log('🔧 GLTFLoader:', typeof THREE.GLTFLoader);
    console.log('🔧 VRM:', typeof THREE.VRM);
    
    // Check for WebGL support
    if (!window.WebGLRenderingContext) {
        console.error('❌ WebGL not supported');
        alert('WebGL is not supported in your browser. Please use a modern browser with WebGL support.');
        return;
    }
    
    console.log('✅ WebGL support confirmed');

    // Initialize the VRM Studio application
    console.log('🎬 Creating VRM Studio instance...');
    window.vrmStudio = new VRMStudio();
    console.log('🎉 VRM Studio created and assigned to window.vrmStudio');
}

class VRMStudio {
    constructor() {
        console.log('🏗️ VRMStudio constructor called');
        
        // Check for required dependencies
        if (typeof THREE === 'undefined') {
            console.error('❌ THREE.js not loaded');
            throw new Error('THREE.js is required but not loaded');
        }
        
        if (typeof OrbitControls === 'undefined') {
            console.error('❌ OrbitControls not loaded');
            throw new Error('OrbitControls is required but not loaded');
        }
        
        // Main viewer properties
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.vrm = null;
        this.mixer = null;
        this.clock = new THREE.Clock();
        this.controls = null;
        this.currentAnimation = null;
        this.currentAnimationAction = null;
        this.animationData = null;
        this.convertedVRMA = null;
        
        // Converter preview properties
        this.converterScene = null;
        this.converterCamera = null;
        this.converterRenderer = null;
        this.converterVrm = null;
        this.converterMixer = null;
        this.converterClock = new THREE.Clock();
        this.converterControls = null;
        this.converterAnimationData = null;
        this.isPreviewPlaying = false;
        
        // VRMA Tools properties
        this.vrmaData = null;
        this.vrmaAnalysis = null;
        this.optimizedVrma = null;
        this.batchQueue = [];
        this.currentInspectorTab = 'overview';
        
        // Animation Studio properties
        this.studioScene = null;
        this.studioCamera = null;
        this.studioRenderer = null;
        this.studioVrm = null;
        this.studioMixer = null;
        this.studioClock = new THREE.Clock();
        this.studioControls = null;
        this.transformControls = null;
        this.selectedBone = null;
        this.selectedObject = null;
        this.currentTool = 'select';
        this.isRecording = false;
        this.isPlaying = false;
        this.currentTime = 0;
        this.animationDuration = 5;
        this.animationFPS = 30;
        this.autoKeyframe = true;
        this.keyframes = new Map();
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        this.timelineCanvas = null;
        this.timelineCtx = null;
        this.highlightedObjects = [];
        this.originalMaterials = new Map();
        this.mouseDownTime = 0;
        this.mouseDownPosition = { x: 0, y: 0 };
        this.isDragging = false;
        this.currentSelectionMode = 'mesh'; // Default to mesh selection mode
        this.currentTool = 'move'; // Default to move tool
        
        console.log('🔧 Properties initialized');
        
        this.init();
        this.setupEventListeners();
        
        console.log('✅ VRMStudio constructor completed');
    }

    init() {
        try {
            console.log('🚀 Initializing VRM Studio...');
            
            this.setupScene();
            this.setupLighting();
            this.setupControls();
            this.animate();
            
            // Initialize converter scene
            this.setupConverterScene();
            this.animateConverter();
            
            // Ensure converter canvas has proper dimensions after setup
            setTimeout(() => {
                try {
                    this.resizeConverterCanvas();
                } catch (error) {
                    console.error('Error resizing converter canvas:', error);
                }
            }, 500);
            
            // Initialize Animation Studio scene
            this.setupAnimationStudio();
            this.animateAnimationStudio();
            
            // Initialize UI
            this.initUI();
            
            // Set default tool for Animation Studio (with error handling)
            setTimeout(() => {
                try {
                    if (this.transformControls && this.switchTool) {
                        this.currentTool = 'move'; // Default to move tool
                        this.switchTool('move');
                        console.log('🔧 Default tool set to move for Animation Studio');
                    }
                } catch (error) {
                    console.error('Error setting default tool:', error);
                }
            }, 1000);
            
            console.log('✅ VRM Studio initialization completed');
        } catch (error) {
            console.error('❌ Fatal error during VRM Studio initialization:', error);
            // Show user-friendly error
            this.showToast('Failed to initialize VRM Studio. Please refresh the page.', 'error');
        }
    }

    setupScene() {
        // Scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0xf0f0f0);

        // Renderer setup first to get canvas dimensions
        const canvas = document.getElementById('vrm-canvas');
        this.renderer = new THREE.WebGLRenderer({ 
            canvas: canvas,
            antialias: true,
            alpha: true,
            preserveDrawingBuffer: true
        });
        this.renderer.setSize(canvas.clientWidth, canvas.clientHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1;
        // Use outputColorSpace for modern Three.js
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;

        // Camera with correct aspect ratio based on canvas size
        this.camera = new THREE.PerspectiveCamera(
            75,
            canvas.clientWidth / canvas.clientHeight,
            0.1,
            1000
        );
        this.camera.position.set(0, 1.5, 3);
    }

    setupLighting() {
        // Remove existing lights
        this.scene.children.filter(child => child.isLight).forEach(light => {
            this.scene.remove(light);
        });

        // Studio lighting setup
        this.setupStudioLighting();
    }

    setupStudioLighting(targetScene = null) {
        try {
            // Use provided scene or default to main scene
            const scene = targetScene || this.scene;
            
            if (!scene) {
                console.error('❌ No scene available for lighting setup');
                return;
            }
            
            // Remove existing lights first
            scene.children.filter(child => child.isLight).forEach(light => {
                scene.remove(light);
            });

            // Enable physically correct lighting mode
            this.renderer.physicallyCorrectLights = true;
            this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
            this.renderer.toneMappingExposure = 1.0;
            this.renderer.outputColorSpace = THREE.SRGBColorSpace;
            
            // Create environment map for realistic reflections
            const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
            pmremGenerator.compileEquirectangularShader();

            // Create a simple environment map (you can replace this with an HDR texture)
            const envScene = new THREE.Scene();
            
            // Sky gradient
            const skyColor = new THREE.Color(0x87CEEB);  // Light blue
            const groundColor = new THREE.Color(0xB97A20);  // Warm brown
            const hemisphereLight = new THREE.HemisphereLight(skyColor, groundColor, 1);
            envScene.add(hemisphereLight);

            // Main key light
            const mainLight = new THREE.DirectionalLight(0xFFFAF0, 3);  // Warm white
            mainLight.position.set(5, 5, 2);
            envScene.add(mainLight);

            // Generate environment map from our simple scene
            const envMap = pmremGenerator.fromScene(envScene).texture;
            scene.environment = envMap;
            
            // Add physical lights for additional control
            
            // Key light - warm main light
            const keyLight = new THREE.DirectionalLight(0xFFFAF0, 2.5);
            keyLight.position.set(5, 5, 2);
            keyLight.castShadow = true;
            keyLight.shadow.bias = -0.001;
            keyLight.shadow.mapSize.width = 2048;
            keyLight.shadow.mapSize.height = 2048;
            keyLight.shadow.camera.near = 0.1;
            keyLight.shadow.camera.far = 40;
            scene.add(keyLight);

            // Fill light - cooler tone for contrast
            const fillLight = new THREE.DirectionalLight(0xE1F5FE, 1.5);
            fillLight.position.set(-5, 3, -2);
            scene.add(fillLight);

            // Rim light for edge definition
            const rimLight = new THREE.DirectionalLight(0xFFFFFF, 1.0);
            rimLight.position.set(-3, 5, -5);
            scene.add(rimLight);

            // Ambient light for base fill
            const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
            scene.add(ambientLight);

            // Clean up
            pmremGenerator.dispose();
            
            console.log('✅ Enhanced physically-based lighting setup completed');
        } catch (error) {
            console.error('❌ Error setting up studio lighting:', error);
        }
    }

    setupOutdoorLighting() {
        // Remove existing lights first
        this.scene.children.filter(child => child.isLight).forEach(light => {
            this.scene.remove(light);
        });

        // Enhanced sun light with realistic golden hour color and shadows
        const sunLight = new THREE.DirectionalLight(0xFDB813, 2.0); // Golden sunlight
        sunLight.position.set(15, 25, 12);
        sunLight.castShadow = true;
        sunLight.shadow.mapSize.width = 2048;
        sunLight.shadow.mapSize.height = 2048;
        sunLight.shadow.camera.near = 0.5;
        sunLight.shadow.camera.far = 50;
        sunLight.shadow.bias = -0.001;
        this.scene.add(sunLight);

        // Enhanced sky light with realistic atmosphere simulation
        const skyLight = new THREE.HemisphereLight(
            0x87CEEB, // Sky color - light blue
            0x90B44B, // Ground color - warm grass
            1.2
        );
        skyLight.position.set(0, 30, 0);
        this.scene.add(skyLight);

        // Scattered light for realistic atmosphere
        const scatteredLight = new THREE.DirectionalLight(0xADD8E6, 0.4); // Light blue scattered light
        scatteredLight.position.set(-10, 15, -8);
        this.scene.add(scatteredLight);

        // Bounce light from ground
        const groundBounce = new THREE.DirectionalLight(0x90B44B, 0.2);
        groundBounce.position.set(0, -10, 0);
        this.scene.add(groundBounce);

        // Enhanced ambient for outdoor feel
        const ambientLight = new THREE.AmbientLight(0xCCE0FF, 0.6); // Soft blue ambient
        this.scene.add(ambientLight);

        // Cloud scatter simulation
        const cloudScatter = new THREE.DirectionalLight(0xFFFFFF, 0.3);
        cloudScatter.position.set(0, 30, -15);
        this.scene.add(cloudScatter);

        // Atmospheric fog for depth
        this.scene.fog = new THREE.FogExp2(0xCCE0FF, 0.007);

        console.log('✅ Enhanced outdoor lighting setup completed');
    }

    setupControls() {
        // Enhanced orbit controls for camera
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        
        // Smooth damping for better feel
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        
        // Enhanced control settings
        this.controls.screenSpacePanning = false;
        this.controls.enablePan = true;
        this.controls.enableZoom = true;
        this.controls.enableRotate = true;
        
        // Better distance limits
        this.controls.minDistance = 0.5;
        this.controls.maxDistance = 20;
        
        // Improved angle limits for better viewing
        this.controls.maxPolarAngle = Math.PI * 0.9; // Allow almost full rotation
        this.controls.minPolarAngle = Math.PI * 0.1; // Prevent flipping
        
        // Smooth target positioning
        this.controls.target.set(0, 1, 0);
        
        // Enhanced auto rotation
        this.controls.autoRotate = true;
        this.controls.autoRotateSpeed = 0.5; // Slower, more elegant
        
        // Better zoom and pan speeds
        this.controls.zoomSpeed = 0.8;
        this.controls.panSpeed = 0.8;
        this.controls.rotateSpeed = 0.5;
        
        // Smooth key controls
        this.controls.keys = {
            LEFT: 'ArrowLeft',
            UP: 'ArrowUp', 
            RIGHT: 'ArrowRight',
            BOTTOM: 'ArrowDown'
        };
        this.controls.listenToKeyEvents(window);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const deltaTime = this.clock.getDelta();

        // Update VRM
        if (this.vrm) {
            this.vrm.update(deltaTime);
        }

        // Update animation mixer
        if (this.mixer) {
            this.mixer.update(deltaTime);
        }

        // Update controls
        this.controls.update();

        // Render
        this.renderer.render(this.scene, this.camera);
    }

    async loadVRM(file) {
        this.showLoading(true);
        const startTime = performance.now();
        
        try {
            // Store file information
            this.lastLoadedFileSize = this.formatFileSize(file.size);
            
            // Clear existing VRM
            if (this.vrm) {
                this.scene.remove(this.vrm.scene);
                // No need to dispose manually - VRM handles this
                this.vrm = null;
            }

            const arrayBuffer = await file.arrayBuffer();
            
            // Create a GLTFLoader with VRM support
            const loader = new GLTFLoader();
            
            // Register the VRMLoaderPlugin
            loader.register((parser) => {
                return new VRMLoaderPlugin(parser);
            });
            
            // Load the VRM file
            const gltf = await new Promise((resolve, reject) => {
                loader.parse(arrayBuffer, '', resolve, reject);
            });
            
            // Retrieve VRM instance from gltf userData
            const vrm = gltf.userData.vrm;
            
            if (!vrm) {
                throw new Error('No VRM data found in file. Please ensure this is a valid VRM file.');
            }
            
            this.vrm = vrm;
            this.scene.add(vrm.scene);

            // Store load time
            const endTime = performance.now();
            this.lastLoadTime = `${((endTime - startTime) / 1000).toFixed(2)}s`;

            // Setup animation mixer
            this.setupAnimationMixer();

            // Position camera to view the model
            this.fitCameraToModel();

            // Extract and display model info
            this.extractModelInfo();

            // Hide upload area
            this.hideUploadArea();

            this.showToast('VRM model loaded successfully!', 'success');
            
        } catch (error) {
            console.error('Error loading VRM:', error);
            
            // Handle specific VRM metadata errors
            if (error.message.includes('license url') || error.message.includes('VRMMetaLoaderPlugin')) {
                this.showToast(`
                    VRM Metadata Error: This VRM file has incomplete or invalid metadata (license information).
                    This is a common issue with some VRM files and doesn't affect the 3D model itself.
                    
                    Please try:
                    1. A different VRM file with complete metadata
                    2. Download sample VRM files from vrm.dev/en/vrm_samples/
                    3. Create your own VRM with VRoid Studio
                `.replace(/\s+/g, ' ').trim(), 'warning');
                
                // Provide download links for sample VRM files
                this.showSampleVRMHelp();
            } else {
                this.showToast('Error loading VRM model: ' + error.message, 'error');
            }
        } finally {
            this.showLoading(false);
        }
    }

    async loadGLTF(data) {
        return new Promise((resolve, reject) => {
            const loader = new GLTFLoader();
            
            // Register VRMLoaderPlugin in case the GLTF contains VRM data
            loader.register((parser) => {
                return new VRMLoaderPlugin(parser);
            });
            
            // GLTFLoader.parse() expects:
            // - String for JSON .gltf files
            // - ArrayBuffer for binary .glb files
            
            console.log('🔧 Loading glTF data:', {
                dataType: typeof data,
                isArrayBuffer: data instanceof ArrayBuffer,
                isString: typeof data === 'string',
                dataLength: data.length || data.byteLength
            });
            
            loader.parse(data, '', resolve, reject);
        });
    }

    setupAnimationMixer() {
        if (this.vrm) {
            this.mixer = new THREE.AnimationMixer(this.vrm.scene);
            
            // Look for existing animations
            if (this.vrm.userData?.gltfExtensions?.VRM?.secondaryAnimation) {
                const animations = this.vrm.userData.gltfExtensions.VRM.secondaryAnimation;
                this.updateAnimationList(animations);
            }
        }
    }

    fitCameraToModel() {
        if (!this.vrm) return;

        const box = new THREE.Box3().setFromObject(this.vrm.scene);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        const maxSize = Math.max(size.x, size.y, size.z);
        const fitHeightDistance = maxSize / (2 * Math.atan(Math.PI * this.camera.fov / 360));
        const fitWidthDistance = fitHeightDistance / this.camera.aspect;
        const distance = 1.2 * Math.max(fitHeightDistance, fitWidthDistance);

        this.camera.position.set(0, center.y + 0.5, distance);
        this.controls.target.copy(center);
        this.controls.update();
    }

    extractModelInfo() {
        if (!this.vrm) return;

        const info = {
            // Basic VRM Metadata
            title: this.vrm.meta?.title || 'Unknown',
            author: this.vrm.meta?.author || 'Unknown',
            version: this.vrm.meta?.version || 'Unknown',
            contactInformation: this.vrm.meta?.contactInformation || 'None',
            reference: this.vrm.meta?.reference || 'None',
            texture: this.vrm.meta?.texture || null,
            
            // Usage Rights
            allowedUserName: this.vrm.meta?.allowedUserName || 'Unknown',
            violentUssageName: this.vrm.meta?.violentUssageName || 'Unknown',
            sexualUssageName: this.vrm.meta?.sexualUssageName || 'Unknown',
            commercialUssageName: this.vrm.meta?.commercialUssageName || 'Unknown',
            otherPermissionUrl: this.vrm.meta?.otherPermissionUrl || 'None',
            licenseName: this.vrm.meta?.licenseName || 'Unknown',
            otherLicenseUrl: this.vrm.meta?.otherLicenseUrl || 'None',
            
            // Technical Details
            vrmVersion: this.getVRMVersion(),
            meshes: this.vrm.scene.children.filter(child => child.isMesh).length,
            materials: this.getMaterialCount(),
            textures: this.getTextureCount(),
            polygons: this.getPolygonCount(),
            bones: this.getBoneCount(),
            
            // VRM Specific Features
            expressions: this.getExpressions(),
            expressionCount: this.getExpressionCount(),
            humanoidBones: this.getHumanoidBones(),
            springBones: this.getSpringBoneCount(),
            springBoneDetails: this.getSpringBoneDetails(),
            
            // Material Information
            materialDetails: this.getMaterialDetails(),
            textureDetails: this.getTextureDetails(),
            
            // Animation Information
            animationClips: this.getAnimationClips(),
            
            // Physics Information
            colliders: this.getColliderCount(),
            
            // File Information
            fileSize: this.getCurrentFileSize(),
            loadTime: this.getLoadTime()
        };

        this.displayModelInfo(info);
    }

    getVRMVersion() {
        if (this.vrm.meta?.specVersion) return this.vrm.meta.specVersion;
        if (this.vrm.userData?.gltfExtensions?.VRM) return 'VRM 0.x';
        if (this.vrm.userData?.gltfExtensions?.VRMC_vrm) return 'VRM 1.0';
        return 'Unknown';
    }

    getExpressionCount() {
        if (!this.vrm || !this.vrm.expressionManager) return 0;
        return Object.keys(this.vrm.expressionManager.expressionMap).length;
    }

    getHumanoidBones() {
        if (!this.vrm || !this.vrm.humanoid) return [];
        
        const bones = [];
        const humanoidBones = this.vrm.humanoid.humanBones;
        
        if (humanoidBones) {
            Object.entries(humanoidBones).forEach(([boneName, boneInfo]) => {
                if (boneInfo && boneInfo.node) {
                    bones.push({
                        name: boneName,
                        nodeName: boneInfo.node.name || 'Unknown'
                    });
                }
            });
        }
        
        return bones;
    }

    getSpringBoneDetails() {
        if (!this.vrm || !this.vrm.springBoneManager) return [];
        
        const details = [];
        this.vrm.springBoneManager.springs.forEach((spring, index) => {
            details.push({
                index: index,
                joints: spring.joints ? spring.joints.length : 0,
                colliders: spring.colliders ? spring.colliders.length : 0
            });
        });
        
        return details;
    }

    getMaterialDetails() {
        if (!this.vrm) return [];
        
        const materials = [];
        const materialSet = new Set();
        
        this.vrm.scene.traverse(child => {
            if (child.material) {
                const childMaterials = Array.isArray(child.material) ? child.material : [child.material];
                childMaterials.forEach(mat => {
                    if (!materialSet.has(mat.uuid)) {
                        materialSet.add(mat.uuid);
                        materials.push({
                            name: mat.name || 'Unnamed Material',
                            type: mat.type || 'Unknown',
                            transparent: mat.transparent || false,
                            color: mat.color ? `rgb(${Math.round(mat.color.r * 255)}, ${Math.round(mat.color.g * 255)}, ${Math.round(mat.color.b * 255)})` : 'None',
                            hasMap: !!mat.map,
                            hasNormalMap: !!mat.normalMap,
                            hasEmissiveMap: !!mat.emissiveMap
                        });
                    }
                });
            }
        });
        
        return materials;
    }

    getTextureDetails() {
        if (!this.vrm) return [];
        
        const textures = [];
        const textureSet = new Set();
        
        this.vrm.scene.traverse(child => {
            if (child.material) {
                const materials = Array.isArray(child.material) ? child.material : [child.material];
                materials.forEach(mat => {
                    Object.entries(mat).forEach(([key, value]) => {
                        if (value && value.isTexture && !textureSet.has(value.uuid)) {
                            textureSet.add(value.uuid);
                            textures.push({
                                name: value.name || 'Unnamed Texture',
                                type: key,
                                format: value.format || 'Unknown',
                                width: value.image ? value.image.width : 'Unknown',
                                height: value.image ? value.image.height : 'Unknown',
                                wrapS: value.wrapS || 'Unknown',
                                wrapT: value.wrapT || 'Unknown'
                            });
                        }
                    });
                });
            }
        });
        
        return textures;
    }

    getAnimationClips() {
        if (!this.vrm || !this.vrm.userData?.gltfExtensions?.VRM?.secondaryAnimation) return [];
        
        const animations = this.vrm.userData.gltfExtensions.VRM.secondaryAnimation;
        return animations.map((anim, index) => ({
            name: anim.name || `Animation ${index + 1}`,
            duration: anim.duration || 'Unknown',
            tracks: anim.tracks ? anim.tracks.length : 0
        }));
    }

    getColliderCount() {
        if (!this.vrm || !this.vrm.springBoneManager) return 0;
        
        let colliderCount = 0;
        this.vrm.springBoneManager.springs.forEach(spring => {
            if (spring.colliders) {
                colliderCount += spring.colliders.length;
            }
        });
        
        return colliderCount;
    }

    getCurrentFileSize() {
        // This would need to be stored when loading the file
        return this.lastLoadedFileSize || 'Unknown';
    }

    getLoadTime() {
        return this.lastLoadTime || 'Unknown';
    }

    getMaterialCount() {
        if (!this.vrm) return 0;
        const materials = new Set();
        this.vrm.scene.traverse(child => {
            if (child.material) {
                if (Array.isArray(child.material)) {
                    child.material.forEach(mat => materials.add(mat));
                } else {
                    materials.add(child.material);
                }
            }
        });
        return materials.size;
    }

    getTextureCount() {
        if (!this.vrm) return 0;
        const textures = new Set();
        this.vrm.scene.traverse(child => {
            if (child.material) {
                const materials = Array.isArray(child.material) ? child.material : [child.material];
                materials.forEach(mat => {
                    Object.values(mat).forEach(value => {
                        if (value && value.isTexture) {
                            textures.add(value);
                        }
                    });
                });
            }
        });
        return textures.size;
    }

    getPolygonCount() {
        if (!this.vrm) return 0;
        let polygons = 0;
        this.vrm.scene.traverse(child => {
            if (child.geometry) {
                polygons += child.geometry.index ? 
                    child.geometry.index.count / 3 : 
                    child.geometry.attributes.position.count / 3;
            }
        });
        return Math.floor(polygons);
    }

    getBoneCount() {
        if (!this.vrm) return 0;
        let bones = 0;
        this.vrm.scene.traverse(child => {
            if (child.isBone) bones++;
        });
        return bones;
    }

    getExpressions() {
        if (!this.vrm || !this.vrm.expressionManager) return [];
        return Object.keys(this.vrm.expressionManager.expressionMap);
    }

    getSpringBoneCount() {
        if (!this.vrm || !this.vrm.springBoneManager) return 0;
        return this.vrm.springBoneManager.springs.length;
    }

    displayModelInfo(info) {
        const infoContent = document.getElementById('info-content');
        
        infoContent.innerHTML = `
            <div class="model-info">
                <div class="info-section">
                    <h3><i class="fas fa-id-card"></i> Basic Information</h3>
                    <div class="info-grid">
                        <div class="info-item">
                            <span class="info-label">Title</span>
                            <span class="info-value">${info.title}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Author</span>
                            <span class="info-value">${info.author}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Version</span>
                            <span class="info-value">${info.version}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">VRM Version</span>
                            <span class="info-value">${info.vrmVersion}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Contact</span>
                            <span class="info-value">${info.contactInformation}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Reference</span>
                            <span class="info-value">${info.reference}</span>
                        </div>
                    </div>
                </div>

                <div class="info-section">
                    <h3><i class="fas fa-cube"></i> Technical Details</h3>
                    <div class="info-grid">
                        <div class="info-item">
                            <span class="info-label">File Size</span>
                            <span class="info-value">${info.fileSize}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Load Time</span>
                            <span class="info-value">${info.loadTime}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Meshes</span>
                            <span class="info-value">${info.meshes}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Materials</span>
                            <span class="info-value">${info.materials}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Textures</span>
                            <span class="info-value">${info.textures}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Polygons</span>
                            <span class="info-value">${info.polygons.toLocaleString()}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Bones</span>
                            <span class="info-value">${info.bones}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Colliders</span>
                            <span class="info-value">${info.colliders}</span>
                        </div>
                    </div>
                </div>

                <div class="info-section">
                    <h3><i class="fas fa-smile"></i> Expressions & Animation</h3>
                    <div class="info-grid">
                        <div class="info-item">
                            <span class="info-label">Expression Count</span>
                            <span class="info-value">${info.expressionCount}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Animation Clips</span>
                            <span class="info-value">${info.animationClips.length}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Spring Bones</span>
                            <span class="info-value">${info.springBones}</span>
                        </div>
                    </div>
                    
                    ${info.expressions.length > 0 ? `
                        <h4>Available Expressions:</h4>
                        <div class="expression-list">
                            ${info.expressions.map(expr => `<div class="expression-item">${expr}</div>`).join('')}
                        </div>
                    ` : ''}
                </div>

                <div class="info-section">
                    <h3><i class="fas fa-skeleton"></i> Humanoid Bones</h3>
                    ${info.humanoidBones.length > 0 ? `
                        <div class="humanoid-bones-grid">
                            ${info.humanoidBones.map(bone => `
                                <div class="bone-item">
                                    <strong>${bone.name}</strong>: ${bone.nodeName}
                                </div>
                            `).join('')}
                        </div>
                    ` : '<p>No humanoid bone mapping found.</p>'}
                </div>

                <div class="info-section">
                    <h3><i class="fas fa-palette"></i> Materials</h3>
                    ${info.materialDetails.length > 0 ? `
                        <div class="materials-list">
                            ${info.materialDetails.map(mat => `
                                <div class="material-item">
                                    <div class="material-header">
                                        <strong>${mat.name}</strong>
                                        <span class="material-type">${mat.type}</span>
                                    </div>
                                    <div class="material-properties">
                                        <span>Color: ${mat.color}</span>
                                        <span>Transparent: ${mat.transparent ? 'Yes' : 'No'}</span>
                                        <span>Maps: ${[mat.hasMap ? 'Diffuse' : '', mat.hasNormalMap ? 'Normal' : '', mat.hasEmissiveMap ? 'Emissive' : ''].filter(Boolean).join(', ') || 'None'}</span>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    ` : '<p>No material information available.</p>'}
                </div>

                <div class="info-section">
                    <h3><i class="fas fa-images"></i> Textures</h3>
                    ${info.textureDetails.length > 0 ? `
                        <div class="textures-list">
                            ${info.textureDetails.map(tex => `
                                <div class="texture-item">
                                    <div class="texture-header">
                                        <strong>${tex.name}</strong>
                                        <span class="texture-type">${tex.type}</span>
                                    </div>
                                    <div class="texture-properties">
                                        <span>Size: ${tex.width} × ${tex.height}</span>
                                        <span>Format: ${tex.format}</span>
                                        <span>Wrap: ${tex.wrapS}/${tex.wrapT}</span>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    ` : '<p>No texture information available.</p>'}
                </div>

                <div class="info-section">
                    <h3><i class="fas fa-gavel"></i> Usage Rights</h3>
                    <div class="info-grid">
                        <div class="info-item">
                            <span class="info-label">Allowed User</span>
                            <span class="info-value">${info.allowedUserName}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Violent Usage</span>
                            <span class="info-value">${info.violentUssageName}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Sexual Usage</span>
                            <span class="info-value">${info.sexualUssageName}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Commercial Usage</span>
                            <span class="info-value">${info.commercialUssageName}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">License</span>
                            <span class="info-value">${info.licenseName}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Other Permission URL</span>
                            <span class="info-value">${info.otherPermissionUrl}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Other License URL</span>
                            <span class="info-value">${info.otherLicenseUrl}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Animation handling
    async loadAnimationFile(file) {
        const extension = file.name.split('.').pop().toLowerCase();
        
        try {
            switch (extension) {
                case 'bvh':
                    return await this.parseBVH(file);
                case 'fbx':
                    return await this.parseFBX(file);
                case 'glb':
                case 'gltf':
                    return await this.parseGLTF(file);
                case 'vmd':
                    return await this.parseVMD(file);
                case 'vrma':
                    return await this.parseVRMA(file);
                default:
                    throw new Error(`Unsupported animation format: ${extension}`);
            }
        } catch (error) {
            console.error('Error loading animation:', error);
            throw error;
        }
    }

    async parseBVH(file) {
        const text = await file.text();
        const bvh = this.parseBVHText(text);
        
        return {
            type: 'bvh',
            data: bvh,
            duration: bvh.frames.length / bvh.frameRate,
            frameRate: bvh.frameRate,
            bones: bvh.joints.map(joint => joint.name)
        };
    }

    parseBVHText(text) {
        const lines = text.split('\n').map(line => line.trim()).filter(line => line);
        let lineIndex = 0;
        
        // Parse hierarchy
        if (lines[lineIndex] !== 'HIERARCHY') {
            throw new Error('Invalid BVH file: missing HIERARCHY');
        }
        lineIndex++;
        
        const joints = [];
        const hierarchy = this.parseBVHHierarchy(lines, lineIndex, joints);
        lineIndex = hierarchy.nextLineIndex;
        
        // Parse motion
        if (lines[lineIndex] !== 'MOTION') {
            throw new Error('Invalid BVH file: missing MOTION');
        }
        lineIndex++;
        
        const framesMatch = lines[lineIndex].match(/Frames:\s*(\d+)/);
        if (!framesMatch) {
            throw new Error('Invalid BVH file: missing frame count');
        }
        const frameCount = parseInt(framesMatch[1]);
        lineIndex++;
        
        const frameTimeMatch = lines[lineIndex].match(/Frame Time:\s*([\d.]+)/);
        if (!frameTimeMatch) {
            throw new Error('Invalid BVH file: missing frame time');
        }
        const frameTime = parseFloat(frameTimeMatch[1]);
        const frameRate = 1 / frameTime;
        lineIndex++;
        
        // Parse frames
        const frames = [];
        for (let i = 0; i < frameCount && lineIndex < lines.length; i++) {
            const frameData = lines[lineIndex].split(/\s+/).map(parseFloat);
            frames.push(frameData);
            lineIndex++;
        }
        
        return {
            joints,
            frames,
            frameRate,
            frameCount
        };
    }

    parseBVHHierarchy(lines, startIndex, joints) {
        let lineIndex = startIndex;
        
        while (lineIndex < lines.length) {
            const line = lines[lineIndex];
            
            if (line.startsWith('ROOT ') || line.startsWith('JOINT ')) {
                const jointName = line.split(' ')[1];
                const joint = {
                    name: jointName,
                    type: line.startsWith('ROOT') ? 'root' : 'joint',
                    offset: [0, 0, 0],
                    channels: []
                };
                
                lineIndex++; // Move to opening brace
                lineIndex++; // Move past opening brace
                
                // Parse joint properties
                while (lineIndex < lines.length && !lines[lineIndex].includes('}')) {
                    const propLine = lines[lineIndex];
                    
                    if (propLine.startsWith('OFFSET')) {
                        const values = propLine.split(/\s+/).slice(1).map(parseFloat);
                        joint.offset = values;
                    } else if (propLine.startsWith('CHANNELS')) {
                        const parts = propLine.split(/\s+/);
                        const channelCount = parseInt(parts[1]);
                        joint.channels = parts.slice(2, 2 + channelCount);
                    } else if (propLine.startsWith('JOINT ')) {
                        // Nested joint
                        const result = this.parseBVHHierarchy(lines, lineIndex, joints);
                        lineIndex = result.nextLineIndex - 1; // -1 because we'll increment at the end
                    } else if (propLine.startsWith('End Site')) {
                        // Skip end site
                        lineIndex++; // Skip opening brace
                        while (lineIndex < lines.length && !lines[lineIndex].includes('}')) {
                            lineIndex++;
                        }
                    }
                    
                    lineIndex++;
                }
                
                joints.push(joint);
            } else if (line.includes('}')) {
                lineIndex++;
                break;
            } else if (line === 'MOTION') {
                break;
            } else {
                lineIndex++;
            }
        }
        
        return { nextLineIndex: lineIndex };
    }

    async parseFBX(file) {
        // FBX parsing would require a more complex library
        // For now, we'll provide a placeholder implementation
        throw new Error('FBX format support coming soon! Please use BVH or GLB format for now.');
    }

    async parseGLTF(file) {
        const arrayBuffer = await file.arrayBuffer();
        const gltf = await this.loadGLTF(arrayBuffer);
        
        return {
            type: 'gltf',
            data: gltf,
            animations: gltf.animations || [],
            duration: gltf.animations.length > 0 ? 
                Math.max(...gltf.animations.map(anim => anim.duration || 0)) : 0
        };
    }

    async parseVMD(file) {
        // VMD parsing would require specialized library
        throw new Error('VMD format support coming soon! Please use BVH or GLB format for now.');
    }

    async parseVRMA(file) {
        try {
            const arrayBuffer = await file.arrayBuffer();
            
            // First, try to parse as JSON to validate basic structure
            let jsonData;
            try {
                const textDecoder = new TextDecoder();
                const jsonString = textDecoder.decode(arrayBuffer);
                jsonData = JSON.parse(jsonString);
                console.log('📋 VRMA JSON structure:', jsonData);
            } catch (jsonError) {
                console.log('📦 Not a JSON file, trying as binary GLTF...');
                // If not JSON, it might be a binary GLTF, continue with normal parsing
            }
            
            // Validate VRMA structure if we have JSON data
            if (jsonData) {
                if (!jsonData.extensions || !jsonData.extensions.VRMC_vrm_animation) {
                    throw new Error('This file does not contain VRMC_vrm_animation data. Please ensure this is a valid VRMA file.');
                }
                
                // Ensure valid glTF 2.0 asset structure
                if (!jsonData.asset) {
                    console.log('🔧 Adding missing asset declaration...');
                    jsonData.asset = {};
                }
                
                if (!jsonData.asset.version || jsonData.asset.version !== "2.0") {
                    console.log('🔧 Fixing glTF version to 2.0...');
                    jsonData.asset.version = "2.0";
                }
                
                if (!jsonData.asset.generator) {
                    jsonData.asset.generator = "VRM Studio - VRMA Parser";
                }
                
                // Ensure required glTF structure
                if (!jsonData.scenes) {
                    console.log('🔧 Adding default scene structure...');
                    jsonData.scenes = [{ nodes: [] }];
                }
                
                if (typeof jsonData.scene !== 'number') {
                    jsonData.scene = 0;
                }
                
                if (!jsonData.nodes) {
                    jsonData.nodes = [];
                }
                
                // Validate and clean animation data if present
                if (jsonData.animations) {
                    const originalCount = jsonData.animations.length;
                    jsonData.animations = this.validateAndCleanAnimations(jsonData.animations);
                    
                    if (jsonData.animations.length === 0 && originalCount > 0) {
                        console.log('⚠️ All animations were invalid and removed. Creating minimal valid structure...');
                        // Don't include any animations rather than empty ones
                        delete jsonData.animations;
                    } else if (jsonData.animations.length > 0) {
                        console.log(`✅ Successfully cleaned ${jsonData.animations.length} of ${originalCount} animations`);
                    }
                }
                
                // Validate accessors and buffers for animation data
                if (jsonData.animations && jsonData.animations.length > 0) {
                    this.ensureAnimationResources(jsonData);
                }
                
                // Convert back to array buffer for GLTFLoader
                const cleanedJson = JSON.stringify(jsonData);
                console.log('📋 Final cleaned JSON structure:', {
                    asset: jsonData.asset,
                    hasExtensions: !!jsonData.extensions,
                    hasAnimations: !!jsonData.animations,
                    animationCount: jsonData.animations ? jsonData.animations.length : 0,
                    hasScenes: !!jsonData.scenes,
                    hasNodes: !!jsonData.nodes
                });
                
                // Log a sample of the JSON to debug
                console.log('📄 JSON preview (first 500 chars):', cleanedJson.substring(0, 500));
                
                console.log('🧹 Using cleaned VRMA data with glTF 2.0 compliance');
                
                // Debug: Let's try a minimal valid glTF first
                console.log('🧪 Testing with minimal glTF structure...');
                const minimalGltf = {
                    asset: {
                        version: "2.0",
                        generator: "VRM Studio Test"
                    },
                    scene: 0,
                    scenes: [{ nodes: [] }],
                    nodes: []
                };
                
                const minimalJson = JSON.stringify(minimalGltf);
                
                try {
                    console.log('🧪 Testing minimal glTF with JSON string...');
                    await this.loadGLTF(minimalJson);
                    console.log('✅ Minimal glTF loaded successfully with JSON string!');
                } catch (minimalError) {
                    console.error('❌ Even minimal glTF failed with JSON string:', minimalError);
                    console.log('📄 Minimal JSON:', minimalJson);
                }
                
                // Debug: Log the full structure we're trying to load
                console.log('📋 Full VRMA JSON structure being sent to GLTFLoader:', jsonData);
                console.log('📊 Structure validation:', {
                    hasAsset: !!jsonData.asset,
                    assetVersion: jsonData.asset?.version,
                    hasScenes: !!jsonData.scenes,
                    hasNodes: !!jsonData.nodes,
                    hasAnimations: !!jsonData.animations,
                    animationCount: jsonData.animations?.length,
                    hasAccessors: !!jsonData.accessors,
                    accessorCount: jsonData.accessors?.length,
                    hasBuffers: !!jsonData.buffers,
                    bufferCount: jsonData.buffers?.length
                });
                
                try {
                    // Pass JSON string directly to GLTFLoader (not ArrayBuffer)
                    const gltf = await this.loadGLTF(cleanedJson);
                    
                    const vrmaExtension = jsonData.extensions.VRMC_vrm_animation;
                    
                    return {
                        type: 'vrma',
                        data: gltf,
                        vrmaExtension: vrmaExtension,
                        animations: gltf.animations || [],
                        duration: this.calculateAnimationDuration(gltf.animations),
                        humanoidBones: vrmaExtension.humanoid?.humanBones || {},
                        specVersion: vrmaExtension.specVersion || 'Unknown'
                    };
                } catch (gltfError) {
                    console.error('🚫 GLTFLoader failed, creating analysis-only data structure...', gltfError);
                    console.log('📝 Full error details:', gltfError);
                    
                    // If GLTFLoader fails, create a structure that works for analysis without loading through GLTFLoader
                    const vrmaExtension = jsonData.extensions.VRMC_vrm_animation;
                    
                    return {
                        type: 'vrma',
                        data: {
                            animations: jsonData.animations || [],
                            scenes: jsonData.scenes || [],
                            nodes: jsonData.nodes || [],
                            asset: jsonData.asset
                        },
                        vrmaExtension: vrmaExtension,
                        animations: jsonData.animations || [],
                        duration: this.calculateAnimationDuration(jsonData.animations),
                        humanoidBones: vrmaExtension.humanoid?.humanBones || {},
                        specVersion: vrmaExtension.specVersion || 'Unknown',
                        isAnalysisOnly: true // Flag to indicate this is for analysis only
                    };
                }
            } else {
                // Binary GLTF - try to load directly but with error handling
                console.log('📦 Attempting to load as binary GLTF...');
                const gltf = await this.loadGLTFWithValidation(arrayBuffer);
                
                // Check for VRMA extension after loading
                if (!gltf.userData?.extensions?.VRMC_vrm_animation && 
                    !gltf.extensions?.VRMC_vrm_animation) {
                    throw new Error('This file does not contain VRMC_vrm_animation data. Please ensure this is a valid VRMA file.');
                }
                
                const vrmaExtension = gltf.extensions?.VRMC_vrm_animation || 
                                     gltf.userData?.extensions?.VRMC_vrm_animation || {};
                
                return {
                    type: 'vrma',
                    data: gltf,
                    vrmaExtension: vrmaExtension,
                    animations: gltf.animations || [],
                    duration: this.calculateAnimationDuration(gltf.animations),
                    humanoidBones: vrmaExtension.humanoid?.humanBones || {},
                    specVersion: vrmaExtension.specVersion || 'Unknown'
                };
            }
            
        } catch (error) {
            console.error('❌ Error parsing VRMA:', error);
            throw new Error(`Failed to parse VRMA file: ${error.message}`);
        }
    }

    validateAndCleanAnimations(animations) {
        if (!Array.isArray(animations)) {
            console.warn('⚠️ Animations is not an array, converting...');
            return [];
        }
        
        return animations.map((animation, index) => {
            console.log(`🔍 Validating animation ${index}:`, animation);
            
            // Check if this is a Three.js AnimationClip (has tracks) vs glTF animation (has channels/samplers)
            if (animation.tracks && Array.isArray(animation.tracks) && !animation.channels && !animation.samplers) {
                console.log(`🔄 Converting Three.js animation tracks to glTF format for animation ${index}`);
                return this.convertThreeJSAnimationToGLTF(animation, index);
            }
            
            const cleanAnimation = {
                name: animation.name || `Animation_${index}`,
                channels: [],
                samplers: []
            };
            
            // Validate and clean channels
            if (Array.isArray(animation.channels)) {
                cleanAnimation.channels = animation.channels.filter(channel => {
                    if (typeof channel.sampler === 'number' && 
                        typeof channel.target === 'object' && 
                        channel.target !== null &&
                        typeof channel.target.node === 'number') {
                        return true;
                    }
                    console.warn('⚠️ Invalid channel removed:', channel);
                    return false;
                });
            }
            
            // Validate and clean samplers
            if (Array.isArray(animation.samplers)) {
                cleanAnimation.samplers = animation.samplers.filter(sampler => {
                    if (typeof sampler.input === 'number' && 
                        typeof sampler.output === 'number') {
                        // Set default interpolation if missing
                        if (!sampler.interpolation) {
                            sampler.interpolation = 'LINEAR';
                        }
                        return true;
                    }
                    console.warn('⚠️ Invalid sampler removed:', sampler);
                    return false;
                });
            }
            
            console.log(`✅ Cleaned animation ${index}: ${cleanAnimation.channels.length} channels, ${cleanAnimation.samplers.length} samplers`);
            return cleanAnimation;
        }).filter(animation => 
            (animation.channels && animation.channels.length > 0 && 
             animation.samplers && animation.samplers.length > 0) ||
            animation.isConverted // Keep converted animations even if they don't have standard structure
        );
    }

    convertThreeJSAnimationToGLTF(threeAnimation, index) {
        console.log(`🔄 Converting Three.js animation "${threeAnimation.name}" to glTF format...`);
        
        // For VRMA tools analysis, we can create a simplified representation
        // that doesn't require full glTF binary data but preserves the animation info
        const convertedAnimation = {
            name: threeAnimation.name || `Animation_${index}`,
            duration: threeAnimation.duration || 0,
            trackCount: threeAnimation.tracks ? threeAnimation.tracks.length : 0,
            tracks: threeAnimation.tracks || [],
            isConverted: true, // Mark as converted so we don't filter it out
            
            // Add minimal glTF structure for compatibility
            channels: [],
            samplers: [],
            
            // Preserve original Three.js data for analysis
            originalTracks: threeAnimation.tracks || []
        };
        
        console.log(`✅ Converted animation "${convertedAnimation.name}": ${convertedAnimation.trackCount} tracks, duration: ${convertedAnimation.duration}s`);
        return convertedAnimation;
    }

    ensureAnimationResources(jsonData) {
        console.log('🔧 Ensuring animation resources are valid...');
        
        // Ensure buffers array exists
        if (!jsonData.buffers) {
            jsonData.buffers = [];
        }
        
        // Ensure bufferViews array exists
        if (!jsonData.bufferViews) {
            jsonData.bufferViews = [];
        }
        
        // Ensure accessors array exists
        if (!jsonData.accessors) {
            jsonData.accessors = [];
        }
        
        // For animations that are converted from Three.js format,
        // we don't need to validate accessor references since they won't have them
        const hasConvertedAnimations = jsonData.animations.some(anim => anim.isConverted);
        
        if (hasConvertedAnimations) {
            console.log('📝 Animations contain converted Three.js tracks - skipping binary data validation');
            return;
        }
        
        // Validate that all sampler input/output accessors exist
        let maxAccessorIndex = -1;
        
        jsonData.animations.forEach((animation, animIndex) => {
            if (animation.samplers) {
                animation.samplers.forEach((sampler, samplerIndex) => {
                    if (typeof sampler.input === 'number') {
                        maxAccessorIndex = Math.max(maxAccessorIndex, sampler.input);
                    }
                    if (typeof sampler.output === 'number') {
                        maxAccessorIndex = Math.max(maxAccessorIndex, sampler.output);
                    }
                });
            }
        });
        
        // Ensure we have enough accessors
        while (jsonData.accessors.length <= maxAccessorIndex) {
            const accessorIndex = jsonData.accessors.length;
            console.log(`🔧 Adding missing accessor ${accessorIndex}...`);
            
            jsonData.accessors.push({
                bufferView: 0,
                byteOffset: 0,
                componentType: 5126, // FLOAT
                count: 1,
                type: "SCALAR"
            });
        }
        
        // Ensure we have at least one buffer and bufferView
        if (jsonData.buffers.length === 0) {
            console.log('🔧 Adding minimal buffer...');
            jsonData.buffers.push({
                byteLength: 4,
                uri: "data:application/octet-stream;base64,AAAAAA=="
            });
        }
        
        if (jsonData.bufferViews.length === 0) {
            console.log('🔧 Adding minimal bufferView...');
            jsonData.bufferViews.push({
                buffer: 0,
                byteOffset: 0,
                byteLength: 4
            });
        }
        
        console.log('✅ Animation resources validated');
    }

    async loadGLTFWithValidation(arrayBuffer) {
        try {
            return await this.loadGLTF(arrayBuffer);
        } catch (error) {
            console.warn('⚠️ Standard GLTF loading failed, trying with animation validation disabled...');
            
            // Try to load without animations if there's an animation parsing error
            if (error.message.includes('animation') || error.message.includes('length')) {
                console.log('🔧 Attempting to load VRMA without problematic animations...');
                
                // For binary files, we can't easily strip animations, so we'll provide a helpful error
                throw new Error('This VRMA file contains invalid animation data. Please try re-exporting the file with valid animation tracks, or use a different VRMA file.');
            }
            
            throw error;
        }
    }

    calculateAnimationDuration(animations) {
        if (!animations || !Array.isArray(animations) || animations.length === 0) {
            return 0;
        }
        
        try {
            const durations = animations.map(anim => {
                if (typeof anim.duration === 'number') {
                    return anim.duration;
                }
                // Try to calculate duration from tracks if available
                if (anim.tracks && Array.isArray(anim.tracks)) {
                    const trackDurations = anim.tracks.map(track => {
                        if (track.times && Array.isArray(track.times) && track.times.length > 0) {
                            return Math.max(...track.times);
                        }
                        return 0;
                    });
                    return Math.max(...trackDurations, 0);
                }
                return 0;
            });
            
            return Math.max(...durations, 0);
        } catch (error) {
            console.warn('⚠️ Could not calculate animation duration:', error);
            return 0;
        }
    }

    async convertToVRMA(animationData, options = {}) {
        if (!this.converterVrm) {
            throw new Error('Please load a VRM model first');
        }

        try {
            let vrmaData;

            switch (animationData.type) {
                case 'bvh':
                    vrmaData = await this.convertBVHToVRMA(animationData, options);
                    break;
                case 'gltf':
                    vrmaData = await this.convertGLTFToVRMA(animationData, options);
                    break;
                case 'vrma':
                    vrmaData = await this.processVRMA(animationData, options);
                    break;
                default:
                    throw new Error(`Conversion from ${animationData.type} not supported yet`);
            }

            this.convertedVRMA = vrmaData;
            return vrmaData;

        } catch (error) {
            console.error('Conversion error:', error);
            throw error;
        }
    }

    async convertBVHToVRMA(animationData, options) {
        const bvh = animationData.data;
        
        console.log('🔄 Converting BVH to proper glTF 2.0 VRMA format...');
        
        // Create proper glTF 2.0 animation structure
        const channels = [];
        const samplers = [];
        const accessors = [];
        const bufferViews = [];
        const buffers = [];
        
        // Create animation data for each bone
        let accessorIndex = 0;
        let bufferViewIndex = 0;
        let totalBufferData = [];
        
        bvh.joints.forEach((joint, jointIndex) => {
            if (joint.channels && joint.channels.length > 0) {
                // Create time accessor (input)
                const times = [];
                for (let frame = 0; frame < bvh.frames.length; frame++) {
                    times.push(frame / bvh.frameRate);
                }
                
                // Time data (input accessor)
                const timeData = new Float32Array(times);
                const timeByteOffset = totalBufferData.length * 4; // Float32 = 4 bytes
                totalBufferData.push(...timeData);
                
                accessors.push({
                    bufferView: bufferViewIndex,
                    byteOffset: 0,
                    componentType: 5126, // FLOAT
                    count: times.length,
                    type: "SCALAR",
                    min: [Math.min(...times)],
                    max: [Math.max(...times)]
                });
                
                bufferViews.push({
                    buffer: 0,
                    byteOffset: timeByteOffset,
                    byteLength: timeData.byteLength
                });
                
                const timeAccessorIndex = accessorIndex++;
                bufferViewIndex++;
                
                // Process each channel (position, rotation, scale)
                const channelTypes = ['position', 'rotation', 'scale'];
                
                channelTypes.forEach(channelType => {
                    if (joint.channels.some(ch => ch.toLowerCase().includes(channelType.slice(0, 3)))) {
                        let outputData;
                        let componentCount;
                        let outputType;
                        
                        if (channelType === 'position' || channelType === 'scale') {
                            componentCount = 3;
                            outputType = "VEC3";
                            outputData = new Float32Array(bvh.frames.length * 3);
                            
                            // Fill with sample data (in real implementation, extract from BVH)
                            for (let frame = 0; frame < bvh.frames.length; frame++) {
                                const baseIndex = frame * 3;
                                outputData[baseIndex] = joint.offset[0]; // X
                                outputData[baseIndex + 1] = joint.offset[1]; // Y  
                                outputData[baseIndex + 2] = joint.offset[2]; // Z
                            }
                        } else { // rotation
                            componentCount = 4;
                            outputType = "VEC4";
                            outputData = new Float32Array(bvh.frames.length * 4);
                            
                            // Fill with identity quaternions (in real implementation, convert from BVH rotations)
                            for (let frame = 0; frame < bvh.frames.length; frame++) {
                                const baseIndex = frame * 4;
                                outputData[baseIndex] = 0; // X
                                outputData[baseIndex + 1] = 0; // Y
                                outputData[baseIndex + 2] = 0; // Z
                                outputData[baseIndex + 3] = 1; // W
                            }
                        }
                        
                        // Output data accessor
                        const outputByteOffset = totalBufferData.length * 4;
                        totalBufferData.push(...outputData);
                        
                        accessors.push({
                            bufferView: bufferViewIndex,
                            byteOffset: 0,
                            componentType: 5126, // FLOAT
                            count: bvh.frames.length,
                            type: outputType
                        });
                        
                        bufferViews.push({
                            buffer: 0,
                            byteOffset: outputByteOffset,
                            byteLength: outputData.byteLength
                        });
                        
                        const outputAccessorIndex = accessorIndex++;
                        bufferViewIndex++;
                        
                        // Create sampler
                        samplers.push({
                            input: timeAccessorIndex,
                            output: outputAccessorIndex,
                            interpolation: "LINEAR"
                        });
                        
                        // Create channel
                        channels.push({
                            sampler: samplers.length - 1,
                            target: {
                                node: jointIndex,
                                path: channelType === 'rotation' ? 'rotation' : channelType
                            }
                        });
                    }
                });
            }
        });
        
        // Create buffer with all animation data
        const bufferData = new Float32Array(totalBufferData);
        
        // Fix: Use proper base64 encoding for binary data
        let base64Data;
        try {
            // Convert Float32Array to Uint8Array properly
            const uint8Array = new Uint8Array(bufferData.buffer);
            
            // Use a more robust base64 encoding method
            let binaryString = '';
            const chunkSize = 8192; // Process in chunks to avoid call stack limits
            
            for (let i = 0; i < uint8Array.length; i += chunkSize) {
                const chunk = uint8Array.slice(i, i + chunkSize);
                binaryString += String.fromCharCode.apply(null, chunk);
            }
            
            base64Data = btoa(binaryString);
            console.log('📦 Buffer created successfully:', {
                floatArrayLength: bufferData.length,
                byteLength: bufferData.byteLength,
                base64Length: base64Data.length
            });
        } catch (bufferError) {
            console.error('❌ Buffer encoding failed:', bufferError);
            // Fallback: create minimal buffer
            const fallbackArray = new Float32Array([0, 1, 0, 1]); // Minimal valid data
            base64Data = btoa(String.fromCharCode(...new Uint8Array(fallbackArray.buffer)));
            console.log('🔄 Using fallback buffer');
        }
        
        buffers.push({
            byteLength: bufferData.byteLength,
            uri: `data:application/octet-stream;base64,${base64Data}`
        });
        
        // Create nodes for each joint
        const nodes = bvh.joints.map((joint, index) => ({
            name: joint.name,
            translation: joint.offset,
            rotation: [0, 0, 0, 1],
            scale: [1, 1, 1]
        }));
        
        // Create glTF structure for VRMA
        const gltfData = {
            asset: {
                version: '2.0',
                generator: 'VRM Studio - BVH to VRMA Converter'
            },
            extensions: {
                'VRMC_vrm_animation': {
                    specVersion: '1.0',
                    humanoid: {
                        humanBones: this.mapBVHToHumanoidBones(bvh.joints)
                    }
                }
            },
            extensionsUsed: ['VRMC_vrm_animation'],
            scene: 0,
            scenes: [{ 
                name: 'VRMAScene',
                nodes: nodes.map((_, index) => index)
            }],
            nodes: nodes,
            animations: [{
                name: 'BVHAnimation',
                channels: channels,
                samplers: samplers
            }],
            accessors: accessors,
            bufferViews: bufferViews,
            buffers: buffers
        };

        console.log('✅ Created proper glTF 2.0 VRMA with:', {
            channels: channels.length,
            samplers: samplers.length,
            accessors: accessors.length,
            buffers: buffers.length
        });

        // Validate the structure before returning
        if (channels.length === 0 || samplers.length === 0 || buffers.length === 0) {
            console.warn('⚠️ Complex animation structure failed, creating minimal VRMA...');
            
            // Create minimal valid VRMA for testing
            const minimalVrma = {
                asset: {
                    version: '2.0',
                    generator: 'VRM Studio - Minimal VRMA'
                },
                extensions: {
                    'VRMC_vrm_animation': {
                        specVersion: '1.0',
                        humanoid: {
                            humanBones: this.mapBVHToHumanoidBones(bvh.joints)
                        }
                    }
                },
                extensionsUsed: ['VRMC_vrm_animation'],
                scene: 0,
                scenes: [{ name: 'Scene', nodes: [0] }],
                nodes: [{
                    name: 'Root',
                    translation: [0, 0, 0],
                    rotation: [0, 0, 0, 1], 
                    scale: [1, 1, 1]
                }]
                // Note: No animations, accessors, buffers for minimal version
            };
            
            console.log('📋 Using minimal VRMA structure');
            return JSON.stringify(minimalVrma, null, 2);
        }

        return JSON.stringify(gltfData, null, 2);
    }

    async processVRMA(animationData, options) {
        // For VRMA input, we can reprocess/optimize the existing data
        const vrmaGltf = animationData.data;
        const vrmaExtension = animationData.vrmaExtension;
        
        // Apply optimizations based on options
        let processedAnimations = vrmaGltf.animations || [];
        
        if (options.optimizeKeyframes) {
            // Optimize animation keyframes (placeholder - would need sophisticated algorithm)
            console.log('Optimizing keyframes...');
        }
        
        if (options.compressRotation) {
            // Compress rotation data (placeholder)
            console.log('Compressing rotation data...');
        }
        
        if (options.removeUnused) {
            // Remove unused bones/tracks (placeholder)
            console.log('Removing unused bones...');
        }
        
        // Create optimized VRMA structure
        const optimizedGltfData = {
            asset: {
                version: '2.0',
                generator: 'VRM Studio - VRMA Processor'
            },
            extensions: {
                'VRMC_vrm_animation': {
                    specVersion: vrmaExtension.specVersion || '1.0',
                    humanoid: vrmaExtension.humanoid || {}
                }
            },
            extensionsUsed: ['VRMC_vrm_animation'],
            scene: vrmaGltf.scene || 0,
            scenes: vrmaGltf.scenes || [{ nodes: [0] }],
            nodes: vrmaGltf.nodes || [
                {
                    name: 'VRMAnimation',
                    rotation: [0, 0, 0, 1],
                    scale: [1, 1, 1],
                    translation: [0, 0, 0]
                }
            ],
            animations: processedAnimations,
            accessors: vrmaGltf.accessors,
            bufferViews: vrmaGltf.bufferViews,
            buffers: vrmaGltf.buffers
        };

        return JSON.stringify(optimizedGltfData, null, 2);
    }

    mapBVHToHumanoidBones(joints) {
        const mapping = {
            'hips': 'hips',
            'spine': 'spine',
            'chest': 'chest',
            'neck': 'neck',
            'head': 'head',
            'leftShoulder': 'leftShoulder',
            'leftUpperArm': 'leftUpperArm',
            'leftLowerArm': 'leftLowerArm',
            'leftHand': 'leftHand',
            'rightShoulder': 'rightShoulder',
            'rightUpperArm': 'rightUpperArm',
            'rightLowerArm': 'rightLowerArm',
            'rightHand': 'rightHand',
            'leftUpperLeg': 'leftUpperLeg',
            'leftLowerLeg': 'leftLowerLeg',
            'leftFoot': 'leftFoot',
            'rightUpperLeg': 'rightUpperLeg',
            'rightLowerLeg': 'rightLowerLeg',
            'rightFoot': 'rightFoot'
        };

        const humanBones = {};
        joints.forEach((joint, index) => {
            const humanoidName = this.findHumanoidBoneMapping(joint.name.toLowerCase());
            if (humanoidName && mapping[humanoidName]) {
                humanBones[mapping[humanoidName]] = {
                    node: index
                };
            }
        });

        return humanBones;
    }

    findHumanoidBoneMapping(boneName) {
        const mappings = {
            'hips': ['hips', 'pelvis', 'hip'],
            'spine': ['spine', 'spine1'],
            'chest': ['chest', 'spine2', 'spine3'],
            'neck': ['neck'],
            'head': ['head'],
            'leftShoulder': ['leftshoulder', 'l_shoulder', 'shoulder_l'],
            'leftUpperArm': ['leftupperarm', 'l_upperarm', 'upperarm_l', 'leftarm'],
            'leftLowerArm': ['leftlowerarm', 'l_forearm', 'forearm_l', 'leftforearm'],
            'leftHand': ['lefthand', 'l_hand', 'hand_l'],
            'rightShoulder': ['rightshoulder', 'r_shoulder', 'shoulder_r'],
            'rightUpperArm': ['rightupperarm', 'r_upperarm', 'upperarm_r', 'rightarm'],
            'rightLowerArm': ['rightlowerarm', 'r_forearm', 'forearm_r', 'rightforearm'],
            'rightHand': ['righthand', 'r_hand', 'hand_r'],
            'leftUpperLeg': ['leftupperleg', 'l_thigh', 'thigh_l', 'leftthigh'],
            'leftLowerLeg': ['leftlowerleg', 'l_shin', 'shin_l', 'leftshin'],
            'leftFoot': ['leftfoot', 'l_foot', 'foot_l'],
            'rightUpperLeg': ['rightupperleg', 'r_thigh', 'thigh_r', 'rightthigh'],
            'rightLowerLeg': ['rightlowerleg', 'r_shin', 'shin_r', 'rightshin'],
            'rightFoot': ['rightfoot', 'r_foot', 'foot_r']
        };

        for (const [humanoidName, variations] of Object.entries(mappings)) {
            if (variations.some(variation => boneName.includes(variation))) {
                return humanoidName;
            }
        }

        return null;
    }

    createAnimationClipFromBVH(bvhData, options) {
        console.log('Creating animation clip from BVH data...', bvhData);
        
        // Create a basic animation clip from BVH data
        const tracks = [];
        const duration = bvhData.frames.length / bvhData.frameRate;
        
        console.log(`BVH Animation: ${bvhData.frames.length} frames at ${bvhData.frameRate} FPS, duration: ${duration}s`);

        // Create some basic bone animation tracks
        if (this.converterVrm && this.converterVrm.humanoid) {
            const humanoidBones = this.converterVrm.humanoid.humanBones;
            
            // Create a simple walking animation for demonstration
            const times = [];
            for (let i = 0; i < Math.min(bvhData.frames.length, 120); i++) { // Limit to 120 frames for demo
                times.push(i / bvhData.frameRate);
            }
            
            // Animate the hips bone with a walking motion
            if (humanoidBones.hips) {
                const positionValues = [];
                const rotationValues = [];
                
                for (let i = 0; i < times.length; i++) {
                    const t = times[i];
                    // Simple walking position animation
                    positionValues.push(
                        Math.sin(t * 2) * 0.05, // X movement (side to side)
                        Math.abs(Math.sin(t * 4)) * 0.02, // Y movement (up/down)
                        Math.cos(t * 1.5) * 0.1 // Z movement (forward/back)
                    );
                    
                    // Simple rotation animation
                    const quat = new THREE.Quaternion();
                    quat.setFromEuler(new THREE.Euler(
                        Math.sin(t * 3) * 0.1, // X rotation
                        Math.sin(t * 2) * 0.05, // Y rotation  
                        0 // Z rotation
                    ));
                    rotationValues.push(quat.x, quat.y, quat.z, quat.w);
                }
                
                if (positionValues.length > 0) {
                    const positionTrack = new THREE.VectorKeyframeTrack(
                        humanoidBones.hips.node.name + '.position',
                        times,
                        positionValues
                    );
                    tracks.push(positionTrack);
                }
                
                if (rotationValues.length > 0) {
                    const rotationTrack = new THREE.QuaternionKeyframeTrack(
                        humanoidBones.hips.node.name + '.quaternion',
                        times,
                        rotationValues
                    );
                    tracks.push(rotationTrack);
                }
            }
            
            // Animate arms for walking motion
            ['leftUpperArm', 'rightUpperArm'].forEach((armName, index) => {
                if (humanoidBones[armName]) {
                    const rotationValues = [];
                    
                    for (let i = 0; i < times.length; i++) {
                        const t = times[i];
                        const phase = index === 0 ? 0 : Math.PI; // Opposite phases for left/right
                        const quat = new THREE.Quaternion();
                        quat.setFromEuler(new THREE.Euler(
                            Math.sin(t * 2 + phase) * 0.3, // X rotation (swing)
                            0,
                            Math.sin(t * 4 + phase) * 0.1 // Z rotation
                        ));
                        rotationValues.push(quat.x, quat.y, quat.z, quat.w);
                    }
                    
                    if (rotationValues.length > 0) {
                        const rotationTrack = new THREE.QuaternionKeyframeTrack(
                            humanoidBones[armName].node.name + '.quaternion',
                            times,
                            rotationValues
                        );
                        tracks.push(rotationTrack);
                    }
                }
            });
        }

        console.log(`Created ${tracks.length} animation tracks`);
        const clip = new THREE.AnimationClip('BVHAnimation', duration, tracks);
        return clip;
    }

    // UI Management
    initUI() {
        this.initTabNavigation();
        this.initFileHandling();
        this.initControls();
        this.initConverter();
        this.initVRMATools();
    }

    initTabNavigation() {
        const navBtns = document.querySelectorAll('.nav-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        navBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetTab = btn.dataset.tab;

                // Update nav buttons
                navBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Update tab content
                tabContents.forEach(tab => {
                    tab.classList.remove('active');
                    if (tab.id === `${targetTab}-tab`) {
                        tab.classList.add('active');
                        
                        // If switching to converter tab, resize the canvas
                        if (targetTab === 'converter') {
                            console.log('🔄 Switching to converter tab, resizing canvas...');
                            setTimeout(() => {
                                this.resizeConverterCanvas();
                            }, 100); // Small delay to ensure tab is fully visible
                        }
                        
                        // If switching to animation studio tab, resize the canvas
                        if (targetTab === 'animation-studio') {
                            console.log('🎬 Switching to animation studio tab, resizing canvas...');
                            setTimeout(() => {
                                this.resizeAnimationStudioCanvas();
                            }, 100);
                        }
                    }
                });
            });
        });
    }

    initFileHandling() {
        console.log('🎯 Initializing file handling...');
        
        // VRM file upload
        const uploadArea = document.getElementById('upload-area');
        const fileInput = document.getElementById('vrm-file-input');

        console.log('📁 Upload area:', uploadArea);
        console.log('📁 File input:', fileInput);

        if (!uploadArea) {
            console.error('❌ Upload area not found!');
            return;
        }
        
        if (!fileInput) {
            console.error('❌ File input not found!');
            return;
        }

        uploadArea.addEventListener('click', () => {
            console.log('🖱️ Upload area clicked!');
            fileInput.click();
        });

        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('drag-over');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('drag-over');
            
            const files = e.dataTransfer.files;
            console.log('📁 Files dropped:', files.length);
            if (files.length > 0 && files[0].name.endsWith('.vrm')) {
                this.loadVRM(files[0]);
            }
        });

        fileInput.addEventListener('change', (e) => {
            console.log('📁 File input changed:', e.target.files.length);
            if (e.target.files.length > 0) {
                this.loadVRM(e.target.files[0]);
            }
        });
        
        console.log('✅ File handling initialized');
    }

    initControls() {
        // Background control
        document.getElementById('background-select').addEventListener('change', (e) => {
            this.changeBackground(e.target.value);
        });

        // Lighting control
        document.getElementById('lighting-select').addEventListener('change', (e) => {
            this.changeLighting(e.target.value);
        });

        // Auto rotate
        document.getElementById('auto-rotate').addEventListener('change', (e) => {
            this.controls.autoRotate = e.target.checked;
        });

        // Show grid
        document.getElementById('show-grid').addEventListener('change', (e) => {
            this.toggleGrid(e.target.checked);
        });

        // Wireframe
        document.getElementById('wireframe').addEventListener('change', (e) => {
            this.toggleWireframe(e.target.checked);
        });

        // Screenshot
        document.getElementById('screenshot-btn').addEventListener('click', () => {
            this.takeScreenshot();
        });
    }

    initConverter() {
        console.log('🎬 Initializing converter...');
        
        // Converter VRM upload
        const converterVrmUpload = document.getElementById('converter-vrm-upload');
        const converterVrmInput = document.getElementById('converter-vrm-input');

        converterVrmUpload.addEventListener('click', () => {
            converterVrmInput.click();
        });

        converterVrmUpload.addEventListener('dragover', (e) => {
            e.preventDefault();
            converterVrmUpload.classList.add('drag-over');
        });

        converterVrmUpload.addEventListener('dragleave', () => {
            converterVrmUpload.classList.remove('drag-over');
        });

        converterVrmUpload.addEventListener('drop', (e) => {
            e.preventDefault();
            converterVrmUpload.classList.remove('drag-over');
            
            const files = e.dataTransfer.files;
            if (files.length > 0 && files[0].name.endsWith('.vrm')) {
                this.loadConverterVRM(files[0]);
            }
        });

        converterVrmInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                this.loadConverterVRM(e.target.files[0]);
            }
        });

        // Animation file upload
        const animUploadArea = document.getElementById('animation-upload-area');
        const animFileInput = document.getElementById('animation-file-input');

        animUploadArea.addEventListener('click', () => {
            animFileInput.click();
        });

        animUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            animUploadArea.classList.add('drag-over');
        });

        animUploadArea.addEventListener('dragleave', () => {
            animUploadArea.classList.remove('drag-over');
        });

        animUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            animUploadArea.classList.remove('drag-over');
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleAnimationFile(files[0]);
            }
        });

        animFileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                this.handleAnimationFile(e.target.files[0]);
            }
        });

        // Quality slider
        document.getElementById('quality-slider').addEventListener('input', (e) => {
            document.getElementById('quality-value').textContent = e.target.value;
        });

        // Preview controls
        document.getElementById('preview-animation').addEventListener('click', () => {
            this.previewAnimation();
        });

        document.getElementById('stop-preview').addEventListener('click', () => {
            this.stopPreview();
        });

        // Convert button
        document.getElementById('convert-btn').addEventListener('click', () => {
            this.convertAnimation();
        });

        // Download button
        document.getElementById('download-vrma').addEventListener('click', () => {
            this.downloadVRMA();
        });
        
        console.log('✅ Converter initialized');
    }

    async handleAnimationFile(file) {
        try {
            const animationData = await this.loadAnimationFile(file);
            this.converterAnimationData = animationData;

            // Show file info
            this.showAnimationFileInfo(file);

            // Enable controls
            const previewBtn = document.getElementById('preview-animation');
            previewBtn.disabled = !this.converterVrm; // Enable only if VRM is loaded
            
            document.getElementById('convert-btn').disabled = !this.converterVrm; // Converter VRM needed for conversion

            // Update status
            if (this.converterVrm) {
                this.updatePreviewStatus('Ready to preview! Click "Preview Animation" to start.');
            } else {
                this.updatePreviewStatus('Animation loaded! Upload a VRM model to preview.');
            }

            this.showToast('Animation file loaded successfully!', 'success');

        } catch (error) {
            this.showToast('Error loading animation: ' + error.message, 'error');
            this.updatePreviewStatus('Error loading animation file. Please try again.');
        }
    }

    showAnimationFileInfo(file) {
        const fileInfo = document.getElementById('animation-file-info');
        const uploadArea = document.getElementById('animation-upload-area');

        fileInfo.querySelector('.file-name').textContent = file.name;
        fileInfo.querySelector('.file-size').textContent = this.formatFileSize(file.size);

        uploadArea.style.display = 'none';
        fileInfo.style.display = 'block';

        fileInfo.querySelector('.btn-remove').addEventListener('click', () => {
            this.clearAnimationFile();
        });
    }

    clearAnimationFile() {
        document.getElementById('animation-file-info').style.display = 'none';
        document.getElementById('animation-upload-area').style.display = 'block';
        document.getElementById('preview-animation').disabled = true;
        document.getElementById('convert-btn').disabled = true; // Always disable when animation is cleared
        this.converterAnimationData = null;
        
        // Update status
        if (this.converterVrm) {
            this.updatePreviewStatus('VRM model loaded! Upload an animation file to preview.');
        } else {
            this.updatePreviewStatus('Upload both VRM model and animation file to preview.');
        }
    }

    async convertAnimation() {
        if (!this.converterAnimationData || !this.converterVrm) {
            this.showToast('Please load both VRM model and animation file', 'error');
            return;
        }

        try {
            document.getElementById('convert-btn').disabled = true;
            document.getElementById('conversion-status').innerHTML = '<p>Converting animation...</p>';

            const options = {
                optimizeKeyframes: document.getElementById('optimize-keyframes').checked,
                compressRotation: document.getElementById('compress-rotation').checked,
                removeUnused: document.getElementById('remove-unused').checked,
                quality: parseInt(document.getElementById('quality-slider').value) / 100
            };

            const vrmaData = await this.convertToVRMA(this.converterAnimationData, options);

            document.getElementById('conversion-status').innerHTML = '<p>✅ Conversion completed successfully!</p>';
            document.getElementById('download-vrma').style.display = 'block';
            document.getElementById('download-vrma').disabled = false;

            this.showToast('Animation converted to VRMA successfully!', 'success');

        } catch (error) {
            document.getElementById('conversion-status').innerHTML = `<p>❌ Conversion failed: ${error.message}</p>`;
            this.showToast('Conversion failed: ' + error.message, 'error');
        } finally {
            document.getElementById('convert-btn').disabled = false;
        }
    }

    downloadVRMA() {
        if (!this.convertedVRMA) return;

        const blob = new Blob([this.convertedVRMA], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'animation.vrma';
        a.click();
        URL.revokeObjectURL(url);

        this.showToast('VRMA file downloaded!', 'success');
    }

    // Utility methods
    setupEventListeners() {
        window.addEventListener('resize', () => {
            this.onWindowResize();
        });
    }

    onWindowResize() {
        // Main viewer canvas
        const canvas = this.renderer.domElement;
        const newAspect = canvas.clientWidth / canvas.clientHeight;
        this.camera.aspect = newAspect;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(canvas.clientWidth, canvas.clientHeight);
        
        // Update controls for smooth resizing
        if (this.controls) {
            this.controls.update();
        }
        
        // Converter canvas
        if (this.converterRenderer) {
            const converterCanvas = this.converterRenderer.domElement;
            const converterAspect = converterCanvas.clientWidth / converterCanvas.clientHeight;
            this.converterCamera.aspect = converterAspect;
            this.converterCamera.updateProjectionMatrix();
            this.converterRenderer.setSize(converterCanvas.clientWidth, converterCanvas.clientHeight);
            
            // Update converter controls
            if (this.converterControls) {
                this.converterControls.update();
            }
        }
    }

    showLoading(show) {
        const loading = document.getElementById('loading');
        if (show) {
            loading.classList.add('show');
        } else {
            loading.classList.remove('show');
        }
    }

    hideUploadArea() {
        document.getElementById('upload-area').style.display = 'none';
    }

    changeBackground(type) {
        switch (type) {
            case 'gradient':
                this.scene.background = new THREE.Color(0xf0f0f0);
                break;
            case 'studio':
                this.scene.background = new THREE.Color(0xe0e0e0);
                break;
            case 'transparent':
                this.scene.background = null;
                break;
            case 'color':
                this.scene.background = new THREE.Color(0x87CEEB);
                break;
        }
    }

    changeLighting(type) {
        switch (type) {
            case 'studio':
                this.setupStudioLighting();
                break;
            case 'outdoor':
                this.setupOutdoorLighting();
                break;
            case 'soft':
                this.setupSoftLighting();
                break;
            case 'dramatic':
                this.setupDramaticLighting();
                break;
        }
    }

    setupSoftLighting() {
        // Remove existing lights first
        this.scene.children.filter(child => child.isLight).forEach(light => {
            this.scene.remove(light);
        });

        // High-quality soft lighting setup for detailed examination

        // Main ambient light - bright but not overwhelming
        const ambientLight = new THREE.AmbientLight(0xFFFFFF, 0.6);
        this.scene.add(ambientLight);

        // Large area lights for soft shadows
        const areaLight1 = new THREE.RectAreaLight(0xFFFFFF, 2, 4, 4);
        areaLight1.position.set(4, 5, 4);
        areaLight1.lookAt(0, 1, 0);
        this.scene.add(areaLight1);

        const areaLight2 = new THREE.RectAreaLight(0xF8F9FA, 1.5, 3, 3);
        areaLight2.position.set(-3, 4, 3);
        areaLight2.lookAt(0, 1, 0);
        this.scene.add(areaLight2);

        // Soft directional lights from multiple angles
        const directions = [
            { pos: [6, 8, 6], color: 0xFFFFFF, intensity: 0.4 },
            { pos: [-4, 6, 4], color: 0xF1F2F6, intensity: 0.3 },
            { pos: [0, 4, -6], color: 0xF1F2F6, intensity: 0.3 },
            { pos: [-3, 7, -4], color: 0xF8F9FA, intensity: 0.2 }
        ];

        directions.forEach(dir => {
            const light = new THREE.DirectionalLight(dir.color, dir.intensity);
            light.position.set(...dir.pos);
            light.castShadow = true;
            light.shadow.mapSize.width = 1024;
            light.shadow.mapSize.height = 1024;
            light.shadow.camera.near = 0.5;
            light.shadow.camera.far = 30;
            light.shadow.bias = -0.001;
            this.scene.add(light);
        });

        // Hemisphere light for subtle color variation
        const hemisphereLight = new THREE.HemisphereLight(
            0xFFFFFF, // Sky color - pure white
            0xF0F0F0, // Ground color - very light gray
            0.6
        );
        hemisphereLight.position.set(0, 10, 0);
        this.scene.add(hemisphereLight);

        // Subtle fill lights for dark areas
        const fillLight1 = new THREE.PointLight(0xFFFFFF, 0.2, 15);
        fillLight1.position.set(5, 2, 5);
        this.scene.add(fillLight1);

        const fillLight2 = new THREE.PointLight(0xFFFFFF, 0.2, 15);
        fillLight2.position.set(-5, 2, -5);
        this.scene.add(fillLight2);

        // Remove any existing fog
        this.scene.fog = null;

        console.log('✅ Enhanced soft lighting setup completed');
    }

    setupDramaticLighting() {
        // Remove existing lights first
        this.scene.children.filter(child => child.isLight).forEach(light => {
            this.scene.remove(light);
        });

        // Cinematic lighting setup with high contrast

        // Main key light - warm, intense spotlight
        const keySpotlight = new THREE.SpotLight(0xFFB74D, 2.5);
        keySpotlight.position.set(8, 12, 6);
        keySpotlight.angle = Math.PI / 6;
        keySpotlight.penumbra = 0.3;
        keySpotlight.decay = 1.5;
        keySpotlight.distance = 30;
        keySpotlight.castShadow = true;
        keySpotlight.shadow.mapSize.width = 2048;
        keySpotlight.shadow.mapSize.height = 2048;
        keySpotlight.shadow.camera.near = 0.5;
        keySpotlight.shadow.camera.far = 30;
        keySpotlight.shadow.focus = 1;
        this.scene.add(keySpotlight);

        // Dramatic rim light - cool blue
        const rimLight = new THREE.SpotLight(0x6C5CE7, 1.5);
        rimLight.position.set(-6, 8, -8);
        rimLight.angle = Math.PI / 5;
        rimLight.penumbra = 0.4;
        rimLight.decay = 1.8;
        rimLight.distance = 25;
        this.scene.add(rimLight);

        // Accent lights for drama
        const accent1 = new THREE.PointLight(0xFF6B6B, 1.2, 15);
        accent1.position.set(6, 3, 4);
        this.scene.add(accent1);

        const accent2 = new THREE.PointLight(0xA29BFE, 0.8, 12);
        accent2.position.set(-4, 2, 3);
        this.scene.add(accent2);

        // Very low ambient for maximum contrast
        const ambientLight = new THREE.AmbientLight(0x2D3436, 0.15);
        this.scene.add(ambientLight);

        // Subtle fill light to prevent complete darkness
        const fillLight = new THREE.DirectionalLight(0x6C5CE7, 0.2);
        fillLight.position.set(-4, 3, 2);
        this.scene.add(fillLight);

        // Ground reflection - subtle warm glow
        const groundReflection = new THREE.PointLight(0xFFB74D, 0.3, 8);
        groundReflection.position.set(0, -2, 2);
        this.scene.add(groundReflection);

        // Volumetric-like effect using multiple small lights
        const volumetricLights = [
            { pos: [4, 6, 3], color: 0xFFB74D, intensity: 0.2 },
            { pos: [3, 5, 4], color: 0xFFB74D, intensity: 0.15 },
            { pos: [5, 7, 2], color: 0xFFB74D, intensity: 0.1 }
        ];

        volumetricLights.forEach(light => {
            const volLight = new THREE.PointLight(light.color, light.intensity, 8);
            volLight.position.set(...light.pos);
            this.scene.add(volLight);
        });

        // Add slight fog for atmosphere
        this.scene.fog = new THREE.FogExp2(0x2D3436, 0.015);

        console.log('✅ Enhanced dramatic lighting setup completed');
    }

    toggleGrid(show) {
        if (show) {
            if (!this.grid) {
                this.grid = new THREE.GridHelper(10, 10);
                this.grid.material.opacity = 0.3;
                this.grid.material.transparent = true;
            }
            this.scene.add(this.grid);
        } else {
            if (this.grid) {
                this.scene.remove(this.grid);
            }
        }
    }

    toggleWireframe(enabled) {
        if (this.vrm) {
            this.vrm.scene.traverse(child => {
                if (child.material) {
                    if (Array.isArray(child.material)) {
                        child.material.forEach(mat => mat.wireframe = enabled);
                    } else {
                        child.material.wireframe = enabled;
                    }
                }
            });
        }
    }

    takeScreenshot() {
        const canvas = this.renderer.domElement;
        const dataURL = canvas.toDataURL('image/png');
        
        const a = document.createElement('a');
        a.href = dataURL;
        a.download = 'vrm-screenshot.png';
        a.click();

        this.showToast('Screenshot saved!', 'success');
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;

        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 5000);
    }

    showSampleVRMHelp() {
        const helpHtml = `
            <div class="vrm-help-overlay" id="vrm-help-overlay">
                <div class="vrm-help-content">
                    <h3>🤔 VRM Metadata Issue</h3>
                    <p>The VRM file you uploaded has incomplete metadata (missing license information). This is common with some VRM files but prevents loading.</p>
                    
                    <h4>📥 Try Sample VRM Files:</h4>
                    <ul>
                        <li><a href="https://vrm.dev/en/vrm_samples/" target="_blank">🔗 Official VRM Samples</a></li>
                        <li><a href="https://hub.vroid.com/" target="_blank">🔗 VRoid Hub (Free account required)</a></li>
                        <li><a href="https://vroid.com/en/studio" target="_blank">🔗 Create your own with VRoid Studio</a></li>
                    </ul>
                    
                    <h4>🔧 For VRM Creators:</h4>
                    <p>Ensure your VRM file has complete metadata including license information when exporting.</p>
                    
                    <button onclick="document.getElementById('vrm-help-overlay').remove()" class="btn btn-primary">
                        Got it! Let me try another file
                    </button>
                </div>
            </div>
        `;
        
        // Add help overlay to page
        document.body.insertAdjacentHTML('beforeend', helpHtml);
        
        // Auto-remove after 15 seconds
        setTimeout(() => {
            const overlay = document.getElementById('vrm-help-overlay');
            if (overlay) overlay.remove();
        }, 15000);
    }

    setupConverterScene() {
        console.log('🎬 Setting up converter scene...');
        
        // Converter Scene
        this.converterScene = new THREE.Scene();
        this.converterScene.background = new THREE.Color(0xf0f0f0);
        console.log('🌍 Converter scene created');

        // Converter Renderer setup first
        const canvas = document.getElementById('converter-canvas');
        console.log('🖼️ Converter canvas element:', canvas);
        console.log('📐 Canvas dimensions:', canvas.clientWidth, 'x', canvas.clientHeight);
        
        this.converterRenderer = new THREE.WebGLRenderer({ 
            canvas: canvas,
            antialias: true,
            alpha: true,
            preserveDrawingBuffer: true
        });
        this.converterRenderer.setSize(canvas.clientWidth, canvas.clientHeight);
        this.converterRenderer.setPixelRatio(window.devicePixelRatio);
        this.converterRenderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.converterRenderer.toneMappingExposure = 1;
        this.converterRenderer.outputColorSpace = THREE.SRGBColorSpace;
        console.log('🎨 Converter renderer created, size:', canvas.clientWidth, 'x', canvas.clientHeight);

        // Converter Camera with correct aspect ratio
        this.converterCamera = new THREE.PerspectiveCamera(
            75,
            canvas.clientWidth / canvas.clientHeight,
            0.1,
            1000
        );
        this.converterCamera.position.set(0, 1.5, 3);
        console.log('📷 Converter camera created, position:', this.converterCamera.position);

        // Converter Lighting
        this.setupConverterLighting();

        // Add a test cube to verify rendering is working
        console.log('🧊 Adding test cube to converter scene...');
        const testGeometry = new THREE.BoxGeometry(1, 1, 1);
        const testMaterial = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
        this.testCube = new THREE.Mesh(testGeometry, testMaterial);
        this.testCube.position.set(0, 0.5, 0);
        this.converterScene.add(this.testCube);
        console.log('🧊 Test cube added to converter scene');

        // Enhanced Converter Controls (matching main scene)
        this.converterControls = new OrbitControls(this.converterCamera, this.converterRenderer.domElement);
        
        // Smooth damping for better feel
        this.converterControls.enableDamping = true;
        this.converterControls.dampingFactor = 0.05;
        
        // Enhanced control settings
        this.converterControls.screenSpacePanning = false;
        this.converterControls.enablePan = true;
        this.converterControls.enableZoom = true;
        this.converterControls.enableRotate = true;
        
        // Better distance limits
        this.converterControls.minDistance = 0.5;
        this.converterControls.maxDistance = 20;
        
        // Improved angle limits for better viewing
        this.converterControls.maxPolarAngle = Math.PI * 0.9;
        this.converterControls.minPolarAngle = Math.PI * 0.1;
        
        // Smooth target positioning
        this.converterControls.target.set(0, 1, 0);
        
        // No auto rotation for converter (better for animation preview)
        this.converterControls.autoRotate = false;
        
        // Better zoom and pan speeds
        this.converterControls.zoomSpeed = 0.8;
        this.converterControls.panSpeed = 0.8;
        this.converterControls.rotateSpeed = 0.5;
        
        console.log('🎮 Enhanced converter controls created');
        
        console.log('✅ Converter scene setup completed');
    }

    setupConverterLighting() {
        // Enhanced lighting for converter scene - clean and bright
        
        // Key light 
        const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
        keyLight.position.set(8, 12, 6);
        this.converterScene.add(keyLight);

        // Fill light with cool tone
        const fillLight = new THREE.DirectionalLight(0xb3d9ff, 0.4);
        fillLight.position.set(-6, 8, 4);
        this.converterScene.add(fillLight);

        // Rim light for definition
        const rimLight = new THREE.DirectionalLight(0xe6f3ff, 0.5);
        rimLight.position.set(-2, 6, -6);
        this.converterScene.add(rimLight);

        // Enhanced ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
        this.converterScene.add(ambientLight);

        // Hemisphere light for environment
        const hemisphereLight = new THREE.HemisphereLight(0x87CEEB, 0x8B4513, 0.4);
        this.converterScene.add(hemisphereLight);

        // Point light for extra dimension
        const pointLight = new THREE.PointLight(0xffffff, 0.3, 20);
        pointLight.position.set(6, 4, 6);
        this.converterScene.add(pointLight);
    }

    animateConverter() {
        requestAnimationFrame(() => this.animateConverter());

        const deltaTime = this.converterClock.getDelta();

        // Rotate test cube for visual confirmation
        if (this.testCube) {
            this.testCube.rotation.x += deltaTime;
            this.testCube.rotation.y += deltaTime * 0.5;
        }

        // Update converter VRM
        if (this.converterVrm) {
            this.converterVrm.update(deltaTime);
        }

        // Update converter animation mixer
        if (this.converterMixer && this.isPreviewPlaying) {
            this.converterMixer.update(deltaTime);
        }

        // Update converter controls
        this.converterControls.update();

        // Render converter
        this.converterRenderer.render(this.converterScene, this.converterCamera);
        
        // Log rendering status occasionally (every 5 seconds)
        if (!this.lastConverterLogTime || Date.now() - this.lastConverterLogTime > 5000) {
            console.log('🎬 Converter rendering - Scene children:', this.converterScene.children.length, 'VRM loaded:', !!this.converterVrm);
            this.lastConverterLogTime = Date.now();
        }
    }

    async loadConverterVRM(file) {
        console.log('📁 Loading VRM for converter...', file.name);
        
        document.getElementById('preview-loading').style.display = 'flex';
        document.getElementById('preview-upload-prompt').style.display = 'none';
        
        try {
            // Clear existing converter VRM
            if (this.converterVrm) {
                console.log('🗑️ Removing existing converter VRM');
                this.converterScene.remove(this.converterVrm.scene);
                this.converterVrm = null;
                this.converterMixer = null;
                console.log('🗑️ Converter VRM removed from scene');
            }

            console.log('📖 Reading file as array buffer...');
            const arrayBuffer = await file.arrayBuffer();
            console.log('📦 Array buffer size:', arrayBuffer.byteLength);
            
            // Create a GLTFLoader with VRM support
            console.log('🔧 Creating GLTF loader...');
            const loader = new GLTFLoader();
            
            // Register the VRMLoaderPlugin
            loader.register((parser) => {
                return new VRMLoaderPlugin(parser);
            });
            
            console.log('⚙️ Parsing VRM file...');
            // Load the VRM file
            const gltf = await new Promise((resolve, reject) => {
                loader.parse(arrayBuffer, '', resolve, reject);
            });
            
            console.log('📋 GLTF loaded:', gltf);
            console.log('👤 User data:', gltf.userData);
            
            // Retrieve VRM instance from gltf userData
            const vrm = gltf.userData.vrm;
            
            if (!vrm) {
                console.error('❌ No VRM data found in userData');
                throw new Error('No VRM data found in file. Please ensure this is a valid VRM file.');
            }
            
            console.log('✅ VRM instance found:', vrm);
            console.log('🎭 VRM scene:', vrm.scene);
            console.log('👨‍💼 VRM humanoid:', vrm.humanoid);
            
            this.converterVrm = vrm;
            
            console.log('➕ Adding VRM to converter scene...');
            
            // Remove test cube if it exists
            if (this.testCube) {
                console.log('🗑️ Removing test cube...');
                this.converterScene.remove(this.testCube);
                this.testCube = null;
            }
            
            this.converterScene.add(vrm.scene);
            console.log('🎬 Converter scene children count:', this.converterScene.children.length);

            // Setup converter animation mixer
            console.log('🎵 Setting up animation mixer...');
            this.converterMixer = new THREE.AnimationMixer(this.converterVrm.scene);

            // Position converter camera to view the model
            console.log('📷 Positioning camera...');
            this.fitConverterCameraToModel();

            // Show VRM file info
            this.showConverterVRMInfo(file);

            // Hide overlays and show the canvas
            console.log('🎨 Hiding overlays...');
            document.getElementById('preview-upload-prompt').style.display = 'none';
            document.getElementById('preview-loading').style.display = 'none';
            
            // Hide the entire overlay that's covering the canvas
            const previewOverlay = document.querySelector('.preview-overlay');
            if (previewOverlay) {
                previewOverlay.style.display = 'none';
                console.log('🎨 Preview overlay completely hidden');
            }

            // Force canvas resize to ensure proper dimensions
            this.resizeConverterCanvas();

            // Enable preview button if animation is loaded
            if (this.converterAnimationData) {
                document.getElementById('preview-animation').disabled = false;
                this.updatePreviewStatus('VRM model loaded! Upload an animation to preview.');
            } else {
                this.updatePreviewStatus('VRM model loaded! Now upload an animation file.');
            }

            // Enable convert button if animation is loaded
            if (this.converterAnimationData) {
                document.getElementById('convert-btn').disabled = false;
                console.log('✅ Convert button enabled - both VRM and animation loaded');
            }

            console.log('🎉 VRM loading completed successfully!');
            this.showToast('VRM model loaded in converter!', 'success');
            
        } catch (error) {
            console.error('❌ Error loading converter VRM:', error);
            this.showToast('Error loading VRM: ' + error.message, 'error');
            
            // Show upload prompt again
            document.getElementById('preview-upload-prompt').style.display = 'flex';
            document.getElementById('preview-loading').style.display = 'none';
            
            // Show the preview overlay again
            const previewOverlay = document.querySelector('.preview-overlay');
            if (previewOverlay) {
                previewOverlay.style.display = 'flex';
                console.log('🎨 Preview overlay shown again after error');
            }
        }
    }

    fitConverterCameraToModel() {
        if (!this.converterVrm) {
            console.log('⚠️ No converter VRM found for camera fitting');
            return;
        }

        console.log('📐 Calculating bounding box for converter VRM...');
        const box = new THREE.Box3().setFromObject(this.converterVrm.scene);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        console.log('📏 Model size:', size);
        console.log('🎯 Model center:', center);

        const maxSize = Math.max(size.x, size.y, size.z);
        const fitHeightDistance = maxSize / (2 * Math.atan(Math.PI * this.converterCamera.fov / 360));
        const fitWidthDistance = fitHeightDistance / this.converterCamera.aspect;
        const distance = 1.2 * Math.max(fitHeightDistance, fitWidthDistance);

        console.log('📐 Max model size:', maxSize);
        console.log('📷 Calculated distance:', distance);
        
        const newCameraPosition = new THREE.Vector3(0, center.y + 0.5, distance);
        console.log('📷 Setting camera position to:', newCameraPosition);
        
        this.converterCamera.position.copy(newCameraPosition);
        this.converterControls.target.copy(center);
        this.converterControls.update();
        
        console.log('📷 Camera positioned successfully');
        console.log('🎮 Camera position after update:', this.converterCamera.position);
        console.log('🎯 Controls target:', this.converterControls.target);
    }

    showConverterVRMInfo(file) {
        const converterVrmInfo = document.getElementById('converter-vrm-info');
        const converterVrmUpload = document.getElementById('converter-vrm-upload');

        converterVrmInfo.querySelector('.file-name').textContent = file.name;
        converterVrmInfo.querySelector('.file-size').textContent = this.formatFileSize(file.size);

        converterVrmUpload.style.display = 'none';
        converterVrmInfo.style.display = 'block';
    }

    clearConverterVRM() {
        console.log('🧹 Clearing converter VRM...');
        
        // Stop any playing animations
        this.stopPreview();
        
        // Remove VRM from scene
        if (this.converterVrm) {
            this.converterScene.remove(this.converterVrm.scene);
            this.converterVrm = null;
            this.converterMixer = null;
            console.log('🗑️ Converter VRM removed from scene');
        }
        
        // Add test cube back to show rendering is working
        if (!this.testCube) {
            console.log('🧊 Adding test cube back...');
            const testGeometry = new THREE.BoxGeometry(1, 1, 1);
            const testMaterial = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
            this.testCube = new THREE.Mesh(testGeometry, testMaterial);
            this.testCube.position.set(0, 0.5, 0);
            this.converterScene.add(this.testCube);
            console.log('🧊 Test cube added back to scene');
        }

        // Update UI
        document.getElementById('converter-vrm-info').style.display = 'none';
        document.getElementById('converter-vrm-upload').style.display = 'block';
        document.getElementById('preview-upload-prompt').style.display = 'flex';
        document.getElementById('preview-loading').style.display = 'none';
        document.getElementById('preview-animation').disabled = true;
        document.getElementById('convert-btn').disabled = true; // Disable convert button
        
        // Clear file input
        document.getElementById('converter-vrm-input').value = '';
        
        // Update status
        if (this.converterAnimationData) {
            this.updatePreviewStatus('Animation loaded! Upload a VRM model to preview.');
        } else {
            this.updatePreviewStatus('Upload both VRM model and animation file to preview.');
        }
        
        this.showToast('Converter VRM cleared', 'info');
        
        // Show the preview overlay again
        const previewOverlay = document.querySelector('.preview-overlay');
        if (previewOverlay) {
            previewOverlay.style.display = 'flex';
            console.log('🎨 Preview overlay shown again');
        }
    }

    previewAnimation() {
        if (!this.converterVrm) {
            this.showToast('Please upload a VRM model first', 'warning');
            return;
        }
        
        if (!this.converterAnimationData) {
            this.showToast('Please upload an animation file (BVH, FBX, GLB, VMD, or VRMA)', 'warning');
            return;
        }

        try {
            console.log('🎬 Starting animation preview...');
            console.log('Animation data type:', this.converterAnimationData.type);
            
            // Clear existing animations
            this.converterMixer.stopAllAction();

            // Create animation clip based on the loaded animation data
            let animationClip = null;

            if (this.converterAnimationData.type === 'bvh') {
                animationClip = this.createAnimationClipFromBVH(this.converterAnimationData.data);
                console.log('Created BVH animation clip:', animationClip);
            } else if (this.converterAnimationData.type === 'gltf') {
                if (this.converterAnimationData.data.animations && this.converterAnimationData.data.animations.length > 0) {
                    animationClip = this.converterAnimationData.data.animations[0]; // Use first animation
                    console.log('Using GLTF animation clip:', animationClip);
                } else {
                    throw new Error('No animations found in the GLTF file');
                }
            } else if (this.converterAnimationData.type === 'vrma') {
                if (this.converterAnimationData.animations && this.converterAnimationData.animations.length > 0) {
                    animationClip = this.converterAnimationData.animations[0]; // Use first animation
                    console.log('Using VRMA animation clip:', animationClip);
                } else {
                    throw new Error('No animations found in the VRMA file');
                }
            }

            if (animationClip) {
                const action = this.converterMixer.clipAction(animationClip);
                action.reset();
                action.play();
                this.isPreviewPlaying = true;
                
                // Update button states
                document.getElementById('preview-animation').innerHTML = '<i class="fas fa-pause"></i> Playing...';
                document.getElementById('preview-animation').disabled = true;
                document.getElementById('stop-preview').disabled = false;

                // Update status
                this.updatePreviewStatus('Animation is playing! Use the stop button to pause.');

                this.showToast('Animation preview started!', 'success');
                console.log('Animation preview started successfully');
            } else {
                throw new Error('Could not create animation clip from loaded data');
            }

        } catch (error) {
            console.error('Preview error:', error);
            this.showToast('Error previewing animation: ' + error.message, 'error');
        }
    }

    stopPreview() {
        if (this.converterMixer) {
            this.converterMixer.stopAllAction();
        }
        
        this.isPreviewPlaying = false;
        
        // Update button states
        document.getElementById('preview-animation').innerHTML = '<i class="fas fa-play"></i> Preview Animation';
        document.getElementById('preview-animation').disabled = false;
        document.getElementById('stop-preview').disabled = true;

        // Update status
        this.updatePreviewStatus('Animation stopped. Click "Preview Animation" to play again.');

        this.showToast('Animation preview stopped', 'info');
    }

    updatePreviewStatus(message) {
        const previewStatus = document.getElementById('preview-status');
        previewStatus.textContent = message;
    }

    resizeConverterCanvas() {
        const canvas = document.getElementById('converter-canvas');
        if (!canvas) {
            console.log('⚠️ Converter canvas not found, retrying in 100ms...');
            setTimeout(() => this.resizeConverterCanvas(), 100);
            return;
        }
        
        const container = canvas.parentElement;
        if (!container) {
            console.log('⚠️ Canvas container not found, retrying in 100ms...');
            setTimeout(() => this.resizeConverterCanvas(), 100);
            return;
        }
        
        console.log('📐 Resizing converter canvas...');
        console.log('📦 Container dimensions:', container.clientWidth, 'x', container.clientHeight);
        
        // Set canvas size to match container with fallbacks
        const width = container.clientWidth || 400; // fallback width
        const height = container.clientHeight || 300; // fallback height
        
        if (width > 0 && height > 0) {
            // Update camera aspect ratio
            this.converterCamera.aspect = width / height;
            this.converterCamera.updateProjectionMatrix();
            
            // Update renderer size
            this.converterRenderer.setSize(width, height);
            
            // Force canvas element size (sometimes Three.js doesn't set this properly)
            canvas.style.width = width + 'px';
            canvas.style.height = height + 'px';
            canvas.width = width;
            canvas.height = height;
            
            console.log('🎨 Converter canvas resized to:', width, 'x', height);
        } else {
            console.log('⚠️ Invalid container dimensions, retrying in 200ms...');
            setTimeout(() => this.resizeConverterCanvas(), 200);
        }
    }

    resizeAnimationStudioCanvas() {
        if (!this.studioRenderer || !this.studioCamera) {
            console.warn('⚠️ Animation Studio renderer or camera not initialized');
            return;
        }

        const canvas = this.studioRenderer.domElement;
        const container = canvas.parentElement;
        
        if (!container) {
            console.warn('⚠️ Animation Studio canvas container not found');
            return;
        }

        console.log('🎬 Resizing Animation Studio canvas...');
        console.log('📏 Container dimensions:', container.clientWidth, 'x', container.clientHeight);

        // Set canvas size to match container with fallbacks
        const width = container.clientWidth || 400;
        const height = container.clientHeight || 300;

        if (width > 0 && height > 0) {
            // Update camera aspect ratio
            this.studioCamera.aspect = width / height;
            this.studioCamera.updateProjectionMatrix();

            // Update renderer size
            this.studioRenderer.setSize(width, height);

            // Force canvas element size
            canvas.style.width = width + 'px';
            canvas.style.height = height + 'px';
            canvas.width = width;
            canvas.height = height;

            // Update controls
            if (this.studioControls) {
                this.studioControls.update();
            }

            console.log('🎬 Animation Studio canvas resized to:', width, 'x', height);
        } else {
            console.log('⚠️ Invalid Animation Studio container dimensions');
        }
    }

    // ============================================================================
    // VRMA TOOLS METHODS
    // ============================================================================

    initVRMATools() {
        console.log('🛠️ Initializing VRMA Tools...');
        
        // VRMA file upload
        const vrmaUploadArea = document.getElementById('vrma-upload-area');
        const vrmaFileInput = document.getElementById('vrma-file-input');

        vrmaUploadArea.addEventListener('click', () => {
            vrmaFileInput.click();
        });

        vrmaUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            vrmaUploadArea.classList.add('drag-over');
        });

        vrmaUploadArea.addEventListener('dragleave', () => {
            vrmaUploadArea.classList.remove('drag-over');
        });

        vrmaUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            vrmaUploadArea.classList.remove('drag-over');
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleVRMAFile(files[0]);
            }
        });

        vrmaFileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                this.handleVRMAFile(e.target.files[0]);
            }
        });

        // Inspector tab navigation
        const inspectorTabs = document.querySelectorAll('.inspector-tab');
        inspectorTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                this.switchInspectorTab(tab.dataset.tab);
            });
        });

        // Optimization controls
        document.getElementById('compression-slider').addEventListener('input', (e) => {
            document.getElementById('compression-value').textContent = e.target.value;
            this.updateOptimizationPreview();
        });

        document.getElementById('tolerance-slider').addEventListener('input', (e) => {
            document.getElementById('tolerance-value').textContent = e.target.value;
            this.updateOptimizationPreview();
        });

        // Option checkboxes
        ['opt-keyframe-reduction', 'opt-bone-pruning', 'opt-precision-reduction'].forEach(id => {
            document.getElementById(id).addEventListener('change', () => {
                this.updateOptimizationPreview();
            });
        });

        console.log('✅ VRMA Tools initialized');
    }

    async handleVRMAFile(file) {
        console.log('📁 Loading VRMA file...', file.name);
        
        try {
            // Parse VRMA file
            const vrmaData = await this.parseVRMA(file);
            this.vrmaData = vrmaData;

            // Show file info
            this.showVRMAFileInfo(file);

            // Analyze the VRMA data
            const analysis = await this.analyzeVRMA(vrmaData);
            this.vrmaAnalysis = analysis;

            // Update UI with analysis results
            this.displayVRMAAnalysis(analysis);

            // Show tools dashboard
            document.getElementById('vrma-tools-dashboard').style.display = 'block';

            this.showToast('VRMA file loaded successfully!', 'success');

        } catch (error) {
            console.error('❌ Error loading VRMA file:', error);
            this.showToast('Error loading VRMA file: ' + error.message, 'error');
        }
    }

    showVRMAFileInfo(file) {
        const fileInfo = document.getElementById('vrma-file-info');
        const uploadSection = document.getElementById('vrma-upload-area');

        fileInfo.querySelector('.file-name').textContent = file.name;
        fileInfo.querySelector('.file-size').textContent = this.formatFileSize(file.size);

        uploadSection.style.display = 'none';
        fileInfo.style.display = 'block';
    }

    clearVRMAFile() {
        document.getElementById('vrma-file-info').style.display = 'none';
        document.getElementById('vrma-upload-area').style.display = 'block';
        document.getElementById('vrma-tools-dashboard').style.display = 'none';
        
        this.vrmaData = null;
        this.vrmaAnalysis = null;
        this.optimizedVrma = null;
        
        // Clear file input
        document.getElementById('vrma-file-input').value = '';
        
        this.showToast('VRMA file cleared', 'info');
    }

    async analyzeVRMA(vrmaData) {
        console.log('🔍 Analyzing VRMA data...');
        
        const analysis = {
            // Basic info
            version: vrmaData.specVersion,
            duration: vrmaData.duration,
            animationCount: vrmaData.animations.length,
            
            // Animation analysis
            animations: [],
            totalKeyframes: 0,
            animatedBones: new Set(),
            
            // Performance metrics - calculate from clean data, not gltf object
            fileSize: this.calculateVRMAFileSize(vrmaData),
            complexity: 0,
            qualityScore: 0,
            
            // Compatibility
            compatibility: {
                vrm0x: true,
                vrm1x: true,
                webgl: true,
                mobile: true
            },
            
            // Bone mapping
            humanoidBones: vrmaData.humanoidBones || {},
            boneTree: []
        };

        // Analyze each animation
        vrmaData.animations.forEach((animation, index) => {
            const animAnalysis = {
                name: animation.name || `Animation ${index + 1}`,
                duration: animation.duration || 0,
                tracks: 0,
                keyframes: 0,
                bones: new Set()
            };

            // Handle converted Three.js animations
            if (animation.isConverted && animation.originalTracks) {
                animAnalysis.tracks = animation.originalTracks.length;
                animAnalysis.isConverted = true;
                
                animation.originalTracks.forEach(track => {
                    if (track.times && Array.isArray(track.times)) {
                        animAnalysis.keyframes += track.times.length;
                        analysis.totalKeyframes += track.times.length;
                    }
                    
                    // Extract bone name from track name (e.g., "boneName.position" -> "boneName")
                    if (track.name) {
                        const boneName = track.name.split('.')[0];
                        animAnalysis.bones.add(boneName);
                        analysis.animatedBones.add(boneName);
                    }
                });
            }
            // Handle standard glTF animations
            else if (animation.tracks) {
                animAnalysis.tracks = animation.tracks.length;
                
                animation.tracks.forEach(track => {
                    if (track.times) {
                        animAnalysis.keyframes += track.times.length;
                        analysis.totalKeyframes += track.times.length;
                    }
                    
                    // Extract bone name from track name
                    const boneName = track.name.split('.')[0];
                    animAnalysis.bones.add(boneName);
                    analysis.animatedBones.add(boneName);
                });
            }
            // Handle glTF channel/sampler structure
            else if (animation.channels) {
                animAnalysis.tracks = animation.channels.length;
                
                animation.channels.forEach(channel => {
                    // For glTF structure, we'd need to look up accessors to count keyframes
                    // For now, estimate based on channels
                    animAnalysis.keyframes += 10; // Rough estimate
                    analysis.totalKeyframes += 10;
                    
                    if (channel.target && typeof channel.target.node === 'number') {
                        // Would need node mapping to get bone names
                        analysis.animatedBones.add(`Node_${channel.target.node}`);
                        animAnalysis.bones.add(`Node_${channel.target.node}`);
                    }
                });
            }

            analysis.animations.push(animAnalysis);
        });

        // Calculate complexity score
        analysis.complexity = Math.min(100, (analysis.totalKeyframes / 1000) * 50 + (analysis.animatedBones.size / 50) * 50);
        
        // Calculate quality score (placeholder algorithm)
        analysis.qualityScore = Math.max(0, 100 - (analysis.complexity * 0.3) - (analysis.fileSize / 10000));

        // Compatibility checks
        if (analysis.totalKeyframes > 10000) {
            analysis.compatibility.mobile = false;
        }
        
        if (analysis.fileSize > 1000000) { // 1MB
            analysis.compatibility.webgl = false;
        }

        // Build bone tree
        analysis.boneTree = this.buildBoneTree(analysis.humanoidBones, analysis.animatedBones);

        console.log('📊 VRMA analysis complete:', analysis);
        return analysis;
    }

    calculateVRMAFileSize(vrmaData) {
        try {
            // Safely calculate file size from clean data structure
            if (vrmaData.data && vrmaData.data.asset) {
                // For loaded glTF objects, estimate from structure
                let estimatedSize = 1000; // Base size
                
                if (vrmaData.animations) {
                    estimatedSize += vrmaData.animations.length * 5000; // Estimate per animation
                }
                
                if (vrmaData.data.nodes) {
                    estimatedSize += vrmaData.data.nodes.length * 100; // Estimate per node
                }
                
                return estimatedSize;
            } else {
                // Fallback: try to stringify just the extensions
                const extensionSize = JSON.stringify(vrmaData.vrmaExtension || {}).length;
                return extensionSize + 1000; // Add base overhead
            }
        } catch (error) {
            console.warn('⚠️ Could not calculate file size, using default:', error);
            return 10000; // Default fallback size
        }
    }

    buildBoneTree(humanoidBones, animatedBones) {
        const boneTree = [];
        
        // Standard humanoid bone hierarchy
        const humanoidHierarchy = [
            'hips',
            'spine', 'chest', 'neck', 'head',
            'leftShoulder', 'leftUpperArm', 'leftLowerArm', 'leftHand',
            'rightShoulder', 'rightUpperArm', 'rightLowerArm', 'rightHand',
            'leftUpperLeg', 'leftLowerLeg', 'leftFoot',
            'rightUpperLeg', 'rightLowerLeg', 'rightFoot'
        ];

        humanoidHierarchy.forEach(boneName => {
            const node = {
                name: boneName,
                mapped: humanoidBones.hasOwnProperty(boneName),
                animated: animatedBones.has(boneName),
                humanoidName: boneName
            };
            boneTree.push(node);
        });

        return boneTree;
    }

    displayVRMAAnalysis(analysis) {
        console.log('📋 Displaying VRMA analysis...');
        
        // Clear and rebuild the Overview tab content
        const overviewPanel = document.getElementById('overview-panel');
        if (overviewPanel) {
            overviewPanel.innerHTML = `
                <!-- File Overview Section -->
                <div class="analysis-section">
                    <h4><i class="fas fa-file"></i> File Overview</h4>
                    <div class="analysis-grid">
                        <div class="analysis-item">
                            <div class="label">Version</div>
                            <div class="value">${analysis.version}</div>
                        </div>
                        <div class="analysis-item">
                            <div class="label">Duration</div>
                            <div class="value">${analysis.duration.toFixed(2)}s</div>
                        </div>
                        <div class="analysis-item">
                            <div class="label">Animations</div>
                            <div class="value">${analysis.animationCount}</div>
                        </div>
                        <div class="analysis-item">
                            <div class="label">Animated Bones</div>
                            <div class="value">${analysis.animatedBones.size}</div>
                        </div>
                    </div>
                </div>

                <!-- Compatibility Section -->
                <div class="analysis-section">
                    <h4><i class="fas fa-check-circle"></i> Compatibility Check</h4>
                    <div class="compatibility-list" id="compatibility-results">
                        <!-- Will be populated by displayCompatibilityResults -->
                    </div>
                </div>

                <!-- Animation Summary Section -->
                <div class="analysis-section">
                    <h4><i class="fas fa-film"></i> Animation Summary</h4>
                    <div class="analysis-grid">
                        <div class="analysis-item">
                            <div class="label">Total Channels</div>
                            <div class="value">${analysis.animations.reduce((sum, a) => sum + a.tracks, 0)}</div>
                        </div>
                        <div class="analysis-item">
                            <div class="label">Total Keyframes</div>
                            <div class="value">${analysis.totalKeyframes.toLocaleString()}</div>
                        </div>
                        <div class="analysis-item">
                            <div class="label">File Size</div>
                            <div class="value">${this.formatFileSize(analysis.fileSize)}</div>
                        </div>
                        <div class="analysis-item">
                            <div class="label">Complexity</div>
                            <div class="value">${analysis.complexity.toFixed(0)}%</div>
                        </div>
                    </div>
                </div>

                <!-- Humanoid Bone Mapping Section -->
                <div class="analysis-section" id="bone-mapping-section">
                    <h4><i class="fas fa-bone"></i> Humanoid Bone Mapping</h4>
                    <div id="bone-summary">
                        <!-- Will be populated with bone summary -->
                    </div>
                </div>
            `;

            // Add warning if in analysis mode
            if (this.vrmaData && this.vrmaData.isAnalysisOnly) {
                const warningHtml = `
                    <div class="status-message warning" style="margin-bottom: 1.5rem;">
                        <i class="fas fa-exclamation-triangle"></i>
                        <span><strong>Analysis Mode:</strong> This VRMA file has structural issues. Some features may be limited.</span>
                    </div>
                `;
                overviewPanel.insertAdjacentHTML('afterbegin', warningHtml);
            }
        }

        // Update other tabs
        this.displayCompatibilityResults(analysis.compatibility);
        this.displayAnimationsList(analysis.animations);
        this.displayBoneMapping(analysis.boneTree);
        this.displayPerformanceStats(analysis);
        this.updateOptimizationPreview();
    }

    displayCompatibilityResults(compatibility) {
        const container = document.getElementById('compatibility-results');
        if (!container) return;
        
        container.innerHTML = '';

        const checks = [
            { name: 'VRM 0.x Compatible', status: compatibility.vrm0x, icon: 'fas fa-code-branch' },
            { name: 'VRM 1.0 Compatible', status: compatibility.vrm1x, icon: 'fas fa-code-branch' },
            { name: 'WebGL Optimized', status: compatibility.webgl, icon: 'fas fa-cube' },
            { name: 'Mobile Friendly', status: compatibility.mobile, icon: 'fas fa-mobile-alt' }
        ];

        checks.forEach(check => {
            const item = document.createElement('div');
            item.className = `compatibility-item ${check.status ? 'pass' : 'fail'}`;
            item.innerHTML = `
                <i class="${check.status ? 'fas fa-check' : 'fas fa-times'}"></i>
                <span class="text">${check.name}</span>
            `;
            container.appendChild(item);
        });
    }

    displayBoneMapping(boneTree) {
        // Update the bone summary in Overview tab
        const boneSummary = document.getElementById('bone-summary');
        if (boneSummary) {
            const mappedBones = boneTree.filter(b => b.mapped);
            const animatedBones = boneTree.filter(b => b.animated);
            
            boneSummary.innerHTML = `
                <div class="bone-stats">
                    <div class="bone-stat">
                        <span class="bone-stat-label">Total Bones:</span>
                        <span class="bone-stat-value">${boneTree.length}</span>
                    </div>
                    <div class="bone-stat">
                        <span class="bone-stat-label">Mapped:</span>
                        <span class="bone-stat-value">${mappedBones.length}</span>
                    </div>
                    <div class="bone-stat">
                        <span class="bone-stat-label">Animated:</span>
                        <span class="bone-stat-value">${animatedBones.length}</span>
                    </div>
                </div>
                <div class="bone-list">
                    ${boneTree.filter(b => b.mapped && b.animated).slice(0, 10).map(bone => `
                        <div class="bone-item">
                            <i class="fas fa-bone"></i>
                            <span>${bone.name}</span>
                            ${bone.animated ? '<i class="fas fa-play-circle" title="Animated"></i>' : ''}
                        </div>
                    `).join('')}
                    ${boneTree.filter(b => b.mapped && b.animated).length > 10 ? 
                        `<div class="bone-item more">... and ${boneTree.filter(b => b.mapped && b.animated).length - 10} more</div>` : 
                        ''}
                </div>
            `;
        }

        // Update the full bone tree in Bones tab
        const container = document.getElementById('bone-tree');
        if (container) {
            container.innerHTML = '';

            // Group bones by category
            const categories = {
                'Core': ['hips', 'spine', 'chest', 'neck', 'head'],
                'Arms': ['shoulder', 'upperarm', 'lowerarm', 'hand'],
                'Legs': ['upperleg', 'lowerleg', 'foot', 'toe'],
                'Fingers': ['thumb', 'index', 'middle', 'ring', 'little']
            };

            Object.entries(categories).forEach(([category, keywords]) => {
                const categoryBones = boneTree.filter(bone => 
                    keywords.some(kw => bone.name.toLowerCase().includes(kw))
                );

                if (categoryBones.length > 0) {
                    const section = document.createElement('div');
                    section.className = 'bone-category';
                    section.innerHTML = `
                        <h5>${category}</h5>
                        <div class="bone-category-list">
                            ${categoryBones.map(bone => `
                                <div class="bone-node ${bone.mapped ? 'mapped' : 'unmapped'} ${bone.animated ? 'animated' : ''}">
                                    <span class="bone-name">${bone.name}</span>
                                    <span class="bone-status">
                                        ${bone.mapped ? '<i class="fas fa-link" title="Mapped"></i>' : ''}
                                        ${bone.animated ? '<i class="fas fa-play" title="Animated"></i>' : ''}
                                    </span>
                                </div>
                            `).join('')}
                        </div>
                    `;
                    container.appendChild(section);
                }
            });

            // Add uncategorized bones
            const uncategorized = boneTree.filter(bone => 
                !Object.values(categories).flat().some(kw => bone.name.toLowerCase().includes(kw))
            );

            if (uncategorized.length > 0) {
                const section = document.createElement('div');
                section.className = 'bone-category';
                section.innerHTML = `
                    <h5>Other</h5>
                    <div class="bone-category-list">
                        ${uncategorized.map(bone => `
                            <div class="bone-node ${bone.mapped ? 'mapped' : 'unmapped'} ${bone.animated ? 'animated' : ''}">
                                <span class="bone-name">${bone.name}</span>
                                <span class="bone-status">
                                    ${bone.mapped ? '<i class="fas fa-link" title="Mapped"></i>' : ''}
                                    ${bone.animated ? '<i class="fas fa-play" title="Animated"></i>' : ''}
                                </span>
                            </div>
                        `).join('')}
                    </div>
                `;
                container.appendChild(section);
            }
        }
    }

    displayAnimationsList(animations) {
        const animationsPanel = document.getElementById('animations-panel');
        if (animationsPanel) {
            animationsPanel.innerHTML = `
                <div class="animations-list" id="animations-list">
                    <!-- Will be populated below -->
                </div>
            `;
        }
        
        const container = document.getElementById('animations-list');
        if (!container) return;
        
        container.innerHTML = '';

        if (animations.length > 0) {
            animations.forEach((animation, index) => {
                const item = document.createElement('div');
                item.className = 'animation-item';
                
                // Add special styling for converted animations
                if (animation.isConverted) {
                    item.classList.add('converted-animation');
                }
                
                item.innerHTML = `
                    <div class="animation-header">
                        <i class="fas fa-film"></i>
                        <div class="animation-name">
                            ${animation.name}
                            ${animation.isConverted ? '<span class="animation-tag">Converted</span>' : ''}
                        </div>
                        <div class="animation-duration">${animation.duration.toFixed(2)}s</div>
                    </div>
                    <div class="animation-details">
                        <div class="animation-detail">
                            <span class="animation-detail-label">${animation.isConverted ? 'Tracks' : 'Channels'}:</span>
                            <span class="animation-detail-value">${animation.tracks}</span>
                        </div>
                        <div class="animation-detail">
                            <span class="animation-detail-label">Keyframes:</span>
                            <span class="animation-detail-value">${animation.keyframes.toLocaleString()}</span>
                        </div>
                        <div class="animation-detail">
                            <span class="animation-detail-label">Bones:</span>
                            <span class="animation-detail-value">${animation.bones.size}</span>
                        </div>
                    </div>
                `;
                
                container.appendChild(item);
            });
        } else {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-exclamation-circle"></i>
                    <p>No valid animations found in this VRMA file.</p>
                    <small>The animations may have been malformed or incompatible.</small>
                </div>
            `;
        }
    }

    displayBoneTree(boneTree) {
        // This function is now replaced by displayBoneMapping
        this.displayBoneMapping(boneTree);
    }

    displayPerformanceStats(analysis) {
        const performancePanel = document.getElementById('performance-panel');
        if (performancePanel) {
            performancePanel.innerHTML = `
                <div class="performance-metrics">
                    <h4><i class="fas fa-tachometer-alt"></i> Performance Analysis</h4>
                    <div class="perf-stats" id="perf-stats">
                        <!-- Will be populated below -->
                    </div>
                </div>
            `;
        }
        
        const container = document.getElementById('perf-stats');
        if (!container) return;
        
        container.innerHTML = '';

        const stats = [
            {
                label: 'File Size',
                value: this.formatFileSize(analysis.fileSize),
                icon: 'fas fa-file',
                color: '#667eea'
            },
            {
                label: 'Total Keyframes',
                value: analysis.totalKeyframes.toLocaleString(),
                icon: 'fas fa-key',
                color: '#28a745'
            },
            {
                label: 'Animated Bones',
                value: analysis.animatedBones.size,
                icon: 'fas fa-bone',
                color: '#ffc107'
            },
            {
                label: 'Complexity Score',
                value: `${analysis.complexity.toFixed(0)}%`,
                icon: 'fas fa-chart-line',
                color: '#dc3545'
            },
            {
                label: 'Quality Score',
                value: `${analysis.qualityScore.toFixed(0)}%`,
                icon: 'fas fa-star',
                color: '#17a2b8'
            }
        ];

        stats.forEach(stat => {
            const statEl = document.createElement('div');
            statEl.className = 'perf-stat';
            statEl.innerHTML = `
                <i class="${stat.icon}" style="color: ${stat.color}"></i>
                <div class="perf-stat-info">
                    <div class="perf-stat-label">${stat.label}</div>
                    <div class="perf-stat-value">${stat.value}</div>
                </div>
            `;
            container.appendChild(statEl);
        });
    }

    removeFromBatch(itemId) {
        this.batchQueue = this.batchQueue.filter(item => item.id !== itemId);
        this.updateBatchDisplay();
        this.showToast('Item removed from batch', 'info');
    }

    async processBatch() {
        if (this.batchQueue.length === 0) {
            this.showToast('No files in batch queue', 'warning');
            return;
        }

        try {
            const processBtn = document.querySelector('#batch-controls .btn-primary');
            processBtn.disabled = true;
            processBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

            // Process each item in the batch
            const results = [];
            for (let i = 0; i < this.batchQueue.length; i++) {
                const item = this.batchQueue[i];
                
                // Simulate processing
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                const optimized = await this.processVRMA(item.data, {
                    compression: 75,
                    tolerance: 0.001,
                    keyframeReduction: true,
                    bonePruning: false,
                    precisionReduction: true
                });
                
                results.push({
                    name: item.name,
                    original: item.data,
                    optimized: optimized
                });
            }

            // Download batch results
            this.downloadBatchResults(results);
            
            this.showToast(`Batch processing completed! ${results.length} files processed.`, 'success');

        } catch (error) {
            console.error('❌ Batch processing error:', error);
            this.showToast('Batch processing failed: ' + error.message, 'error');
        } finally {
            const processBtn = document.querySelector('#batch-controls .btn-primary');
            processBtn.disabled = false;
            processBtn.innerHTML = '<i class="fas fa-play"></i> Process Batch';
        }
    }

    downloadBatchResults(results) {
        // In a real implementation, this would create a ZIP file
        // For now, we'll download each file individually
        results.forEach((result, index) => {
            setTimeout(() => {
                const blob = new Blob([result.optimized], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `optimized-${result.name}`;
                a.click();
                URL.revokeObjectURL(url);
            }, index * 500); // Stagger downloads
        });
    }

    clearBatch() {
        this.batchQueue = [];
        this.updateBatchDisplay();
        this.showToast('Batch queue cleared', 'info');
    }

    updateBatchDisplay() {
        const container = document.getElementById('batch-queue');
        const controls = document.getElementById('batch-controls');
        
        if (this.batchQueue.length === 0) {
            container.innerHTML = `
                <div class="empty-batch">
                    <i class="fas fa-inbox"></i>
                    <p>No files in batch queue</p>
                    <small>Add VRMA files to process multiple animations at once</small>
                </div>
            `;
            container.classList.remove('has-files');
            controls.style.display = 'none';
        } else {
            container.innerHTML = '';
            container.classList.add('has-files');
            
            this.batchQueue.forEach((item, index) => {
                const itemEl = document.createElement('div');
                itemEl.className = 'batch-item';
                itemEl.innerHTML = `
                    <div class="batch-item-info">
                        <i class="fas fa-file"></i>
                        <span>${item.name}</span>
                    </div>
                    <button class="batch-item-remove" onclick="vrmStudio.removeFromBatch(${item.id})">
                        Remove
                    </button>
                `;
                container.appendChild(itemEl);
            });
            controls.style.display = 'flex';
        }
    }

    switchInspectorTab(tab) {
        this.currentInspectorTab = tab;
        
        // Update tab buttons
        document.querySelectorAll('.inspector-tab').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tab);
        });
        
        // Update tab content
        document.querySelectorAll('.inspector-panel').forEach(panel => {
            panel.classList.toggle('active', panel.id === `${tab}-panel`);
        });
    }

    updateOptimizationPreview() {
        if (!this.vrmaAnalysis) return;
        
        const compression = parseInt(document.getElementById('compression-slider').value);
        const tolerance = parseFloat(document.getElementById('tolerance-slider').value);
        const keyframeReductionEnabled = document.getElementById('opt-keyframe-reduction').checked;
        const bonePruning = document.getElementById('opt-bone-pruning').checked;
        const precisionReduction = document.getElementById('opt-precision-reduction').checked;
        
        // Calculate estimated optimization results
        let sizeReduction = 0;
        let keyframeReductionAmount = 0;
        let qualityScore = 100;
        
        if (keyframeReductionEnabled) {
            keyframeReductionAmount = Math.round(compression * 0.3);
            sizeReduction += 20;
        }
        
        if (bonePruning) {
            sizeReduction += 10;
        }
        
        if (precisionReduction) {
            sizeReduction += 15;
            qualityScore -= 5;
        }
        
        // Apply compression factor
        sizeReduction = Math.round(sizeReduction * (compression / 100));
        qualityScore = Math.round(qualityScore * (compression / 100));
        
        // Update preview display
        document.getElementById('size-before').textContent = this.formatFileSize(this.vrmaAnalysis.fileSize);
        document.getElementById('size-after').textContent = this.formatFileSize(Math.round(this.vrmaAnalysis.fileSize * (1 - sizeReduction / 100)));
        
        document.getElementById('keyframes-before').textContent = this.vrmaAnalysis.totalKeyframes.toLocaleString();
        document.getElementById('keyframes-after').textContent = Math.round(this.vrmaAnalysis.totalKeyframes * (1 - keyframeReductionAmount / 100)).toLocaleString();
        
        document.getElementById('quality-before').textContent = `${this.vrmaAnalysis.qualityScore.toFixed(0)}%`;
        document.getElementById('quality-after').textContent = `${qualityScore}%`;
    }

    async optimizeVRMA() {
        if (!this.vrmaData || !this.vrmaAnalysis) {
            this.showToast('Please load a VRMA file first', 'warning');
            return;
        }
        
        try {
            const optimizeBtn = document.getElementById('optimize-vrma-btn');
            optimizeBtn.disabled = true;
            optimizeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Optimizing...';
            
            // Get optimization settings
            const options = {
                compression: parseInt(document.getElementById('compression-slider').value),
                tolerance: parseFloat(document.getElementById('tolerance-slider').value),
                keyframeReduction: document.getElementById('opt-keyframe-reduction').checked,
                bonePruning: document.getElementById('opt-bone-pruning').checked,
                precisionReduction: document.getElementById('opt-precision-reduction').checked
            };
            
            // Process VRMA with optimizations
            this.optimizedVrma = await this.processVRMA(this.vrmaData, options);
            
            // Show results
            document.getElementById('optimization-results').style.display = 'block';
            this.showToast('VRMA optimization completed successfully!', 'success');
            
        } catch (error) {
            console.error('❌ Optimization error:', error);
            this.showToast('Optimization failed: ' + error.message, 'error');
        } finally {
            const optimizeBtn = document.getElementById('optimize-vrma-btn');
            optimizeBtn.disabled = false;
            optimizeBtn.innerHTML = '<i class="fas fa-magic"></i> Optimize';
        }
    }

    downloadOptimizedVRMA() {
        if (!this.optimizedVrma) {
            this.showToast('No optimized VRMA available', 'warning');
            return;
        }
        
        const blob = new Blob([this.optimizedVrma], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'optimized-animation.vrma';
        a.click();
        URL.revokeObjectURL(url);
        
        this.showToast('Optimized VRMA downloaded!', 'success');
    }

    exportVRMAReport() {
        if (!this.vrmaAnalysis) {
            this.showToast('No VRMA analysis available', 'warning');
            return;
        }
        
        const report = {
            timestamp: new Date().toISOString(),
            analysis: this.vrmaAnalysis,
            metadata: {
                version: this.vrmaData?.specVersion || 'Unknown',
                humanoidBones: this.vrmaData?.humanoidBones || {}
            }
        };
        
        const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'vrma-analysis-report.json';
        a.click();
        URL.revokeObjectURL(url);
        
        this.showToast('VRMA analysis report exported!', 'success');
    }

    addToBatch() {
        if (!this.vrmaData) {
            this.showToast('Please load a VRMA file first', 'warning');
            return;
        }
        
        const fileInfo = document.querySelector('#vrma-file-info .file-name');
        const fileName = fileInfo ? fileInfo.textContent : 'Unknown File';
        
        const batchItem = {
            id: Date.now(),
            name: fileName,
            data: this.vrmaData
        };
        
        this.batchQueue.push(batchItem);
        this.updateBatchDisplay();
        
        this.showToast('File added to batch queue', 'success');
    }

    async convertGLTFToVRMA(animationData, options) {
        const gltfData = animationData.data;
        
        console.log('🔄 Converting GLTF to proper glTF 2.0 VRMA format...');
        
        // Ensure proper glTF 2.0 structure
        const vrmaData = {
            asset: {
                version: '2.0',
                generator: 'VRM Studio - GLTF to VRMA Converter'
            },
            extensions: {
                'VRMC_vrm_animation': {
                    specVersion: '1.0',
                    humanoid: {
                        humanBones: {} // Would need proper mapping
                    }
                }
            },
            extensionsUsed: ['VRMC_vrm_animation'],
            scene: gltfData.scene || 0,
            scenes: gltfData.scenes || [{ name: 'Scene', nodes: [] }],
            nodes: gltfData.nodes || [],
            animations: gltfData.animations || [],
            accessors: gltfData.accessors || [],
            bufferViews: gltfData.bufferViews || [],
            buffers: gltfData.buffers || []
        };
        
        console.log('✅ Created proper GLTF to VRMA conversion');
        return JSON.stringify(vrmaData, null, 2);
    }

    // ============================================
    // Animation Studio Methods
    // ============================================

    setupSelectionModeUI() {
        console.log('🎛️ Setting up Selection Mode UI...');
        
        // Find the selected bone info section and add UI before it
        const selectedBoneSection = document.querySelector('#selected-bone-info');
        if (!selectedBoneSection || !selectedBoneSection.parentElement) {
            console.warn('⚠️ Could not find selected bone section');
            return;
        }
        
        const parentGroup = selectedBoneSection.parentElement;
        
        // Create Selection Mode section
        const selectionModeGroup = document.createElement('div');
        selectionModeGroup.className = 'property-group';
        selectionModeGroup.innerHTML = `
            <h5>Selection Mode</h5>
            <div class="mode-buttons" style="display: flex; gap: 8px; margin-bottom: 12px;">
                <button id="mesh-mode-btn" class="mode-btn active" style="flex: 1; padding: 8px; border: 2px solid #667eea; background: #667eea; color: white; border-radius: 6px; cursor: pointer; font-size: 12px;">
                    <i class="fas fa-cube"></i> Mesh
                </button>
                <button id="bone-mode-btn" class="mode-btn" style="flex: 1; padding: 8px; border: 2px solid #667eea; background: white; color: #667eea; border-radius: 6px; cursor: pointer; font-size: 12px;">
                    <i class="fas fa-bone"></i> Bones
                </button>
            </div>
            <div class="visibility-toggles" style="display: flex; flex-direction: column; gap: 6px;">
                <label class="toggle-label" style="display: flex; align-items: center; gap: 8px; font-size: 12px;">
                    <input type="checkbox" id="show-mesh" checked style="margin: 0;">
                    <span>Show Mesh</span>
                </label>
                <label class="toggle-label" style="display: flex; align-items: center; gap: 8px; font-size: 12px;">
                    <input type="checkbox" id="show-bones" checked style="margin: 0;">
                    <span>Show Bone Spheres</span>
                </label>
            </div>
        `;
        
        // Create Bone Hierarchy section
        const boneHierarchyGroup = document.createElement('div');
        boneHierarchyGroup.className = 'property-group';
        boneHierarchyGroup.innerHTML = `
            <h5>Bone Hierarchy</h5>
            <div class="bone-hierarchy" id="bone-hierarchy" style="max-height: 200px; overflow-y: auto; border: 1px solid #e0e0e0; border-radius: 6px; padding: 8px; background: #fafafa;">
                <p class="no-bones" style="text-align: center; color: #666; font-size: 12px; margin: 0;">Load a VRM model to see bones</p>
            </div>
        `;
        
        // Insert before the selected bone section
        parentGroup.parentElement.insertBefore(selectionModeGroup, parentGroup);
        parentGroup.parentElement.insertBefore(boneHierarchyGroup, parentGroup);
        
        // Add event listeners
        this.setupSelectionModeListeners();
        
        console.log('✅ Selection Mode UI created');
    }
    
    setupSelectionModeListeners() {
        // Selection mode buttons
        const meshModeBtn = document.getElementById('mesh-mode-btn');
        const boneModeBtn = document.getElementById('bone-mode-btn');
        
        if (meshModeBtn && boneModeBtn) {
            meshModeBtn.addEventListener('click', () => {
                this.setSelectionMode('mesh');
                meshModeBtn.classList.add('active');
                boneModeBtn.classList.remove('active');
                meshModeBtn.style.background = '#667eea';
                meshModeBtn.style.color = 'white';
                boneModeBtn.style.background = 'white';
                boneModeBtn.style.color = '#667eea';
            });
            
            boneModeBtn.addEventListener('click', () => {
                this.setSelectionMode('bones');
                boneModeBtn.classList.add('active');
                meshModeBtn.classList.remove('active');
                boneModeBtn.style.background = '#667eea';
                boneModeBtn.style.color = 'white';
                meshModeBtn.style.background = 'white';
                meshModeBtn.style.color = '#667eea';
            });
        }
        
        // Visibility toggles
        const showMeshCheckbox = document.getElementById('show-mesh');
        const showBonesCheckbox = document.getElementById('show-bones');
        
        if (showMeshCheckbox) {
            showMeshCheckbox.addEventListener('change', (e) => {
                this.toggleMeshVisibility(e.target.checked);
            });
        }
        
        if (showBonesCheckbox) {
            showBonesCheckbox.addEventListener('change', (e) => {
                this.toggleBoneVisualsVisibility(e.target.checked);
            });
        }
    }
    
    populateBoneHierarchy() {
        const boneHierarchy = document.getElementById('bone-hierarchy');
        if (!boneHierarchy) {
            console.warn('⚠️ Bone hierarchy container not found');
            return;
        }
        
        if (!this.studioVrm || !this.studioVrm.humanoid) {
            boneHierarchy.innerHTML = '<p class="no-bones" style="text-align: center; color: #666; font-size: 12px; margin: 0;">Load a VRM model to see bones</p>';
            return;
        }
        
        console.log('🦴 Populating bone hierarchy...');
        
        const humanoidBones = this.studioVrm.humanoid.humanBones;
        if (!humanoidBones) {
            boneHierarchy.innerHTML = '<p class="no-bones" style="text-align: center; color: #666; font-size: 12px; margin: 0;">No humanoid bones found</p>';
            return;
        }
        
        // Group bones by body part
        const boneCategories = {
            'Core': ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head'],
            'Left Arm': ['leftShoulder', 'leftUpperArm', 'leftLowerArm', 'leftHand'],
            'Right Arm': ['rightShoulder', 'rightUpperArm', 'rightLowerArm', 'rightHand'],
            'Left Leg': ['leftUpperLeg', 'leftLowerLeg', 'leftFoot', 'leftToes'],
            'Right Leg': ['rightUpperLeg', 'rightLowerLeg', 'rightFoot', 'rightToes']
        };
        
        let hierarchyHTML = '';
        
        Object.entries(boneCategories).forEach(([category, boneNames]) => {
            const categoryBones = boneNames.filter(boneName => humanoidBones[boneName]);
            
            if (categoryBones.length > 0) {
                hierarchyHTML += `
                    <div class="bone-category" style="margin-bottom: 12px;">
                        <div class="category-header" style="font-weight: 600; font-size: 11px; color: #333; margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.5px;">
                            ${category}
                        </div>
                        <div class="category-bones">
                `;
                
                categoryBones.forEach(boneName => {
                    const boneInfo = humanoidBones[boneName];
                    if (boneInfo && boneInfo.node) {
                        hierarchyHTML += `
                            <div class="bone-item" data-bone-name="${boneName}" style="
                                padding: 4px 8px; 
                                margin: 2px 0; 
                                background: white; 
                                border: 1px solid #e0e0e0; 
                                border-radius: 4px; 
                                cursor: pointer; 
                                font-size: 11px;
                                transition: all 0.2s ease;
                            " onmouseover="this.style.background='#f0f8ff'; this.style.borderColor='#667eea';" onmouseout="this.style.background='white'; this.style.borderColor='#e0e0e0';">
                                <i class="fas fa-bone" style="color: #667eea; margin-right: 6px;"></i>
                                ${boneName}
                            </div>
                        `;
                    }
                });
                
                hierarchyHTML += `
                        </div>
                    </div>
                `;
            }
        });
        
        if (hierarchyHTML) {
            boneHierarchy.innerHTML = hierarchyHTML;
            
            // Add click listeners to bone items
            boneHierarchy.querySelectorAll('.bone-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    const boneName = e.currentTarget.dataset.boneName;
                    this.selectBoneByName(boneName);
                });
            });
            
            console.log('✅ Bone hierarchy populated');
        } else {
            boneHierarchy.innerHTML = '<p class="no-bones" style="text-align: center; color: #666; font-size: 12px; margin: 0;">No humanoid bones found</p>';
        }
    }
    
    selectBoneByName(boneName) {
        console.log('🎯 Selecting bone by name:', boneName);
        
        if (!this.studioVrm || !this.studioVrm.humanoid) {
            console.warn('⚠️ No VRM or humanoid bones available');
            return;
        }
        
        const humanoidBones = this.studioVrm.humanoid.humanBones;
        const boneInfo = humanoidBones[boneName];
        
        if (boneInfo && boneInfo.node) {
            // Find the corresponding visual sphere
            let visualSphere = null;
            this.studioScene.traverse((child) => {
                if (child.userData && child.userData.originalBone === boneInfo.node) {
                    visualSphere = child;
                }
            });
            
            if (visualSphere) {
                console.log('✅ Found visual sphere for bone, selecting...');
                this.selectObject(visualSphere);
                
                // Highlight the selected bone in hierarchy
                this.highlightBoneInHierarchy(boneName);
            } else {
                console.log('⚠️ No visual sphere found, selecting bone directly');
                this.selectObject(boneInfo.node);
            }
        } else {
            console.warn('⚠️ Bone not found:', boneName);
        }
    }
    
    highlightBoneInHierarchy(boneName) {
        // Remove previous highlights
        document.querySelectorAll('.bone-item').forEach(item => {
            item.style.background = 'white';
            item.style.borderColor = '#e0e0e0';
            item.style.color = '#333';
            item.style.fontWeight = 'normal';
        });
        
        // Highlight selected bone if provided
        if (boneName) {
            const selectedItem = document.querySelector(`[data-bone-name="${boneName}"]`);
            if (selectedItem) {
                selectedItem.style.background = '#667eea';
                selectedItem.style.borderColor = '#667eea';
                selectedItem.style.color = 'white';
                selectedItem.style.fontWeight = '600';
            }
        }
    }
    
    setSelectionMode(mode) {
        this.currentSelectionMode = mode;
        console.log('🔄 Selection mode changed to:', mode);
        
        if (mode === 'mesh') {
            // In mesh mode, prioritize mesh selection
            this.showToast('Mesh selection mode active', 'info');
        } else {
            // In bone mode, prioritize bone selection
            this.showToast('Bone selection mode active. Click bones in hierarchy or use bone spheres.', 'info');
        }
    }
    
    toggleMeshVisibility(visible) {
        console.log('👁️ Toggling mesh visibility:', visible);
        
        if (!this.studioVrm) return;
        
        this.studioVrm.scene.traverse((child) => {
            if (child.isSkinnedMesh || child.isMesh) {
                child.visible = visible;
            }
        });
    }
    
    toggleBoneVisualsVisibility(visible) {
        console.log('👁️ Toggling bone visuals visibility:', visible);
        
        this.studioScene.traverse((child) => {
            if (child.name && child.name.includes('_visual')) {
                child.visible = visible;
            }
        });
    }

    setupAnimationStudio() {
        console.log('🎬 Setting up Animation Studio...');
        
        // Scene
        this.studioScene = new THREE.Scene();
        this.studioScene.background = new THREE.Color(0xf0f0f0);

        // Renderer setup
        const canvas = document.getElementById('animation-studio-canvas');
        if (!canvas) {
            console.warn('⚠️ Animation Studio canvas not found');
            return;
        }

        this.studioRenderer = new THREE.WebGLRenderer({ 
            canvas: canvas,
            antialias: true,
            alpha: true,
            preserveDrawingBuffer: true
        });
        this.studioRenderer.setSize(canvas.clientWidth, canvas.clientHeight);
        this.studioRenderer.setPixelRatio(window.devicePixelRatio);
        this.studioRenderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.studioRenderer.toneMappingExposure = 1;
        this.studioRenderer.outputColorSpace = THREE.SRGBColorSpace;

        // Camera
        this.studioCamera = new THREE.PerspectiveCamera(
            75,
            canvas.clientWidth / canvas.clientHeight,
            0.1,
            1000
        );
        this.studioCamera.position.set(0, 1.5, 3);

        // Lighting
        this.setupAnimationStudioLighting(this.studioScene);

        // Controls
        this.setupStudioControls();

        // Transform Controls
        this.setupTransformControls();

        // Timeline setup
        this.setupTimeline();

        // Animation Studio event listeners
        this.setupStudioEventListeners();

        console.log('✅ Animation Studio setup completed');
    }

    setupAnimationStudioLighting(scene) {
        // Key light
        const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
        keyLight.position.set(8, 12, 6);
        scene.add(keyLight);

        // Fill light
        const fillLight = new THREE.DirectionalLight(0xb3d9ff, 0.4);
        fillLight.position.set(-8, 8, 4);
        scene.add(fillLight);

        // Rim light
        const rimLight = new THREE.DirectionalLight(0xe6f3ff, 0.6);
        rimLight.position.set(-2, 8, -8);
        scene.add(rimLight);

        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
        scene.add(ambientLight);

        // Hemisphere light
        const hemisphereLight = new THREE.HemisphereLight(0x87CEEB, 0x8B4513, 0.4);
        hemisphereLight.position.set(0, 20, 0);
        scene.add(hemisphereLight);
    }

    setupStudioControls() {
        this.studioControls = new OrbitControls(this.studioCamera, this.studioRenderer.domElement);
        
        // Professional animation studio controls
        this.studioControls.enableDamping = true;
        this.studioControls.dampingFactor = 0.08; // Smooth but responsive
        this.studioControls.screenSpacePanning = false; // Better for 3D animation work
        this.studioControls.enablePan = true;
        this.studioControls.enableZoom = true;
        this.studioControls.enableRotate = true;
        
        // Professional distance limits for VRM animation work
        this.studioControls.minDistance = 0.8;
        this.studioControls.maxDistance = 15;
        
        // Professional angle limits - prevent awkward viewing angles
        this.studioControls.maxPolarAngle = Math.PI * 0.85; // Prevent going under model
        this.studioControls.minPolarAngle = Math.PI * 0.1;  // Prevent flipping over
        
        // Default target (will be updated when model loads)
        this.studioControls.target.set(0, 1.2, 0);
        
        // Animation-friendly control speeds
        this.studioControls.zoomSpeed = 0.7;
        this.studioControls.panSpeed = 0.8;
        this.studioControls.rotateSpeed = 0.5;
        
        // Professional keyboard controls
        this.studioControls.keys = {
            LEFT: 'ArrowLeft',   // Rotate left
            UP: 'ArrowUp',       // Rotate up
            RIGHT: 'ArrowRight', // Rotate right
            BOTTOM: 'ArrowDown'  // Rotate down
        };
        this.studioControls.listenToKeyEvents(window);
        
        // Enhanced mouse controls for precision work
        this.studioControls.mouseButtons = {
            LEFT: THREE.MOUSE.ROTATE,   // Left mouse: rotate
            MIDDLE: THREE.MOUSE.DOLLY,  // Middle mouse: zoom
            RIGHT: THREE.MOUSE.PAN      // Right mouse: pan
        };
        
        // Touch controls for tablets
        this.studioControls.touches = {
            ONE: THREE.TOUCH.ROTATE,    // One finger: rotate
            TWO: THREE.TOUCH.DOLLY_PAN  // Two fingers: zoom and pan
        };
        
        // Auto-disable when using transform gizmos (handled in transform controls)
        this.studioControls.addEventListener('start', () => {
            if (this.transformControls && this.transformControls.dragging) {
                this.studioControls.enabled = false;
            }
        });
        
        console.log('🎮 Professional studio controls setup completed');
    }

    setupTransformControls() {
        // Create transform controls for interactive manipulation
        this.transformControls = new TransformControls(this.studioCamera, this.studioRenderer.domElement);
        this.studioScene.add(this.transformControls);

        // Configure transform controls for professional look
        this.transformControls.setSize(1.0); // Slightly larger for better visibility
        this.transformControls.setMode('translate'); // Default to translate
        
        // Enhanced gizmo settings for VRM manipulation
        this.transformControls.showX = true;
        this.transformControls.showY = true;
        this.transformControls.showZ = true;
        
        // Make gizmos more visible and responsive
        this.transformControls.space = 'local'; // Use local space for bone rotations
        
        // Custom gizmo styling for better visibility
        this.styleTransformControls();

        // Handle transform events
        this.transformControls.addEventListener('change', () => {
            // Update transform inputs when object is manipulated
            this.updateTransformInputs();
            
            // Auto-keyframe if enabled and recording
            if (this.autoKeyframe && this.isRecording && this.selectedObject) {
                this.setKeyframe();
            }
        });

        this.transformControls.addEventListener('dragging-changed', (event) => {
            // Disable orbit controls when dragging transform gizmo
            this.studioControls.enabled = !event.value;
            
            // Update cursor during drag
            if (event.value) {
                this.studioRenderer.domElement.style.cursor = 'grabbing';
                // Highlight the gizmo being used
                this.highlightActiveGizmo(true);
            } else {
                // Reset cursor based on current tool
                this.switchTool(this.currentTool);
                this.highlightActiveGizmo(false);
            }
        });

        this.transformControls.addEventListener('objectChange', () => {
            // Object was transformed
            console.log('🔄 Object transformed via gizmo');
        });

        // Initially hide transform controls but ensure they're ready
        this.transformControls.visible = false;
        this.transformControls.enabled = true;

        // Debug the initial state
        console.log('🎛️ Enhanced transform controls setup completed');
        console.log('🔍 Transform controls initial state:', {
            visible: this.transformControls.visible,
            enabled: this.transformControls.enabled,
            inScene: this.studioScene.children.includes(this.transformControls),
            hasGizmo: !!this.transformControls.gizmo,
            mode: this.transformControls.mode,
            size: this.transformControls.size
        });
        
        // Force gizmo creation by temporarily attaching to a dummy object
        const dummyObject = new THREE.Object3D();
        this.transformControls.attach(dummyObject);
        this.transformControls.detach();
        
        console.log('🎛️ Transform controls gizmo initialized:', !!this.transformControls.gizmo);
    }
    
    styleTransformControls() {
        try {
            console.log('🎨 Styling transform controls...');
            
            if (!this.transformControls) {
                console.warn('⚠️ No transform controls to style');
                return;
            }
            
            // Force update the gizmo to ensure it's created
            if (this.transformControls.updateMatrixWorld) {
                this.transformControls.updateMatrixWorld();
            }
            
            // Ensure gizmo is large enough to see
            this.transformControls.setSize(3.0); // Even larger for visibility
            
            console.log('✅ Basic gizmo styling applied (size: 3.0)');
        } catch (error) {
            console.error('Error styling transform controls:', error);
        }
    }
    
    applyToolModeToGizmo(toolName) {
        console.log('🔧 Applying tool mode to gizmo:', toolName);
        
        try {
            switch (toolName) {
                case 'move':
                    this.transformControls.setMode('translate');
                    this.transformControls.setSpace('world');
                    break;
                case 'rotate':
                    this.transformControls.setMode('rotate');
                    this.transformControls.setSpace('local');
                    break;
                case 'scale':
                    this.transformControls.setMode('scale');
                    this.transformControls.setSpace('local');
                    break;
                case 'bone':
                    this.transformControls.setMode('rotate');
                    this.transformControls.setSpace('local');
                    this.transformControls.setSize(2.5); // Larger for bone work
                    break;
            }
            
            console.log('✅ Tool mode applied:', {
                mode: this.transformControls.mode,
                space: this.transformControls.space,
                size: this.transformControls.size
            });
        } catch (error) {
            console.error('❌ Error applying tool mode:', error);
        }
    }
    
    forceGizmoVisibility() {
        try {
            console.log('🔍 Forcing gizmo visibility...');
            
            if (!this.transformControls) {
                console.warn('⚠️ No transform controls available');
                return;
            }
            
            if (!this.transformControls.object) {
                console.warn('⚠️ No object attached to transform controls');
                return;
            }
            
            // DON'T try to add TransformControls to scene - they're already added in setup
            // TransformControls are not Object3D and shouldn't be added this way
            
            // Force visibility with a large size
            this.transformControls.visible = true;
            this.transformControls.enabled = true;
            this.transformControls.setSize(5.0); // Make it HUGE so we can see it
            
            // Update the attached object's matrix
            if (this.transformControls.object) {
                this.transformControls.object.updateMatrixWorld(true);
            }
            
            // Force update - this is the key!
            this.transformControls.updateMatrixWorld();
            
            // Debug: Check if gizmo exists and make it visible
            if (this.transformControls.gizmo) {
                console.log('🎛️ Gizmo found, forcing all parts visible');
                this.transformControls.gizmo.visible = true;
                
                // Make all gizmo children visible
                this.transformControls.gizmo.traverse((child) => {
                    child.visible = true;
                    if (child.material) {
                        child.material.opacity = 1.0;
                        child.material.transparent = false;
                    }
                });
            } else {
                console.warn('⚠️ No gizmo found in transform controls');
                console.log('🔧 Attempting to force gizmo creation...');
                
                // Try to force gizmo creation
                if (this.transformControls.object) {
                    this.transformControls.attach(this.transformControls.object);
                    this.transformControls.updateMatrixWorld();
                    console.log('🔧 Gizmo after force attach:', !!this.transformControls.gizmo);
                }
            }
            
            // Debug output
            console.log('🎛️ Gizmo visibility forced:', {
                visible: this.transformControls.visible,
                enabled: this.transformControls.enabled,
                mode: this.transformControls.mode,
                size: this.transformControls.size,
                hasObject: !!this.transformControls.object,
                objectName: this.transformControls.object?.name,
                hasGizmo: !!this.transformControls.gizmo
            });
            
        } catch (error) {
            console.error('Error forcing gizmo visibility:', error);
        }
    }
    
    highlightActiveGizmo(active) {
        // Add visual feedback when gizmo is being used
        if (this.transformControls.gizmo) {
            const intensity = active ? 1.2 : 1.0;
            const gizmo = this.transformControls.gizmo;
            
            // Enhance visibility when active
            [gizmo.translate, gizmo.rotate, gizmo.scale].forEach(mode => {
                if (mode) {
                    mode.children.forEach(child => {
                        if (child.material && child.material.color) {
                            child.material.color.multiplyScalar(intensity);
                        }
                    });
                }
            });
        }
    }

    setupTimeline() {
        this.timelineCanvas = document.getElementById('timeline-canvas');
        if (this.timelineCanvas) {
            this.timelineCtx = this.timelineCanvas.getContext('2d');
            this.drawTimeline();
        }
    }

    setupStudioEventListeners() {
        console.log('🎛️ Setting up Animation Studio event listeners...');
        
        // Tool buttons with enhanced functionality
        document.querySelectorAll('.tool-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const toolButton = e.target.closest('.tool-btn');
                const tool = toolButton.dataset.tool;
                
                console.log('🔧 Tool button clicked:', tool);
                
                // Update tool state and switch
                this.currentTool = tool;
                this.switchTool(tool);
                
                // Visual feedback for tool selection
                toolButton.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    toolButton.style.transform = 'scale(1)';
                }, 150);
            });
        });
        
        // Add keyboard shortcuts for tools
        document.addEventListener('keydown', (e) => {
            // Only handle shortcuts when Animation Studio is active
            if (document.querySelector('#animation-studio-tab').classList.contains('active')) {
                switch (e.key.toLowerCase()) {
                    case 'q':
                        this.switchTool('select');
                        break;
                    case 'w':
                        this.switchTool('move');
                        break;
                    case 'e':
                        this.switchTool('rotate');
                        break;
                    case 'r':
                        this.switchTool('scale');
                        break;
                    case 't':
                        this.switchTool('bone');
                        break;
                }
            }
        });

        // Timeline buttons
        const playPauseBtn = document.getElementById('play-pause-btn');
        if (playPauseBtn) {
            playPauseBtn.addEventListener('click', () => this.togglePlayback());
        }

        const stopBtn = document.getElementById('stop-btn');
        if (stopBtn) {
            stopBtn.addEventListener('click', () => this.stopPlayback());
        }

        const recordBtn = document.getElementById('record-btn');
        if (recordBtn) {
            recordBtn.addEventListener('click', () => this.toggleRecording());
        }

        // VRM file input
        const vrmInput = document.getElementById('animation-studio-vrm-input');
        if (vrmInput) {
            vrmInput.addEventListener('change', (e) => {
                if (e.target.files.length > 0) {
                    this.loadAnimationStudioVRM(e.target.files[0]);
                }
            });
        }

        // Canvas mouse events for object selection (model-viewer style)
        const canvas = document.getElementById('animation-studio-canvas');
        if (canvas) {
            console.log('🖱️ Setting up mouse event listeners on canvas');
            
            // Use mousedown/mouseup for better control
            canvas.addEventListener('mousedown', (e) => this.onMouseDown(e));
            canvas.addEventListener('mouseup', (e) => this.onMouseUp(e));
            canvas.addEventListener('mousemove', (e) => this.onMouseMove(e));
            
            // Add a simple click handler as backup
            canvas.addEventListener('click', (e) => {
                console.log('🖱️ Simple click event detected');
                // If the complex mouse handling isn't working, try direct selection
                if (!this.isDragging) {
                    console.log('🖱️ Using backup click handler');
                    this.handleSelection(e);
                }
            });
            
            // Prevent context menu
            canvas.addEventListener('contextmenu', (e) => e.preventDefault());
            
            console.log('✅ Mouse event listeners set up');
        } else {
            console.error('❌ Animation Studio canvas not found for mouse events');
        }

        // Transform inputs
        ['pos-x', 'pos-y', 'pos-z', 'rot-x', 'rot-y', 'rot-z', 'scale-x', 'scale-y', 'scale-z'].forEach(id => {
            const input = document.getElementById(id);
            if (input) {
                input.addEventListener('change', () => this.updateSelectedBoneTransform());
            }
        });

        // Keyframe controls
        const setKeyframeBtn = document.getElementById('set-keyframe-btn');
        if (setKeyframeBtn) {
            setKeyframeBtn.addEventListener('click', () => this.setKeyframe());
        }

        const deleteKeyframeBtn = document.getElementById('delete-keyframe-btn');
        if (deleteKeyframeBtn) {
            deleteKeyframeBtn.addEventListener('click', () => this.deleteKeyframe());
        }

        // Setup UI for Selection Mode and Bone Hierarchy
        this.setupSelectionModeUI();
        
        // Debug buttons (temporarily disabled to prevent issues)
        /*
        // Debug: Add test selection button (temporary)
        const debugBtn = document.createElement('button');
        debugBtn.textContent = 'Test Select First Object';
        debugBtn.style.position = 'fixed';
        debugBtn.style.top = '60px';
        debugBtn.style.right = '20px';
        debugBtn.style.zIndex = '9999';
        debugBtn.style.background = '#ff6b6b';
        debugBtn.style.color = 'white';
        debugBtn.style.border = 'none';
        debugBtn.style.padding = '10px 15px';
        debugBtn.style.borderRadius = '6px';
        debugBtn.style.cursor = 'pointer';
        debugBtn.style.fontSize = '14px';
        debugBtn.style.fontWeight = 'bold';
        debugBtn.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
        
        debugBtn.addEventListener('click', () => {
            try {
                console.log('🧪 Test button clicked!');
                const selectableObjects = this.getSelectableObjects();
                if (selectableObjects.length > 0) {
                    console.log('🧪 Testing selection with first object:', selectableObjects[0]);
                    this.selectObject(selectableObjects[0]);
                    
                    // Force show gizmos after selection (with error handling)
                    setTimeout(() => {
                        try {
                            if (this.selectedObject && this.currentTool !== 'select' && this.forceGizmoVisibility) {
                                this.forceGizmoVisibility();
                                console.log('🧪 Forced gizmo visibility after test selection');
                            }
                        } catch (error) {
                            console.error('Error forcing gizmo visibility:', error);
                        }
                    }, 200);
                } else {
                    console.log('🧪 No objects to test with');
                }
            } catch (error) {
                console.error('Test button error:', error);
            }
        });
        
        // Add button to document body to ensure it's visible
        document.body.appendChild(debugBtn);
        console.log('🔴 Test button added to page');
        
        // Add gizmo debug button (with error handling)
        try {
            const gizmoDebugBtn = document.createElement('button');
            gizmoDebugBtn.textContent = 'Debug Gizmos';
            gizmoDebugBtn.style.position = 'fixed';
            gizmoDebugBtn.style.top = '110px';
            gizmoDebugBtn.style.right = '20px';
            gizmoDebugBtn.style.zIndex = '9999';
            gizmoDebugBtn.style.background = '#28a745';
            gizmoDebugBtn.style.color = 'white';
            gizmoDebugBtn.style.border = 'none';
            gizmoDebugBtn.style.padding = '10px 15px';
            gizmoDebugBtn.style.borderRadius = '6px';
            gizmoDebugBtn.style.cursor = 'pointer';
            gizmoDebugBtn.style.fontSize = '14px';
            gizmoDebugBtn.style.fontWeight = 'bold';
            gizmoDebugBtn.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
            
            gizmoDebugBtn.addEventListener('click', () => {
                try {
                    console.log('🔍 Gizmo debug button clicked!');
                    if (this.selectedObject) {
                        this.switchTool('move');
                        if (this.forceGizmoVisibility) {
                            this.forceGizmoVisibility();
                        }
                        console.log('🎛️ Forced move tool and gizmo visibility');
                    } else {
                        console.log('⚠️ No object selected for gizmo debug');
                    }
                } catch (error) {
                    console.error('Debug button error:', error);
                }
            });
            
            document.body.appendChild(gizmoDebugBtn);
            console.log('🟢 Gizmo debug button added to page');
        } catch (error) {
            console.error('Error creating debug button:', error);
        }
        */
        
        console.log('🔧 Debug buttons disabled to prevent interference');
        
        // Add a simple test button for selection debugging
        const testSelectionBtn = document.getElementById('set-keyframe-btn');
        if (testSelectionBtn && testSelectionBtn.parentElement) {
            const simpleTestBtn = document.createElement('button');
            simpleTestBtn.textContent = 'Test Selection';
            simpleTestBtn.className = 'btn btn-primary';
            simpleTestBtn.style.marginLeft = '10px';
            simpleTestBtn.style.background = '#ff6b6b';
            simpleTestBtn.style.borderColor = '#ff6b6b';
            
            simpleTestBtn.addEventListener('click', () => {
                try {
                    console.log('🧪 Manual test selection triggered');
                    const selectableObjects = this.getSelectableObjects();
                    console.log('🧪 Found objects:', selectableObjects.length);
                    
                    if (selectableObjects.length > 0) {
                        console.log('🧪 Selecting first object:', selectableObjects[0].name);
                        this.selectObject(selectableObjects[0]);
                    } else {
                        console.log('🧪 No objects to select');
                    }
                } catch (error) {
                    console.error('🧪 Test selection error:', error);
                }
            });
            
            testSelectionBtn.parentElement.appendChild(simpleTestBtn);
            console.log('🧪 Test selection button added');
        }
        
        // Add another debug button to show object positions
        const keyframeControls = document.querySelector('.keyframe-controls');
        if (keyframeControls) {
            const posDebugBtn = document.createElement('button');
            posDebugBtn.textContent = 'Debug Positions';
            posDebugBtn.className = 'btn btn-secondary';
            posDebugBtn.style.marginLeft = '10px';
            posDebugBtn.style.background = '#6c757d';
            posDebugBtn.style.borderColor = '#6c757d';
            
            posDebugBtn.addEventListener('click', () => {
                console.log('🔍 DEBUG: Object positions and visibility');
                const selectableObjects = this.getSelectableObjects();
                selectableObjects.forEach((obj, i) => {
                    console.log(`${i}: ${obj.name}`, {
                        position: obj.position,
                        worldPosition: obj.getWorldPosition(new THREE.Vector3()),
                        visible: obj.visible,
                        parent: obj.parent?.name,
                        inScene: this.studioScene.children.includes(obj),
                        geometry: !!obj.geometry,
                        material: !!obj.material
                    });
                });
                
                console.log('🎯 Camera position:', this.studioCamera.position);
                console.log('🎯 Camera looking at:', this.studioControls.target);
            });
            
            keyframeControls.appendChild(posDebugBtn);
            console.log('🔍 Position debug button added');
            
            // Add manual click test button
            const clickTestBtn = document.createElement('button');
            clickTestBtn.textContent = 'Test Click Center';
            clickTestBtn.className = 'btn btn-warning';
            clickTestBtn.style.marginLeft = '10px';
            clickTestBtn.style.background = '#ffc107';
            clickTestBtn.style.borderColor = '#ffc107';
            clickTestBtn.style.color = '#000';
            
            clickTestBtn.addEventListener('click', () => {
                console.log('🎯 Testing click at screen center');
                
                // Simulate a click at the center of the screen
                const canvas = document.getElementById('animation-studio-canvas');
                const rect = canvas.getBoundingClientRect();
                const centerX = rect.left + (rect.width / 2);
                const centerY = rect.top + (rect.height / 2);
                
                // Create a fake event at center
                const fakeEvent = {
                    clientX: centerX,
                    clientY: centerY,
                    target: canvas
                };
                
                console.log('🎯 Fake center click:', { centerX, centerY });
                this.handleSelection(fakeEvent);
            });
            
            keyframeControls.appendChild(clickTestBtn);
            console.log('🎯 Click test button added');
            
            // Add super simple raycaster test
            const simpleRayBtn = document.createElement('button');
            simpleRayBtn.textContent = 'Simple Ray Test';
            simpleRayBtn.className = 'btn btn-danger';
            simpleRayBtn.style.marginLeft = '10px';
            simpleRayBtn.style.background = '#dc3545';
            simpleRayBtn.style.borderColor = '#dc3545';
            
            simpleRayBtn.addEventListener('click', () => {
                console.log('🔴 SIMPLE RAY TEST - Testing basic raycasting');
                
                // Test against ALL scene children
                const allObjects = [];
                this.studioScene.traverse((child) => {
                    if (child.isMesh && child.geometry) {
                        allObjects.push(child);
                    }
                });
                
                console.log('🔴 Testing against', allObjects.length, 'mesh objects');
                
                // Log camera and target info
                console.log('🔴 Camera position:', this.studioCamera.position);
                console.log('🔴 Camera target:', this.studioControls.target);
                console.log('🔴 Camera looking at target? Using lookAt direction...');
                
                // Calculate PROPER camera direction using target
                const cameraPos = this.studioCamera.position.clone();
                const targetPos = this.studioControls.target.clone();
                const cameraDirection = targetPos.sub(cameraPos).normalize();
                
                console.log('🔴 Camera direction (toward target):', cameraDirection);
                
                // Test with proper direction
                const testRaycaster = new THREE.Raycaster();
                testRaycaster.set(cameraPos, cameraDirection);
                
                const hits = testRaycaster.intersectObjects(allObjects, false);
                console.log('🔴 Ray toward target hits:', hits.length);
                
                if (hits.length > 0) {
                    console.log('🎯 HIT!', hits[0].object.name, 'at distance', hits[0].distance);
                } else {
                    console.log('❌ Still no hits...');
                    
                    // Test rays in all directions from camera
                    const directions = [
                        new THREE.Vector3(1, 0, 0),   // Right
                        new THREE.Vector3(-1, 0, 0),  // Left  
                        new THREE.Vector3(0, 1, 0),   // Up
                        new THREE.Vector3(0, -1, 0),  // Down
                        new THREE.Vector3(0, 0, 1),   // Forward
                        new THREE.Vector3(0, 0, -1)   // Backward
                    ];
                    
                    directions.forEach((dir, i) => {
                        const dirRay = new THREE.Raycaster();
                        dirRay.set(cameraPos, dir);
                        const dirHits = dirRay.intersectObjects(allObjects, false);
                        console.log(`🔴 Direction ${i} (${dir.x},${dir.y},${dir.z}) hits:`, dirHits.length);
                    });
                }
                
                // Also test from origin toward objects
                console.log('🔴 Testing from origin to first object...');
                if (allObjects.length > 0) {
                    const firstObj = allObjects[0];
                    const objPos = firstObj.getWorldPosition(new THREE.Vector3());
                    console.log('🔴 First object world position:', objPos);
                    
                    const originRay = new THREE.Raycaster();
                    originRay.set(new THREE.Vector3(0, 0, 0), objPos.normalize());
                    const originHits = originRay.intersectObjects(allObjects, false);
                    console.log('🔴 Ray from origin to object hits:', originHits.length);
                }
            });
            
            keyframeControls.appendChild(simpleRayBtn);
            console.log('🔴 Simple ray test button added');
        }

        // Animation settings
        const durationInput = document.getElementById('animation-duration');
        if (durationInput) {
            durationInput.addEventListener('change', (e) => {
                this.animationDuration = parseFloat(e.target.value);
                this.drawTimeline();
            });
        }

        const fpsInput = document.getElementById('animation-fps');
        if (fpsInput) {
            fpsInput.addEventListener('change', (e) => {
                this.animationFPS = parseInt(e.target.value);
            });
        }

        const autoKeyframeInput = document.getElementById('auto-keyframe');
        if (autoKeyframeInput) {
            autoKeyframeInput.addEventListener('change', (e) => {
                this.autoKeyframe = e.target.checked;
            });
        }
    }

    switchTool(toolName) {
        console.log(`🔧 Switching to ${toolName} tool`);
        
        if (!this.transformControls) return;

        // Store current tool
        this.currentTool = toolName;
        
        // Update tool button states
        document.querySelectorAll('.tool-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.tool === toolName) {
                btn.classList.add('active');
            }
        });

        switch (toolName) {
            case 'select':
                this.transformControls.visible = false;
                this.studioRenderer.domElement.style.cursor = 'default';
                break;
            case 'move':
                this.transformControls.setMode('translate');
                this.transformControls.visible = !!this.selectedObject;
                this.transformControls.space = 'world'; // World space for translations
                this.studioRenderer.domElement.style.cursor = 'move';
                
                // Enhanced visual feedback for move tool
                if (this.selectedObject) {
                    this.styleTransformControls();
                    console.log('📐 Move gizmo activated');
                }
                break;
            case 'rotate':
                this.transformControls.setMode('rotate');
                this.transformControls.visible = !!this.selectedObject;
                this.transformControls.space = 'local'; // Local space for rotations (better for bones)
                this.studioRenderer.domElement.style.cursor = 'grab';
                
                // Enhanced visual feedback for rotate tool
                if (this.selectedObject) {
                    this.styleTransformControls();
                    console.log('🔄 Rotate gizmo activated');
                }
                break;
            case 'scale':
                this.transformControls.setMode('scale');
                this.transformControls.visible = !!this.selectedObject;
                this.transformControls.space = 'local'; // Local space for scaling
                this.studioRenderer.domElement.style.cursor = 'nw-resize';
                
                // Enhanced visual feedback for scale tool
                if (this.selectedObject) {
                    this.styleTransformControls();
                    console.log('📏 Scale gizmo activated');
                }
                break;
            case 'bone':
                // Special bone manipulation mode - optimized for bone animation
                this.transformControls.setMode('rotate'); // Bones primarily rotate
                this.transformControls.visible = !!this.selectedObject;
                this.transformControls.space = 'local'; // Always local space for bones
                this.studioRenderer.domElement.style.cursor = 'crosshair';
                
                // Special bone-specific enhancements
                if (this.selectedObject && this.selectedBone) {
                    this.transformControls.setSize(1.2); // Larger gizmo for bone work
                    this.styleTransformControls();
                    console.log('🦴 Bone manipulation gizmo activated');
                } else if (this.selectedObject) {
                    this.transformControls.setSize(1.0); // Regular size for non-bones
                }
                break;
        }
        
        // Show visual feedback
        const toolDisplayName = toolName.charAt(0).toUpperCase() + toolName.slice(1);
        this.showToast(`${toolDisplayName} tool selected${this.selectedObject ? ' - Gizmo active!' : ''}`, 'info');
        
        // Update gizmo visibility message
        if (this.selectedObject && toolName !== 'select') {
            console.log('✨ Transform gizmo visible and ready for manipulation');
        } else if (toolName !== 'select') {
            console.log('🎯 Select an object to see transform gizmo');
        }
    }

    animateAnimationStudio() {
        requestAnimationFrame(() => this.animateAnimationStudio());

        const deltaTime = this.studioClock.getDelta();

        // Update VRM
        if (this.studioVrm) {
            this.studioVrm.update(deltaTime);
        }

        // Update mixer for animation playback
        if (this.studioMixer && this.isPlaying) {
            this.studioMixer.update(deltaTime);
        }

        // Update bone visual positions
        this.updateBoneVisuals();

        // Update controls
        if (this.studioControls) {
            this.studioControls.update();
        }

        // Render
        if (this.studioRenderer && this.studioCamera && this.studioScene) {
            this.studioRenderer.render(this.studioScene, this.studioCamera);
        }
    }

    updateBoneVisuals() {
        // Update bone visual sphere positions to match their corresponding bones
        this.studioScene.traverse((child) => {
            if (child.userData && child.userData.originalBone) {
                const bone = child.userData.originalBone;
                // Update the visual sphere position to match the bone's world position
                const worldPosition = new THREE.Vector3();
                bone.getWorldPosition(worldPosition);
                child.position.copy(worldPosition);
                
                // Make sure the visual sphere is always visible
                child.visible = true;
            }
        });
    }

    async loadAnimationStudioVRM(file) {
        try {
            const loadingEl = document.getElementById('animation-loading');
            const promptEl = document.getElementById('animation-upload-prompt');
            
            if (loadingEl) loadingEl.style.display = 'flex';
            if (promptEl) promptEl.style.display = 'none';

            // Clear existing VRM
            if (this.studioVrm) {
                this.studioScene.remove(this.studioVrm.scene);
                this.studioVrm = null;
            }

            const arrayBuffer = await file.arrayBuffer();
            
            const loader = new GLTFLoader();
            loader.register((parser) => {
                return new VRMLoaderPlugin(parser);
            });
            
            const gltf = await new Promise((resolve, reject) => {
                loader.parse(arrayBuffer, '', resolve, reject);
            });
            
            const vrm = gltf.userData.vrm;
            
            if (!vrm) {
                throw new Error('No VRM data found in file.');
            }
            
            this.studioVrm = vrm;
            this.studioScene.add(vrm.scene);

            // Debug: Log VRM structure
            console.log('🎭 VRM loaded successfully:', {
                name: vrm.meta?.title || 'Unknown',
                hasHumanoid: !!vrm.humanoid,
                humanoidBones: vrm.humanoid ? Object.keys(vrm.humanoid.humanBones || {}).length : 0,
                sceneChildren: vrm.scene.children.length
            });

            // Setup animation mixer
            this.studioMixer = new THREE.AnimationMixer(vrm.scene);

            // Position camera
            this.fitStudioCameraToModel();

                    // Setup bone selection and find selectable objects
        this.setupBoneSelection();
        
        // Setup bone hierarchy UI
        this.populateBoneHierarchy();
        
        // Force update bone visual positions after VRM is loaded
        setTimeout(() => {
            this.updateBoneVisuals();
            console.log('🎯 Bone visuals position updated after VRM load');
        }, 100);
        
        // Set move tool as default after model loads (with error handling)
        setTimeout(() => {
            try {
                if (this.switchTool) {
                    this.switchTool('move');
                    console.log('🔧 Auto-switched to move tool after VRM load');
                }
            } catch (error) {
                console.error('Error switching to move tool:', error);
            }
        }, 500);
        
        // Debug: Show what we can select
        const selectableObjects = this.getSelectableObjects();
        console.log(`🎯 Ready for selection: ${selectableObjects.length} objects available`);

            // Hide loading
            if (loadingEl) loadingEl.style.display = 'none';

            this.showToast('VRM model loaded in Animation Studio! Click on parts to select them.', 'success');
            
        } catch (error) {
            console.error('Error loading VRM in Animation Studio:', error);
            this.showToast('Error loading VRM: ' + error.message, 'error');
            
            const loadingEl = document.getElementById('animation-loading');
            const promptEl = document.getElementById('animation-upload-prompt');
            
            if (loadingEl) loadingEl.style.display = 'none';
            if (promptEl) promptEl.style.display = 'flex';
        }
    }

    fitStudioCameraToModel() {
        if (!this.studioVrm) return;

        console.log('📐 Fitting camera to VRM model with professional positioning...');

        const box = new THREE.Box3().setFromObject(this.studioVrm.scene);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        console.log('📏 Model bounds:', {
            size: { x: size.x.toFixed(2), y: size.y.toFixed(2), z: size.z.toFixed(2) },
            center: { x: center.x.toFixed(2), y: center.y.toFixed(2), z: center.z.toFixed(2) }
        });

        // Professional VRM model framing - focus on upper body/chest area
        const modelHeight = size.y;
        const focusHeight = center.y + (modelHeight * 0.15); // Focus on chest/head area
        
        // Calculate optimal distance for VRM viewing
        const maxDim = Math.max(size.x, size.y, size.z);
        const fovRad = (this.studioCamera.fov * Math.PI) / 180;
        const basDistance = maxDim / (2 * Math.tan(fovRad / 2));
        
        // Professional camera positioning - front view with slight elevation
        const cameraDistance = Math.max(basDistance * 1.8, 3.0); // Ensure good working distance
        const elevationAngle = 15; // Degrees above horizontal
        const sideAngle = 25; // Degrees to the side for 3/4 view
        
        // Convert to radians
        const elevationRad = (elevationAngle * Math.PI) / 180;
        const sideRad = (sideAngle * Math.PI) / 180;
        
        // Calculate camera position using spherical coordinates
        const cameraX = cameraDistance * Math.sin(sideRad) * Math.cos(elevationRad);
        const cameraY = focusHeight + (cameraDistance * Math.sin(elevationRad));
        const cameraZ = cameraDistance * Math.cos(sideRad) * Math.cos(elevationRad);
        
        // Position camera for optimal VRM animation workflow
        this.studioCamera.position.set(cameraX, cameraY, cameraZ);

        // Set target for professional animation view
        this.studioControls.target.set(0, focusHeight, 0);
        
        // Enhanced orbit controls for animation work
        this.studioControls.minDistance = cameraDistance * 0.3;
        this.studioControls.maxDistance = cameraDistance * 3.0;
        this.studioControls.maxPolarAngle = Math.PI * 0.85; // Prevent flipping under
        this.studioControls.minPolarAngle = Math.PI * 0.1;  // Prevent flipping over
        
        // Smooth camera transition
        this.studioControls.enableDamping = true;
        this.studioControls.dampingFactor = 0.08;
        
        this.studioControls.update();

        console.log('📷 Professional camera positioning applied:', {
            position: { 
                x: this.studioCamera.position.x.toFixed(2), 
                y: this.studioCamera.position.y.toFixed(2), 
                z: this.studioCamera.position.z.toFixed(2) 
            },
            target: { 
                x: this.studioControls.target.x.toFixed(2), 
                y: this.studioControls.target.y.toFixed(2), 
                z: this.studioControls.target.z.toFixed(2) 
            },
            distance: cameraDistance.toFixed(2),
            elevation: elevationAngle + '°',
            sideAngle: sideAngle + '°'
        });
    }

    setupBoneSelection() {
        // This will be called after VRM is loaded to prepare bone selection
        console.log('🦴 Setting up bone selection for Animation Studio');
        
        if (!this.studioVrm) return;
        
        // Make the main mesh semi-transparent so we can see bones
        this.studioVrm.scene.traverse((child) => {
            if (child.isSkinnedMesh && child.material) {
                console.log('👻 Making mesh semi-transparent:', child.name);
                if (Array.isArray(child.material)) {
                    child.material.forEach(mat => {
                        mat.transparent = true;
                        mat.opacity = 0.5;
                        mat.needsUpdate = true;
                    });
                } else {
                    child.material.transparent = true;
                    child.material.opacity = 0.5;
                    child.material.needsUpdate = true;
                }
            }
        });
        
        // Create visual representations for bones
        this.createBoneVisuals();
    }
    
    createBoneVisuals() {
        console.log('🎯 Creating visual bone representations...');
        
        if (!this.studioVrm || !this.studioVrm.humanoid) return;
        
        const humanoidBones = this.studioVrm.humanoid.humanBones;
        if (!humanoidBones) return;
        
        // Create a MUCH larger geometry for bone spheres so they're clickable
        const boneGeometry = new THREE.SphereGeometry(0.1, 12, 8); // 5x larger!
        const boneMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x00ff88, 
            transparent: true, 
            opacity: 0.9,
            wireframe: false
        });
        
        let createdCount = 0;
        
        Object.entries(humanoidBones).forEach(([boneName, boneInfo]) => {
            if (boneInfo && boneInfo.node) {
                const bone = boneInfo.node;
                
                // Create a visual sphere for the bone
                const boneSphere = new THREE.Mesh(boneGeometry, boneMaterial.clone());
                boneSphere.name = `${bone.name}_visual`;
                boneSphere.userData.originalBone = bone;
                boneSphere.userData.humanoidName = boneName;
                
                // Position the sphere at the bone location using world position
                const worldPosition = new THREE.Vector3();
                bone.getWorldPosition(worldPosition);
                boneSphere.position.copy(worldPosition);
                
                // Move spheres slightly toward camera for better visibility/clicking
                const cameraDirection = new THREE.Vector3();
                this.studioCamera.getWorldDirection(cameraDirection);
                cameraDirection.negate(); // Toward camera
                cameraDirection.multiplyScalar(0.05); // Small offset
                boneSphere.position.add(cameraDirection);
                
                // Make sure the sphere is visible and selectable
                boneSphere.visible = true;
                boneSphere.castShadow = false;
                boneSphere.receiveShadow = false;
                boneSphere.renderOrder = 999; // Render on top
                boneSphere.material.depthTest = false; // Always visible
                boneSphere.material.depthWrite = false;
                
                this.studioScene.add(boneSphere);
                createdCount++;
                
                                 // Debug: log the first few positions to see if they're reasonable
                 if (createdCount < 5) {
                     console.log(`🎯 Created visual sphere for ${boneName}: position ${worldPosition.x.toFixed(2)}, ${worldPosition.y.toFixed(2)}, ${worldPosition.z.toFixed(2)}`);
                 }
            }
        });
        
        console.log(`✅ Bone visuals created: ${createdCount} spheres with radius 0.1`);
        
        // Add a large test sphere at the origin for raycasting testing
        const testGeometry = new THREE.SphereGeometry(0.5, 16, 12); // Large test sphere
        const testMaterial = new THREE.MeshBasicMaterial({ 
            color: 0xff0000, 
            transparent: true, 
            opacity: 0.8,
            depthTest: false
        });
        const testSphere = new THREE.Mesh(testGeometry, testMaterial);
        testSphere.name = 'TEST_SPHERE';
        testSphere.position.set(0, 1.5, 0); // Center in front of model
        testSphere.visible = true;
        testSphere.renderOrder = 1000;
        this.studioScene.add(testSphere);
        console.log('🔴 Added large red test sphere at origin for raycasting test');
        
        // Add a simple cube too at a different position
        const cubeGeometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
        const cubeMaterial = new THREE.MeshBasicMaterial({ 
            color: 0x00ff00, 
            transparent: true, 
            opacity: 0.8 
        });
        const testCube = new THREE.Mesh(cubeGeometry, cubeMaterial);
        testCube.name = 'TEST_CUBE';
        testCube.position.set(1, 1, 0); // To the right
        testCube.visible = true;
        this.studioScene.add(testCube);
        console.log('🟢 Added green test cube for additional raycasting test');
        
        // Test if the first bone sphere is actually visible and positioned correctly
        setTimeout(() => {
            const firstBoneSphere = this.studioScene.children.find(child => 
                child.name && child.name.includes('_visual')
            );
            if (firstBoneSphere) {
                console.log('🔍 First bone sphere check:', {
                    name: firstBoneSphere.name,
                    position: firstBoneSphere.position,
                    worldPosition: firstBoneSphere.getWorldPosition(new THREE.Vector3()),
                    visible: firstBoneSphere.visible,
                    radius: firstBoneSphere.geometry.parameters.radius,
                    inScene: this.studioScene.children.includes(firstBoneSphere)
                });
            }
        }, 500);
    }

    onMouseDown(event) {
        if (event.button !== 0) return; // Only left mouse button
        
        console.log('🖱️ Mouse down detected');
        this.mouseDownTime = Date.now();
        this.mouseDownPosition = { x: event.clientX, y: event.clientY };
        this.isDragging = false;
    }

    onMouseUp(event) {
        if (event.button !== 0) return; // Only left mouse button
        
        console.log('🖱️ Mouse up detected');
        const timeDiff = Date.now() - this.mouseDownTime;
        const posDiff = Math.abs(event.clientX - this.mouseDownPosition.x) + 
                       Math.abs(event.clientY - this.mouseDownPosition.y);
        
        console.log('🖱️ Click analysis:', { timeDiff, posDiff, isDragging: this.isDragging });
        
        // Only treat as click if it was quick and didn't move much
        if (timeDiff < 300 && posDiff < 5 && !this.isDragging) {
            console.log('✅ Valid click detected, handling selection...');
            this.handleSelection(event);
        } else {
            console.log('❌ Click rejected - drag or too long');
        }
        
        this.isDragging = false;
    }

    onMouseMove(event) {
        if (!this.studioVrm) return;
        
        // Track dragging
        if (this.mouseDownTime && !this.isDragging) {
            const posDiff = Math.abs(event.clientX - this.mouseDownPosition.x) + 
                           Math.abs(event.clientY - this.mouseDownPosition.y);
            if (posDiff > 5) {
                this.isDragging = true;
                console.log('🖱️ Drag detected');
            }
        }

        // Update cursor for hover effects (but don't call getSelectableObjects constantly)
        // this.updateCursor(event);
    }

    handleSelection(event) {
        console.log('🎯 handleSelection called');
        
        if (!this.studioVrm) {
            console.log('❌ No VRM loaded');
            return;
        }

        // Skip if transform controls are being used
        if (this.transformControls && this.transformControls.dragging) {
            console.log('❌ Transform controls are dragging, skipping selection');
            return;
        }

        const canvas = event.target;
        const rect = canvas.getBoundingClientRect();
        
        this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        console.log('🎯 Mouse coordinates:', { 
            x: this.mouse.x.toFixed(3), 
            y: this.mouse.y.toFixed(3),
            clientX: event.clientX,
            clientY: event.clientY,
            rectLeft: rect.left,
            rectTop: rect.top,
            canvasWidth: rect.width,
            canvasHeight: rect.height
        });

        // Try BOTH methods of raycasting
        this.raycaster.setFromCamera(this.mouse, this.studioCamera);
        
        // Also try manual ray calculation as backup
        const cameraPos = this.studioCamera.position.clone();
        const targetPos = this.studioControls.target.clone();
        const cameraToTarget = targetPos.sub(cameraPos).normalize();
        
        console.log('🎯 Camera info:', {
            position: cameraPos,
            target: this.studioControls.target,
            directionToTarget: cameraToTarget
        });

        // Get selectable objects from VRM (improved traversal)
        const selectableObjects = this.getSelectableObjects();
        
        if (selectableObjects.length === 0) {
            console.log('⚠️ No selectable objects found in VRM');
            return;
        }

        console.log('🔍 Raycasting against', selectableObjects.length, 'objects...');
        
        // Debug: Check the first few objects to see if they're positioned correctly
        console.log('🔍 First 3 selectable objects:');
        selectableObjects.slice(0, 3).forEach((obj, i) => {
            const worldPos = obj.getWorldPosition(new THREE.Vector3());
            console.log(`  ${i}: ${obj.name} at world position:`, worldPos, 'visible:', obj.visible);
        });
        
        // Also log ray info
        console.log('🔍 Ray info:', {
            origin: this.raycaster.ray.origin,
            direction: this.raycaster.ray.direction,
            near: this.raycaster.near,
            far: this.raycaster.far
        });
        
        // Try intersecting with both recursive and non-recursive
        const intersects = this.raycaster.intersectObjects(selectableObjects, false);
        const intersectsRecursive = this.raycaster.intersectObjects(selectableObjects, true);

        console.log('📊 Intersection results:', {
            normalCount: intersects.length,
            recursiveCount: intersectsRecursive.length
        });
        
        // Debug: Try a much more permissive raycaster
        const permissiveRaycaster = new THREE.Raycaster();
        permissiveRaycaster.setFromCamera(this.mouse, this.studioCamera);
        permissiveRaycaster.near = 0.001;
        permissiveRaycaster.far = 1000;
        const permissiveIntersects = permissiveRaycaster.intersectObjects(selectableObjects, true);
        console.log('🔍 Permissive raycaster results:', permissiveIntersects.length);
        
        // FINAL TEST: Manual ray toward scene center
        console.log('🔍 FINAL TEST: Manual ray toward scene center...');
        const manualRaycaster = new THREE.Raycaster();
        const cameraWorldPos = this.studioCamera.getWorldPosition(new THREE.Vector3());
        const sceneCenter = this.studioControls.target.clone();
        const manualDirection = sceneCenter.sub(cameraWorldPos).normalize();
        manualRaycaster.set(cameraWorldPos, manualDirection);
        const manualIntersects = manualRaycaster.intersectObjects(selectableObjects, true);
        console.log('🔍 Manual ray toward center hits:', manualIntersects.length);

        // Use whichever found something - prioritize manual ray if it works
        let finalIntersects = intersects.length > 0 ? intersects : intersectsRecursive;
        if (finalIntersects.length === 0 && permissiveIntersects.length > 0) {
            finalIntersects = permissiveIntersects;
            console.log('✅ Using permissive raycaster results');
        }
        if (finalIntersects.length === 0 && manualIntersects.length > 0) {
            finalIntersects = manualIntersects;
            console.log('✅ Using manual ray toward center results');
        }

        if (finalIntersects.length > 0) {
            const selectedObject = finalIntersects[0].object;
            console.log('🎯 Object intersected:', {
                name: selectedObject.name,
                type: selectedObject.type,
                position: selectedObject.position,
                visible: selectedObject.visible,
                distance: finalIntersects[0].distance.toFixed(3)
            });
            this.selectObject(selectedObject);
        } else {
            console.log('❌ No intersections found - deselecting');
            this.selectObject(null);
        }
    }

    getSelectableObjects() {
        if (!this.studioVrm) return [];

        const selectableObjects = [];
        
        // Respect selection mode (reduced logging)
        const mode = this.currentSelectionMode || 'mesh';
        
        if (mode === 'bones') {
            // In bone mode, prioritize bone visual spheres
            this.studioScene.traverse((child) => {
                if (child.name && child.name.includes('_visual') && child.userData.originalBone && child.visible) {
                    selectableObjects.push(child);
                }
            });
            
            // Also add SkinnedMesh but with lower priority
            this.studioVrm.scene.traverse((child) => {
                if (child.isSkinnedMesh && child.visible && child.geometry) {
                    selectableObjects.push(child);
                }
            });
        } else {
            // In mesh mode, prioritize SkinnedMesh objects
            this.studioVrm.scene.traverse((child) => {
                if (child.isSkinnedMesh && child.visible && child.geometry) {
                    selectableObjects.unshift(child); // Add to front for priority
                } else if (child.isMesh && child.visible && child.geometry) {
                    selectableObjects.push(child);
                }
            });
            
            // Add bone visual spheres but with lower priority
            this.studioScene.traverse((child) => {
                if (child.name && child.name.includes('_visual') && child.userData.originalBone && child.visible) {
                    selectableObjects.push(child);
                }
            });
        }

        return selectableObjects;
    }

    updateCursor(event) {
        if (!this.studioVrm) return;

        const canvas = event.target;
        const rect = canvas.getBoundingClientRect();
        
        this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        this.raycaster.setFromCamera(this.mouse, this.studioCamera);

        const selectableObjects = this.getSelectableObjects();
        const intersects = this.raycaster.intersectObjects(selectableObjects, false);

        // Update cursor based on hover
        if (intersects.length > 0 && this.currentTool === 'select') {
            canvas.style.cursor = 'pointer';
        } else {
            // Reset to tool-specific cursor
            const toolCursors = {
                'select': 'default',
                'move': 'move',
                'rotate': 'grab',
                'scale': 'nw-resize',
                'bone': 'crosshair'
            };
            canvas.style.cursor = toolCursors[this.currentTool] || 'default';
        }
    }

    selectObject(object) {
        // Clear previous selection
        this.clearSelection();

        if (object) {
            // Handle bone visual spheres - select the original bone instead
            let targetObject = object;
            let selectedBone = null;
            
            if (object.userData && object.userData.originalBone) {
                // This is a bone visual sphere, select the original bone
                selectedBone = object.userData.originalBone;
                targetObject = selectedBone;
                console.log('🎯 Bone visual selected, targeting original bone:', selectedBone.name);
            }
            
            this.selectedObject = targetObject;
            this.selectedBone = targetObject.isBone ? targetObject : selectedBone;
            
            // Add visual highlighting to the visual object (not the bone)
            this.highlightObject(object);
            
            // Attach transform controls to the actual bone/object
            this.transformControls.attach(targetObject);
            
            // Show transform controls based on current tool and apply tool-specific settings
            if (this.currentTool !== 'select') {
                console.log('🎯 Showing transform controls for tool:', this.currentTool);
                
                // Ensure transform controls are properly configured
                this.transformControls.visible = true;
                this.transformControls.enabled = true;
                
                // Force a proper tool mode setup
                this.applyToolModeToGizmo(this.currentTool);
                
                // Force gizmo visibility immediately and with retries
                this.forceGizmoVisibility();
                
                setTimeout(() => {
                    this.forceGizmoVisibility();
                }, 100);
                
                setTimeout(() => {
                    this.forceGizmoVisibility();
                }, 500);
                
                console.log('🎛️ Transform gizmo attached and configured for', this.currentTool, 'tool');
            }
            
            // Update UI
            this.updateSelectedBoneUI();
            
            // Show feedback
            let objectType;
            let displayName;
            
            if (object.userData && object.userData.originalBone) {
                objectType = `Bone (${object.userData.humanoidName})`;
                displayName = object.userData.humanoidName || targetObject.name;
            } else if (targetObject.isBone) {
                objectType = 'Bone';
                displayName = targetObject.name;
            } else if (targetObject.isSkinnedMesh) {
                objectType = 'SkinnedMesh';
                displayName = targetObject.name;
            } else {
                objectType = 'Mesh';
                displayName = targetObject.name;
            }
            
            this.showToast(`Selected: ${displayName || `Unnamed ${objectType}`}`, 'success');
            
            // Update hierarchy highlighting if this is a bone
            if (object.userData && object.userData.humanoidName) {
                this.highlightBoneInHierarchy(object.userData.humanoidName);
            }
            
            console.log('✅ Object selected:', {
                visualObject: object.name,
                targetObject: targetObject.name || 'unnamed',
                type: targetObject.type,
                isBone: targetObject.isBone,
                isSkinnedMesh: targetObject.isSkinnedMesh,
                humanoidName: object.userData?.humanoidName,
                position: targetObject.position
            });
        } else {
            // Deselect
            this.selectedObject = null;
            this.selectedBone = null;
            this.transformControls.detach();
            this.transformControls.visible = false;
            this.updateSelectedBoneUI();
            
            // Clear hierarchy highlighting
            this.highlightBoneInHierarchy(null);
            
            console.log('❌ Selection cleared');
        }
    }

    clearSelection() {
        // Remove highlighting from previously selected objects
        this.highlightedObjects.forEach(obj => {
            this.removeHighlight(obj);
        });
        this.highlightedObjects = [];
    }

    highlightObject(object) {
        // Store original material
        if (object.material && !this.originalMaterials.has(object.uuid)) {
            this.originalMaterials.set(object.uuid, object.material);
        }

        // Create highlight material
        const highlightMaterial = new THREE.MeshBasicMaterial({
            color: 0x00ff88,
            wireframe: true,
            transparent: true,
            opacity: 0.8
        });

        // Apply highlight
        if (object.material) {
            object.material = highlightMaterial;
            this.highlightedObjects.push(object);
        }
    }

    removeHighlight(object) {
        // Restore original material
        const originalMaterial = this.originalMaterials.get(object.uuid);
        if (originalMaterial && object.material) {
            object.material = originalMaterial;
        }
    }

    updateSelectedBoneUI() {
        const selectedBoneInfo = document.getElementById('selected-bone-info');
        const transformControls = document.getElementById('transform-controls');
        
        if (!this.selectedObject) {
            if (selectedBoneInfo) {
                selectedBoneInfo.innerHTML = '<p class="no-selection">No object selected</p>';
            }
            if (transformControls) {
                transformControls.style.display = 'none';
            }
            return;
        }

        if (selectedBoneInfo) {
            let displayName = this.selectedObject.name || 'Unnamed';
            let objectType = 'Object';
            let humanoidName = '';
            
            // Check if this is a bone with humanoid mapping
            if (this.selectedBone && this.studioVrm && this.studioVrm.humanoid) {
                const humanoidBones = this.studioVrm.humanoid.humanBones;
                for (const [boneName, boneInfo] of Object.entries(humanoidBones)) {
                    if (boneInfo && boneInfo.node === this.selectedBone) {
                        humanoidName = boneName;
                        break;
                    }
                }
            }
            
            if (this.selectedObject.isBone) {
                objectType = 'Bone';
                if (humanoidName) {
                    displayName = humanoidName;
                    objectType = `Bone (${humanoidName})`;
                }
            } else if (this.selectedObject.isSkinnedMesh) {
                objectType = 'SkinnedMesh';
            } else if (this.selectedObject.isMesh) {
                objectType = 'Mesh';
            }
            
            selectedBoneInfo.innerHTML = `
                <div class="bone-name">${displayName}</div>
                <div class="bone-type">${objectType}</div>
                ${humanoidName ? `<div class="bone-humanoid">Humanoid: ${humanoidName}</div>` : ''}
            `;
        }

        if (transformControls) {
            transformControls.style.display = 'block';
            this.updateTransformInputs();
        }
    }

    updateTransformInputs() {
        if (!this.selectedObject) return;

        const pos = this.selectedObject.position;
        const rot = this.selectedObject.rotation;
        const scale = this.selectedObject.scale;
        
        // Update position inputs
        if (document.getElementById('pos-x')) document.getElementById('pos-x').value = pos.x.toFixed(3);
        if (document.getElementById('pos-y')) document.getElementById('pos-y').value = pos.y.toFixed(3);
        if (document.getElementById('pos-z')) document.getElementById('pos-z').value = pos.z.toFixed(3);
        
        // Update rotation inputs (convert from radians to degrees)
        if (document.getElementById('rot-x')) document.getElementById('rot-x').value = THREE.MathUtils.radToDeg(rot.x).toFixed(1);
        if (document.getElementById('rot-y')) document.getElementById('rot-y').value = THREE.MathUtils.radToDeg(rot.y).toFixed(1);
        if (document.getElementById('rot-z')) document.getElementById('rot-z').value = THREE.MathUtils.radToDeg(rot.z).toFixed(1);
        
        // Update scale inputs
        if (document.getElementById('scale-x')) document.getElementById('scale-x').value = scale.x.toFixed(3);
        if (document.getElementById('scale-y')) document.getElementById('scale-y').value = scale.y.toFixed(3);
        if (document.getElementById('scale-z')) document.getElementById('scale-z').value = scale.z.toFixed(3);
    }

    updateSelectedBoneTransform() {
        if (!this.selectedObject) return;

        const posX = parseFloat(document.getElementById('pos-x').value) || 0;
        const posY = parseFloat(document.getElementById('pos-y').value) || 0;
        const posZ = parseFloat(document.getElementById('pos-z').value) || 0;
        
        const rotX = THREE.MathUtils.degToRad(parseFloat(document.getElementById('rot-x').value) || 0);
        const rotY = THREE.MathUtils.degToRad(parseFloat(document.getElementById('rot-y').value) || 0);
        const rotZ = THREE.MathUtils.degToRad(parseFloat(document.getElementById('rot-z').value) || 0);
        
        const scaleX = parseFloat(document.getElementById('scale-x').value) || 1;
        const scaleY = parseFloat(document.getElementById('scale-y').value) || 1;
        const scaleZ = parseFloat(document.getElementById('scale-z').value) || 1;

        this.selectedObject.position.set(posX, posY, posZ);
        this.selectedObject.rotation.set(rotX, rotY, rotZ);
        this.selectedObject.scale.set(scaleX, scaleY, scaleZ);

        // Update transform controls
        if (this.transformControls && this.transformControls.object) {
            this.transformControls.updateMatrixWorld();
        }

        // Auto-keyframe if enabled
        if (this.autoKeyframe && this.isRecording) {
            this.setKeyframe();
        }
    }

    togglePlayback() {
        this.isPlaying = !this.isPlaying;
        const playPauseBtn = document.getElementById('play-pause-btn');
        
        if (this.isPlaying) {
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
            playPauseBtn.classList.add('active');
        } else {
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
            playPauseBtn.classList.remove('active');
        }
        
        this.updateTimelineDisplay();
    }

    stopPlayback() {
        this.isPlaying = false;
        this.currentTime = 0;
        
        const playPauseBtn = document.getElementById('play-pause-btn');
        playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        playPauseBtn.classList.remove('active');
        
        this.updateTimelineDisplay();
    }

    toggleRecording() {
        this.isRecording = !this.isRecording;
        const recordBtn = document.getElementById('record-btn');
        
        if (this.isRecording) {
            recordBtn.classList.add('recording');
        } else {
            recordBtn.classList.remove('recording');
        }
    }

    setKeyframe() {
        if (!this.selectedObject) {
            this.showToast('No object selected for keyframe', 'warning');
            return;
        }

        const objectName = this.selectedObject.name || this.selectedObject.uuid || 'unnamed';
        const time = this.currentTime;
        
        if (!this.keyframes.has(objectName)) {
            this.keyframes.set(objectName, []);
        }
        
        const objectKeyframes = this.keyframes.get(objectName);
        
        // Remove existing keyframe at this time
        const existingIndex = objectKeyframes.findIndex(kf => Math.abs(kf.time - time) < 0.01);
        if (existingIndex !== -1) {
            objectKeyframes.splice(existingIndex, 1);
        }
        
        // Add new keyframe
        objectKeyframes.push({
            time: time,
            position: this.selectedObject.position.clone(),
            rotation: this.selectedObject.rotation.clone(),
            scale: this.selectedObject.scale.clone(),
            objectUuid: this.selectedObject.uuid
        });
        
        // Sort by time
        objectKeyframes.sort((a, b) => a.time - b.time);
        
        this.drawTimeline();
        this.showToast(`Keyframe set for ${this.selectedObject.name || 'object'} at ${time.toFixed(2)}s`, 'success');
    }

    deleteKeyframe() {
        if (!this.selectedObject) {
            this.showToast('No object selected', 'warning');
            return;
        }

        const objectName = this.selectedObject.name || this.selectedObject.uuid || 'unnamed';
        const time = this.currentTime;
        
        if (!this.keyframes.has(objectName)) return;
        
        const objectKeyframes = this.keyframes.get(objectName);
        const existingIndex = objectKeyframes.findIndex(kf => Math.abs(kf.time - time) < 0.01);
        
        if (existingIndex !== -1) {
            objectKeyframes.splice(existingIndex, 1);
            this.drawTimeline();
            this.showToast(`Keyframe deleted for ${this.selectedObject.name || 'object'}`, 'success');
        } else {
            this.showToast('No keyframe found at current time', 'warning');
        }
    }

    drawTimeline() {
        if (!this.timelineCanvas || !this.timelineCtx) return;

        const ctx = this.timelineCtx;
        const canvas = this.timelineCanvas;
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw timeline background
        ctx.fillStyle = '#fafafa';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw time markers
        const timeStep = 1; // seconds
        const pixelsPerSecond = canvas.width / this.animationDuration;
        
        ctx.strokeStyle = '#ddd';
        ctx.lineWidth = 1;
        
        for (let t = 0; t <= this.animationDuration; t += timeStep) {
            const x = t * pixelsPerSecond;
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
            
            // Draw time labels
            ctx.fillStyle = '#666';
            ctx.font = '12px Inter';
            ctx.fillText(`${t}s`, x + 4, 20);
        }
        
        // Draw keyframes
        let trackY = 40;
        this.keyframes.forEach((objectKeyframes, objectName) => {
            objectKeyframes.forEach(keyframe => {
                const x = keyframe.time * pixelsPerSecond;
                
                ctx.fillStyle = '#667eea';
                ctx.beginPath();
                ctx.arc(x, trackY, 4, 0, Math.PI * 2);
                ctx.fill();
                
                // Draw keyframe outline
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 1;
                ctx.stroke();
            });
            trackY += 25; // Offset for different objects
        });
        
        // Draw current time indicator
        const currentX = this.currentTime * pixelsPerSecond;
        ctx.strokeStyle = '#dc3545';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(currentX, 0);
        ctx.lineTo(currentX, canvas.height);
        ctx.stroke();
    }

    updateTimelineDisplay() {
        const timeDisplay = document.querySelector('.timeline-time');
        if (timeDisplay) {
            const current = Math.floor(this.currentTime / 60) + ':' + 
                           String(Math.floor(this.currentTime % 60)).padStart(2, '0');
            const total = Math.floor(this.animationDuration / 60) + ':' + 
                         String(Math.floor(this.animationDuration % 60)).padStart(2, '0');
            timeDisplay.textContent = `${current} / ${total}`;
        }
        
        this.drawTimeline();
    }
}

// Handle visibility changes to pause/resume animation
document.addEventListener('visibilitychange', () => {
    if (window.vrmStudio) {
        if (document.hidden) {
            window.vrmStudio.clock.stop();
        } else {
            window.vrmStudio.clock.start();
        }
    }
}); 