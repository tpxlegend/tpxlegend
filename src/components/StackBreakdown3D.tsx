import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import * as THREE from 'three';
import {
  Layers,
  Cpu,
  Terminal,
  Zap,
  Globe,
  Database,
  Cloud,
  ShieldCheck,
  CheckCircle,
  Sparkles,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Maximize2,
  Minimize2,
  Compass,
  RotateCcw,
  Activity,
  Code2,
  Play,
  Flame,
  Power,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { playClickSound, playPopSound, playBlipSound, playSwooshSound, playLaserSound, playSuccessSound } from '../utils/audio';
import { KineticHeading, ScrambleText } from './TextAnimations';

interface StackBreakdown3DProps {
  isDarkMode: boolean;
}

interface StackLayer {
  id: string;
  tierNumber: string;
  name: string;
  subtitle: string;
  category: string;
  iconName: string;
  color: string;
  glowColor: string;
  borderColor: string;
  accentBg: string;
  technologies: {
    name: string;
    level: string;
    percentage: number;
    description: string;
    projects: string[];
  }[];
  architecturePoints: string[];
  metrics: { label: string; value: string; detail: string }[];
  codeSnippet: string;
}

const STACK_LAYERS: StackLayer[] = [
  {
    id: 'layer-client',
    tierNumber: '01',
    name: 'Client & Presentation Tier',
    subtitle: 'High-Fidelity Component Systems & 60FPS Micro-Interactions',
    category: 'FRONTEND_ENGINE',
    iconName: 'Globe',
    color: '#818cf8',
    glowColor: 'rgba(129, 140, 248, 0.4)',
    borderColor: 'border-indigo-500/40',
    accentBg: 'bg-indigo-500/10',
    technologies: [
      {
        name: 'React 19 & Next.js 15',
        level: 'Expert',
        percentage: 96,
        description: 'Server components, concurrent rendering, optimized fiber hydration',
        projects: ['Elevate', 'Zentra', 'Orbit UI'],
      },
      {
        name: 'TypeScript 5.8',
        level: 'Advanced',
        percentage: 92,
        description: 'Strict type safety, generics, schema validations, zero runtime any',
        projects: ['Elevate', 'HyperDrop', 'Zentra'],
      },
      {
        name: 'Tailwind CSS v4',
        level: 'Expert',
        percentage: 98,
        description: 'Modern CSS variables, container queries, brutalist design systems',
        projects: ['Elevate', 'Orbit UI', 'HyperDrop'],
      },
      {
        name: 'Framer Motion & Three.js',
        level: 'Expert',
        percentage: 94,
        description: 'Spring physics, layout animations, WebGL 3D meshes, 60fps canvas',
        projects: ['Zentra', 'Orbit UI'],
      },
    ],
    architecturePoints: [
      'Strict mathematical scale hierarchies with optical padding and computed inner border-radii',
      'Dynamic lazy hydration and bundle splitting ensuring sub-600ms First Contentful Paint',
      'Accessibility-first component primitives with full keyboard navigation (WCAG AA compliant)',
    ],
    metrics: [
      { label: 'Lighthouse Score', value: '100/100', detail: 'Performance & Best Practices' },
      { label: 'Render Target', value: '60 FPS', detail: 'Smooth spring interpolation' },
      { label: 'Bundle Impact', value: '<45 kB', detail: 'Gzip core runtime footprint' },
    ],
    codeSnippet: `// Motion Choreography & 3D Spring Engine
const layerSpring = {
  type: "spring",
  stiffness: 280,
  damping: 24,
  restDelta: 0.001
};

export const UIComponent = ({ depth = 0 }) => (
  <motion.div
    style={{ transformStyle: 'preserve-3d' }}
    whileHover={{ translateZ: 30, rotateX: -6 }}
    transition={layerSpring}
  />
);`,
  },
  {
    id: 'layer-realtime',
    tierNumber: '02',
    name: 'State & Real-Time Mesh Tier',
    subtitle: 'Sub-Frame State Sync, Proximity Audio & P2P WebRTC Pipelines',
    category: 'REALTIME_MESH',
    iconName: 'Zap',
    color: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.4)',
    borderColor: 'border-cyan-500/40',
    accentBg: 'bg-cyan-500/10',
    technologies: [
      {
        name: 'Socket.io & WebSockets',
        level: 'Advanced',
        percentage: 94,
        description: 'Binary data frames, automated heartbeat reconnection, room multiplexing',
        projects: ['Elevate', 'Zentra'],
      },
      {
        name: 'WebRTC DataChannels',
        level: 'Proficient',
        percentage: 88,
        description: 'Encrypted peer-to-peer data mesh, NAT traversal (STUN/TURN), chunk streaming',
        projects: ['HyperDrop', 'Zentra'],
      },
      {
        name: 'Zustand & Redux Toolkit',
        level: 'Expert',
        percentage: 92,
        description: 'Predictable unidirectional state flows, transient subscriptions, time-travel devtools',
        projects: ['Elevate', 'Zentra'],
      },
      {
        name: 'LiveKit & Proximity Audio',
        level: 'Advanced',
        percentage: 86,
        description: 'Euclidean distance volume attenuation, dynamic audio spatialization',
        projects: ['Zentra'],
      },
    ],
    architecturePoints: [
      'Multiplayer cursor coordinate broadcasts throttled to 60hz with client-side linear interpolation',
      'Optimistic state updates with rollback guarantees on connection dropouts',
      'Zero-server file streaming pipeline utilizing encrypted chunked ArrayBuffers',
    ],
    metrics: [
      { label: 'Sync Latency', value: '<35 ms', detail: 'Round-trip WebSocket ping' },
      { label: 'LAN P2P Throughput', value: '85 MB/s', detail: 'Direct browser data channels' },
      { label: 'Concurrence', value: '50+ Peers', detail: 'Per isolated spatial room' },
    ],
    codeSnippet: `// Euclidean Proximity Audio Falloff Math
export function calculateVolumeDropoff(
  source: { x: number; y: number },
  listener: { x: number; y: number },
  maxRadius: number = 400
): number {
  const dx = source.x - listener.x;
  const dy = source.y - listener.y;
  const distance = Math.hypot(dx, dy);
  
  if (distance >= maxRadius) return 0;
  return Math.max(0, 1 - Math.pow(distance / maxRadius, 1.6));
}`,
  },
  {
    id: 'layer-backend',
    tierNumber: '03',
    name: 'Server-Side & Microservices Tier',
    subtitle: 'Deterministic REST APIs, Defense-in-Depth Security & Webhooks',
    category: 'BACKEND_SYSTEMS',
    iconName: 'Cpu',
    color: '#f43f5e',
    glowColor: 'rgba(244, 63, 94, 0.4)',
    borderColor: 'border-rose-500/40',
    accentBg: 'bg-rose-500/10',
    technologies: [
      {
        name: 'Node.js & Express.js',
        level: 'Advanced',
        percentage: 92,
        description: 'Async non-blocking I/O, middleware pipelines, error interceptors',
        projects: ['Elevate', 'Zentra', 'Portfolio Backend'],
      },
      {
        name: 'JWT & OAuth 2.0 Auth',
        level: 'Advanced',
        percentage: 90,
        description: 'Stateless bearer tokens, refresh rotation, role-based access control (RBAC)',
        projects: ['Elevate', 'AeduZ'],
      },
      {
        name: 'RESTful API Contracts',
        level: 'Expert',
        percentage: 95,
        description: 'Idempotent endpoints, HTTP 1.1/2 keep-alive, OpenAPI specs',
        projects: ['Elevate', 'Cisco COE'],
      },
      {
        name: 'Payment Webhooks',
        level: 'Advanced',
        percentage: 90,
        description: 'Razorpay & Stripe cryptographic signature verification, replay attack prevention',
        projects: ['Elevate'],
      },
    ],
    architecturePoints: [
      'Defensive request validation with sanitize guards preventing injection attacks',
      'Rate-limiting middleware throttling IP bursts to protect downstream services',
      'Automated health telemetry reporting uptime, heap memory, and request latency',
    ],
    metrics: [
      { label: 'Throughput', value: '12k req/s', detail: 'Standard microservice benchmark' },
      { label: 'API Response Time', value: '<15 ms', detail: 'Median endpoint execution' },
      { label: 'Security Grade', value: 'A+ Helmet', detail: 'CSP, CORS & HSTS enforcement' },
    ],
    codeSnippet: `// Cryptographic Webhook Signature Verification
import crypto from 'crypto';

export function verifyWebhookSignature(
  rawBody: string,
  signature: string,
  secret: string
): boolean {
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(rawBody)
    .digest('hex');
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );
}`,
  },
  {
    id: 'layer-database',
    tierNumber: '04',
    name: 'Data Storage & Persistence Tier',
    subtitle: 'Normalized Document Schemas, Indexing & Memory Caching',
    category: 'DATA_PERSISTENCE',
    iconName: 'Database',
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    borderColor: 'border-emerald-500/40',
    accentBg: 'bg-emerald-500/10',
    technologies: [
      {
        name: 'MongoDB & Mongoose',
        level: 'Advanced',
        percentage: 90,
        description: 'Compound indexes, aggregation pipelines, schema lifecycle hooks',
        projects: ['Elevate', 'Zentra'],
      },
      {
        name: 'PostgreSQL & SQL',
        level: 'Proficient',
        percentage: 82,
        description: 'Relational schemas, foreign key constraints, ACID transaction safety',
        projects: ['AeduZ', 'Cisco COE'],
      },
      {
        name: 'Redis Cache Layer',
        level: 'Advanced',
        percentage: 86,
        description: 'Key-value TTL caching, session serialization, pub/sub channels',
        projects: ['Elevate'],
      },
      {
        name: 'Vector & File Storage',
        level: 'Proficient',
        percentage: 84,
        description: 'S3-compatible bucket pipelines, pre-signed upload URLs',
        projects: ['Elevate'],
      },
    ],
    architecturePoints: [
      'Compound index optimization eliminating collection scans on hot query paths',
      'Atomic transaction workflows ensuring billing and booking records commit together',
      'In-memory caching for real-time leaderboards and active session tokens',
    ],
    metrics: [
      { label: 'Cache Hit Latency', value: '<2 ms', detail: 'In-memory Redis lookup' },
      { label: 'Query SLA', value: '<8 ms', detail: '95th percentile indexed query' },
      { label: 'Data Integrity', value: '100%', detail: 'Atomic rollbacks on failure' },
    ],
    codeSnippet: `// MongoDB Compound Indexing & Atomic Transaction
const BookingSchema = new Schema({
  coachId: { type: ObjectId, ref: 'Coach', required: true, index: true },
  athleteId: { type: ObjectId, ref: 'Athlete', required: true },
  sessionTime: { type: Date, required: true },
  status: { type: String, enum: ['pending', 'confirmed'], default: 'pending' },
});

BookingSchema.index({ coachId: 1, sessionTime: 1 }, { unique: true });`,
  },
  {
    id: 'layer-devops',
    tierNumber: '05',
    name: 'Cloud Infrastructure & DevOps Tier',
    subtitle: 'Containerization, Edge CDN Routing & Automated CI/CD',
    category: 'CLOUD_DEPLOYMENT',
    iconName: 'Cloud',
    color: '#eab308',
    glowColor: 'rgba(234, 179, 8, 0.4)',
    borderColor: 'border-amber-500/40',
    accentBg: 'bg-amber-500/10',
    technologies: [
      {
        name: 'Docker Containers',
        level: 'Proficient',
        percentage: 82,
        description: 'Multi-stage lean Dockerfiles, alpine base images, container networking',
        projects: ['Elevate', 'Zentra'],
      },
      {
        name: 'Vercel Edge & Cloudflare',
        level: 'Expert',
        percentage: 96,
        description: 'Global edge network, Brotli compression, instant SSL, zero cold starts',
        projects: ['Elevate', 'HyperDrop', 'Zentra'],
      },
      {
        name: 'GitHub Actions CI/CD',
        level: 'Advanced',
        percentage: 90,
        description: 'Automated typechecks, lint pipelines, unit test runners, preview builds',
        projects: ['Elevate', 'Orbit UI'],
      },
      {
        name: 'Linux / Bash Tooling',
        level: 'Advanced',
        percentage: 88,
        description: 'Shell scripting, process management (PM2), Nginx reverse proxy configs',
        projects: ['Cisco COE', 'Freelance'],
      },
    ],
    architecturePoints: [
      'Multi-stage Docker builds reducing final production container image from 1.2GB to 78MB',
      'Automated preview environments generated on every pull request for rapid QA review',
      'Global CDN edge caching serving static visual assets with sub-20ms TTFB worldwide',
    ],
    metrics: [
      { label: 'Uptime Record', value: '99.98%', detail: 'Production service reliability' },
      { label: 'Edge TTFB', value: '<20 ms', detail: 'Worldwide average response' },
      { label: 'CI Pipeline', value: '<90 sec', detail: 'Typecheck, build & deploy time' },
    ],
    codeSnippet: `// GitHub Actions Automated CI/CD Workflow
name: Continuous Integration & Deploy
on: [push, pull_request]
jobs:
  validate_and_build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci
      - run: npm run lint
      - run: npm run build`,
  },
];

export default function StackBreakdown3D({ isDarkMode }: StackBreakdown3DProps) {
  const [activeLayerIndex, setActiveLayerIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'3d-isometric' | 'interactive-webgl' | 'blueprint'>('3d-isometric');
  const [isOrbitStarted, setIsOrbitStarted] = useState<boolean>(false);
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true);
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [modelGeometry, setModelGeometry] = useState<'torus-knot' | 'noise-sphere' | 'polyhedron' | 'cyber-core'>('torus-knot');
  const [lightSpectrum, setLightSpectrum] = useState<'cyber' | 'solar' | 'emerald' | 'violet'>('cyber');
  const [isWireframe, setIsWireframe] = useState<boolean>(false);
  const [noiseSpeed, setNoiseSpeed] = useState<'calm' | 'normal' | 'turbulent'>('normal');

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const threeSceneRef = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    mainMesh: THREE.Mesh;
    wireframeMesh: THREE.LineSegments;
    orbitLights: { light: THREE.PointLight; helper: THREE.Mesh; halo: THREE.Mesh; color: number }[];
    particleSystem: THREE.Points;
    gyroGroup: THREE.Group;
  } | null>(null);

  // Silky Smooth Damped Drag & Orbit Controls
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0.25, y: 0.5 });
  const currentRotationRef = useRef({ x: 0.25, y: 0.5 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const targetCameraDistanceRef = useRef(24);
  const currentCameraDistanceRef = useRef(24);
  const pulseScaleRef = useRef(1);
  const isOrbitStartedRef = useRef(false);

  // Sync ref with state
  useEffect(() => {
    isOrbitStartedRef.current = isOrbitStarted;
  }, [isOrbitStarted]);

  // Scroll tracking for 3D perspective shift
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Dynamic 3D transforms based on scroll
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [35, 15, 0]);
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-20, 0, 15]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 0.95]);
  const yOffset = useTransform(scrollYProgress, [0, 1], [40, -40]);

  // Sync scroll with active layer threshold
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      if (v >= 0.15 && v <= 0.85) {
        const normalized = (v - 0.15) / 0.7;
        const targetIdx = Math.min(
          STACK_LAYERS.length - 1,
          Math.max(0, Math.floor(normalized * STACK_LAYERS.length))
        );
        if (targetIdx !== activeLayerIndex) {
          setActiveLayerIndex(targetIdx);
        }
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress, activeLayerIndex]);

  // Spectrum Color Palettes
  const spectrumPalettes = useMemo(() => {
    switch (lightSpectrum) {
      case 'solar':
        return [0xf59e0b, 0xef4444, 0xfbbf24, 0xd97706];
      case 'emerald':
        return [0x10b981, 0x06b6d4, 0x34d399, 0x059669];
      case 'violet':
        return [0x8b5cf6, 0xec4899, 0xa855f7, 0x6366f1];
      case 'cyber':
      default:
        return [0x00f0ff, 0xff007f, 0x8b5cf6, 0x38bdf8];
    }
  }, [lightSpectrum]);

  // Three.js 3D WebGL Noise Light Model Canvas Setup
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const width = canvas.clientWidth || 500;
    const height = canvas.clientHeight || 480;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 4, 24);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Base subtle ambient illumination
    const ambientLight = new THREE.AmbientLight(0x0f172a, 1.2);
    scene.add(ambientLight);

    // Create Main 3D Geometry
    let geometry: THREE.BufferGeometry;
    switch (modelGeometry) {
      case 'noise-sphere':
        geometry = new THREE.IcosahedronGeometry(5.2, 4);
        break;
      case 'polyhedron':
        geometry = new THREE.OctahedronGeometry(5.6, 2);
        break;
      case 'cyber-core':
        geometry = new THREE.TorusGeometry(4.8, 1.6, 24, 60);
        break;
      case 'torus-knot':
      default:
        geometry = new THREE.TorusKnotGeometry(4.2, 1.3, 140, 24, 2, 3);
        break;
    }

    // High-craft Iridescent Physical Material with noise reflections
    const mainMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x111827,
      emissive: 0x050811,
      roughness: 0.18,
      metalness: 0.92,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      wireframe: isWireframe,
      reflectivity: 0.9,
    });

    const mainMesh = new THREE.Mesh(geometry, mainMaterial);
    scene.add(mainMesh);

    // Wireframe overlay ring
    const edgesGeo = new THREE.WireframeGeometry(geometry);
    const wireMat = new THREE.LineBasicMaterial({
      color: spectrumPalettes[0],
      transparent: true,
      opacity: isWireframe ? 0.9 : 0.25,
      linewidth: 1,
    });
    const wireframeMesh = new THREE.LineSegments(edgesGeo, wireMat);
    mainMesh.add(wireframeMesh);

    // Gyroscopic Orbital Gimbal Rings
    const gyroGroup = new THREE.Group();
    scene.add(gyroGroup);

    const ring1Geo = new THREE.TorusGeometry(8.5, 0.04, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: spectrumPalettes[0], transparent: true, opacity: 0.4 });
    const ring1 = new THREE.Mesh(ring1Geo, ringMat1);
    gyroGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(9.5, 0.04, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({ color: spectrumPalettes[1], transparent: true, opacity: 0.35 });
    const ring2 = new THREE.Mesh(ring2Geo, ringMat2);
    ring2.rotation.x = Math.PI / 2;
    gyroGroup.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(10.5, 0.04, 16, 100);
    const ringMat3 = new THREE.MeshBasicMaterial({ color: spectrumPalettes[2], transparent: true, opacity: 0.3 });
    const ring3 = new THREE.Mesh(ring3Geo, ringMat3);
    ring3.rotation.y = Math.PI / 3;
    gyroGroup.add(ring3);

    // 4 Dynamic Orbiting Noise Lights with Luminous Photon Nodes
    const orbitLights: { light: THREE.PointLight; helper: THREE.Mesh; halo: THREE.Mesh; color: number }[] = [];
    const sphereGeo = new THREE.SphereGeometry(0.35, 16, 16);
    const haloGeo = new THREE.RingGeometry(0.45, 0.65, 24);

    spectrumPalettes.forEach((hexColor, i) => {
      const pLight = new THREE.PointLight(hexColor, 8.5, 35, 1.8);
      scene.add(pLight);

      // Emissive glowing center sphere
      const sphereMat = new THREE.MeshBasicMaterial({ color: hexColor });
      const helper = new THREE.Mesh(sphereGeo, sphereMat);
      scene.add(helper);

      // Halo ring around the light
      const haloMat = new THREE.MeshBasicMaterial({
        color: hexColor,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.7,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      scene.add(halo);

      orbitLights.push({ light: pLight, helper, halo, color: hexColor });
    });

    // 3D Stardust Particle Field
    const particlesCount = 280;
    const particlePositions = new Float32Array(particlesCount * 3);
    const particleColors = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 8 + Math.random() * 12;

      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = r * Math.cos(phi);

      const col = new THREE.Color(spectrumPalettes[i % spectrumPalettes.length]);
      particleColors[i * 3] = col.r;
      particleColors[i * 3 + 1] = col.g;
      particleColors[i * 3 + 2] = col.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.18,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
    });

    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    threeSceneRef.current = {
      renderer,
      scene,
      camera,
      mainMesh,
      wireframeMesh,
      orbitLights,
      particleSystem,
      gyroGroup,
    };

    // Animation Loop with Silky Smooth Interpolation & Damping
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const speedMultiplier = noiseSpeed === 'calm' ? 0.6 : noiseSpeed === 'turbulent' ? 1.8 : 1.0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime() * speedMultiplier;

      // Handle Inertial Drag Physics & Smooth Lerp
      if (!isDraggingRef.current) {
        if (isOrbitStartedRef.current && isAutoRotating) {
          // Continuous smooth auto-rotation drift
          targetRotationRef.current.y += 0.004 * speedMultiplier;
          targetRotationRef.current.x = THREE.MathUtils.lerp(
            targetRotationRef.current.x,
            Math.sin(elapsed * 0.4) * 0.25 + 0.2,
            0.02
          );
        }

        // Apply inertial velocity decay
        targetRotationRef.current.x += velocityRef.current.x;
        targetRotationRef.current.y += velocityRef.current.y;
        velocityRef.current.x *= 0.93;
        velocityRef.current.y *= 0.93;
      }

      // Butter-Smooth Damped Rotation Interpolation (Lerp 0.09)
      currentRotationRef.current.x += (targetRotationRef.current.x - currentRotationRef.current.x) * 0.09;
      currentRotationRef.current.y += (targetRotationRef.current.y - currentRotationRef.current.y) * 0.09;

      mainMesh.rotation.x = currentRotationRef.current.x;
      mainMesh.rotation.y = currentRotationRef.current.y;

      // Smooth Camera Zoom Lerp
      currentCameraDistanceRef.current += (targetCameraDistanceRef.current - currentCameraDistanceRef.current) * 0.08;
      camera.position.z = currentCameraDistanceRef.current;

      // Smooth Pulse Scale Damp
      if (pulseScaleRef.current > 1.0) {
        pulseScaleRef.current = THREE.MathUtils.lerp(pulseScaleRef.current, 1.0, 0.06);
      }
      mainMesh.scale.setScalar(pulseScaleRef.current);

      // Gyroscopic gimbal rings smooth counter-rotations
      ring1.rotation.z = elapsed * 0.22;
      ring2.rotation.y = elapsed * 0.18;
      ring3.rotation.x = elapsed * 0.14;
      particleSystem.rotation.y = -elapsed * 0.05;

      // Smooth Lissajous & Noise Trajectories for Orbit Lights
      const lightActivityMultiplier = isOrbitStartedRef.current ? 1.0 : 0.25;

      // Light 0 (Cyan/Indigo): 3D Lissajous curve with smooth harmonic noise
      const l0x = (Math.sin(elapsed * 1.1) * 8.2 + Math.sin(elapsed * 2.2) * 1.2) * lightActivityMultiplier;
      const l0y = (Math.cos(elapsed * 1.4) * 6.2 + Math.cos(elapsed * 1.9) * 0.9) * lightActivityMultiplier;
      const l0z = Math.cos(elapsed * 0.85) * 8.2 * lightActivityMultiplier;
      if (orbitLights[0]) {
        orbitLights[0].light.position.set(l0x, l0y, l0z);
        orbitLights[0].helper.position.set(l0x, l0y, l0z);
        orbitLights[0].halo.position.set(l0x, l0y, l0z);
        orbitLights[0].halo.lookAt(camera.position);
        orbitLights[0].light.intensity = (7.5 + Math.sin(elapsed * 4.0) * 2.5) * lightActivityMultiplier;
      }

      // Light 1 (Rose Flare): Polar orbit with smooth eccentric dip
      const l1x = Math.cos(elapsed * 1.25 + Math.PI) * 9.0 * lightActivityMultiplier;
      const l1y = Math.sin(elapsed * 1.5) * 7.5 * lightActivityMultiplier;
      const l1z = Math.sin(elapsed * 0.95 + Math.PI) * 7.0 * lightActivityMultiplier;
      if (orbitLights[1]) {
        orbitLights[1].light.position.set(l1x, l1y, l1z);
        orbitLights[1].helper.position.set(l1x, l1y, l1z);
        orbitLights[1].halo.position.set(l1x, l1y, l1z);
        orbitLights[1].halo.lookAt(camera.position);
        orbitLights[1].light.intensity = (8.0 + Math.cos(elapsed * 3.5) * 2.0) * lightActivityMultiplier;
      }

      // Light 2 (Violet / Emerald): Smooth Toroidal figure-eight weave
      const l2x = Math.sin(elapsed * 1.8) * 6.8 * lightActivityMultiplier;
      const l2y = Math.cos(elapsed * 0.75) * 7.0 * lightActivityMultiplier;
      const l2z = Math.sin(elapsed * 1.3) * 8.5 * lightActivityMultiplier;
      if (orbitLights[2]) {
        orbitLights[2].light.position.set(l2x, l2y, l2z);
        orbitLights[2].helper.position.set(l2x, l2y, l2z);
        orbitLights[2].halo.position.set(l2x, l2y, l2z);
        orbitLights[2].halo.lookAt(camera.position);
        orbitLights[2].light.intensity = (7.0 + Math.sin(elapsed * 2.8) * 1.8) * lightActivityMultiplier;
      }

      // Light 3 (Solar / Gold): Wide sweeping celestial orbital trajectory
      const l3x = Math.cos(elapsed * 0.8) * 9.5 * lightActivityMultiplier;
      const l3y = Math.sin(elapsed * 1.1) * 4.8 * lightActivityMultiplier;
      const l3z = Math.cos(elapsed * 1.45) * 7.5 * lightActivityMultiplier;
      if (orbitLights[3]) {
        orbitLights[3].light.position.set(l3x, l3y, l3z);
        orbitLights[3].helper.position.set(l3x, l3y, l3z);
        orbitLights[3].halo.position.set(l3x, l3y, l3z);
        orbitLights[3].halo.lookAt(camera.position);
        orbitLights[3].light.intensity = (6.5 + Math.cos(elapsed * 2.1) * 1.5) * lightActivityMultiplier;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!canvasRef.current) return;
      const w = canvasRef.current.clientWidth;
      const h = canvasRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [modelGeometry, lightSpectrum, isWireframe, noiseSpeed, spectrumPalettes, isAutoRotating]);

  // Smooth Interactive Orbit Drag & Wheel Handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = true;
    previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    velocityRef.current = { x: 0, y: 0 };
    playBlipSound();

    // If not yet started, clicking starts the orbit immediately
    if (!isOrbitStarted) {
      setIsOrbitStarted(true);
      pulseScaleRef.current = 1.25;
      playLaserSound();
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - previousMousePositionRef.current.x;
    const deltaY = e.clientY - previousMousePositionRef.current.y;

    targetRotationRef.current.y += deltaX * 0.007;
    targetRotationRef.current.x += deltaY * 0.007;

    velocityRef.current = {
      x: deltaY * 0.0012,
      y: deltaX * 0.0012,
    };

    previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!e.touches[0]) return;
    isDraggingRef.current = true;
    previousMousePositionRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    velocityRef.current = { x: 0, y: 0 };

    if (!isOrbitStarted) {
      setIsOrbitStarted(true);
      pulseScaleRef.current = 1.25;
      playLaserSound();
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current || !e.touches[0]) return;
    const deltaX = e.touches[0].clientX - previousMousePositionRef.current.x;
    const deltaY = e.touches[0].clientY - previousMousePositionRef.current.y;

    targetRotationRef.current.y += deltaX * 0.009;
    targetRotationRef.current.x += deltaY * 0.009;

    velocityRef.current = {
      x: deltaY * 0.0015,
      y: deltaX * 0.0015,
    };

    previousMousePositionRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    targetCameraDistanceRef.current = THREE.MathUtils.clamp(
      targetCameraDistanceRef.current + e.deltaY * 0.02,
      14,
      36
    );
  };

  const handleCanvasClick = () => {
    if (!isOrbitStarted) {
      setIsOrbitStarted(true);
      pulseScaleRef.current = 1.3;
      playLaserSound();
    } else {
      pulseScaleRef.current = 1.18;
      playPopSound();
    }
  };

  const activeLayer = STACK_LAYERS[activeLayerIndex];

  return (
    <section
      id="skills"
      ref={containerRef}
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative font-mono select-none"
    >
      {/* Background Blueprint Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none -z-10" />

      {/* Section Header */}
      <KineticHeading
        badgeCode="08"
        badgeLabel="3D STACK ARCHITECTURE & LIVE SCROLL MATRIX"
        title="Full-Stack Dimensional Matrix"
        subtitle="Scroll down to peel apart each architectural tier in 3D perspective — from 60fps client presentation to distributed edge microservices."
        badgeColor="indigo"
        isDarkMode={isDarkMode}
      />

      <div className="flex flex-col items-center text-center -mt-6 mb-14">
        {/* View Mode Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl border bg-zinc-950/80 border-zinc-800 text-xs shadow-lg">
          <button
            id="view-mode-3d-btn"
            onClick={() => {
              playClickSound();
              setViewMode('3d-isometric');
            }}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              viewMode === '3d-isometric'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>3D_ISOMETRIC_EXPLODED</span>
          </button>

          <button
            id="view-mode-webgl-btn"
            onClick={() => {
              playClickSound();
              setViewMode('interactive-webgl');
              if (!isOrbitStarted) {
                setIsOrbitStarted(true);
                playLaserSound();
              }
            }}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'interactive-webgl'
                ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30 ring-1 ring-cyan-400/40'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Compass className={`w-3.5 h-3.5 ${isOrbitStarted && viewMode === 'interactive-webgl' ? 'animate-spin-slow text-cyan-200' : ''}`} />
            <span>WEBGL_3D_ORBIT</span>
            {isOrbitStarted && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            )}
          </button>

          <button
            id="view-mode-blueprint-btn"
            onClick={() => {
              playClickSound();
              setViewMode('blueprint');
            }}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'blueprint'
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>CODE_BLUEPRINT_HUD</span>
          </button>
        </div>
      </div>

      {/* Layer Navigation Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-8">
        {STACK_LAYERS.map((layer, idx) => {
          const isActive = activeLayerIndex === idx;
          return (
            <button
              key={layer.id}
              id={`stack-tier-btn-${idx}`}
              onClick={() => {
                playPopSound();
                setActiveLayerIndex(idx);
              }}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                isActive
                  ? `${layer.accentBg} ${layer.borderColor} shadow-lg shadow-indigo-500/10`
                  : isDarkMode
                    ? 'bg-zinc-950/60 hover:bg-zinc-900 border-zinc-800 text-zinc-400'
                    : 'bg-white hover:bg-zinc-50 border-zinc-300 text-zinc-600'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-stack-tab"
                  className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 via-cyan-400 to-rose-500"
                />
              )}
              <div className="flex items-center justify-between text-[10px] mb-1">
                <span className="font-bold text-zinc-500">TIER // {layer.tierNumber}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />}
              </div>
              <div className={`text-xs font-bold truncate ${isActive ? 'text-white' : ''}`}>
                {layer.name.split('&')[0]}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main 3D Live Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: 3D Stage (Isometric or WebGL Orbit) - Span 6 */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div
            className={`w-full h-[480px] sm:h-[540px] rounded-2xl border p-4 relative overflow-hidden flex flex-col items-center justify-center ${
              isDarkMode
                ? 'bg-[#060609] border-zinc-800 shadow-2xl'
                : 'bg-white border-zinc-300 shadow-xl'
            }`}
            style={{ perspective: 1200 }}
          >
            {/* Top HUD Badges */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] text-zinc-400 z-20 pointer-events-none">
              <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10">
                <Activity className="w-3 h-3 text-emerald-400" />
                <span>3D_PERSPECTIVE_MATRIX: 60FPS</span>
              </div>
              <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10">
                <span>SCROLL_LINKED: ACTIVE</span>
              </div>
            </div>

            {/* Mode 1: 3D Isometric Exploded View */}
            {viewMode === '3d-isometric' && (
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  scale,
                  y: yOffset,
                  transformStyle: 'preserve-3d',
                }}
                className="w-full max-w-sm flex flex-col gap-3 py-6 relative my-auto cursor-grab active:cursor-grabbing"
              >
                {STACK_LAYERS.map((layer, idx) => {
                  const isActive = activeLayerIndex === idx;
                  const zDepth = (4 - idx) * 35; // 3D depth separation

                  return (
                    <motion.div
                      key={layer.id}
                      id={`isometric-layer-${idx}`}
                      onClick={() => {
                        playClickSound();
                        setActiveLayerIndex(idx);
                      }}
                      whileHover={{ scale: 1.03, translateZ: zDepth + 20 }}
                      style={{
                        transform: `translateZ(${zDepth}px)`,
                      }}
                      className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer backdrop-blur-md relative ${
                        isActive
                          ? `${layer.accentBg} ${layer.borderColor} shadow-2xl ring-1 ring-white/20`
                          : 'bg-zinc-950/75 border-zinc-800/80 opacity-60 hover:opacity-90'
                      }`}
                    >
                      {/* Layer Crosshair / Coordinates */}
                      <div className="flex items-center justify-between text-[10px] mb-2 pb-1.5 border-b border-white/10">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: layer.color }}
                          />
                          <span className="font-bold text-zinc-300">
                            TIER_{layer.tierNumber} // {layer.category}
                          </span>
                        </div>
                        <span className="text-zinc-500 font-bold">Z+{zDepth}px</span>
                      </div>

                      <h4 className="text-sm font-bold text-white mb-2">{layer.name}</h4>

                      {/* Tech badges preview */}
                      <div className="flex flex-wrap gap-1">
                        {layer.technologies.slice(0, 3).map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded bg-zinc-900/90 border border-zinc-800 text-[10px] text-zinc-300"
                          >
                            {tech.name.split(' ')[0]}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}

            {/* Mode 2: Interactive 3D WebGL Orbit Canvas with Noise Light Model */}
            {viewMode === 'interactive-webgl' && (
              <div className="relative w-full h-full flex flex-col items-center justify-center select-none overflow-hidden rounded-xl">
                {/* Top Interactive Controls Bar */}
                <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-zinc-300 z-20 pointer-events-auto">
                  {/* Geometry Shape Selector */}
                  <div className="flex items-center gap-1 p-1 rounded-lg bg-black/80 backdrop-blur-md border border-white/10">
                    <span className="text-[9px] text-zinc-500 font-bold px-1.5">[SHAPE]:</span>
                    {(['torus-knot', 'noise-sphere', 'polyhedron', 'cyber-core'] as const).map((geo) => (
                      <button
                        key={geo}
                        onClick={() => {
                          playPopSound();
                          setModelGeometry(geo);
                          if (!isOrbitStarted) {
                            setIsOrbitStarted(true);
                            playLaserSound();
                          }
                        }}
                        className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase transition-all cursor-pointer ${
                          modelGeometry === geo
                            ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/30'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {geo.replace('-', ' ')}
                      </button>
                    ))}
                  </div>

                  {/* Wireframe & Turbulence Controls */}
                  <div className="flex items-center gap-1.5 p-1 rounded-lg bg-black/80 backdrop-blur-md border border-white/10">
                    <button
                      onClick={() => {
                        playClickSound();
                        setIsWireframe(!isWireframe);
                      }}
                      className={`px-2 py-0.5 rounded text-[9px] font-bold transition-all cursor-pointer ${
                        isWireframe ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {isWireframe ? 'WIREFRAME: ON' : 'WIREFRAME: OFF'}
                    </button>

                    <button
                      onClick={() => {
                        playClickSound();
                        setNoiseSpeed((prev) => (prev === 'calm' ? 'normal' : prev === 'normal' ? 'turbulent' : 'calm'));
                      }}
                      className="px-2 py-0.5 rounded text-[9px] font-bold bg-zinc-800 text-zinc-300 hover:bg-zinc-700 cursor-pointer"
                    >
                      SPEED: {noiseSpeed.toUpperCase()}
                    </button>
                  </div>
                </div>

                {/* Main 3D Canvas */}
                <canvas
                  ref={canvasRef}
                  onClick={handleCanvasClick}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                  onWheel={handleWheel}
                  className="w-full h-full cursor-grab active:cursor-grabbing"
                />

                {/* Click to Start / Engage Engine Holographic Overlay */}
                <AnimatePresence>
                  {!isOrbitStarted && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                      onClick={() => {
                        setIsOrbitStarted(true);
                        pulseScaleRef.current = 1.35;
                        playLaserSound();
                        playSuccessSound();
                      }}
                      className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/60 backdrop-blur-[3px] cursor-pointer group"
                    >
                      {/* Animated Concentric Radar Rings */}
                      <div className="relative flex items-center justify-center mb-5">
                        <div className="w-28 h-28 rounded-full border border-cyan-500/30 animate-ping absolute pointer-events-none" />
                        <div className="w-20 h-20 rounded-full border border-indigo-500/50 animate-spin-slow absolute pointer-events-none" />
                        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-500 via-indigo-500 to-rose-500 flex items-center justify-center shadow-xl shadow-cyan-500/30 group-hover:scale-110 transition-transform duration-300">
                          <Play className="w-7 h-7 text-white fill-white ml-1" />
                        </div>
                      </div>

                      <div className="px-4 py-2 rounded-xl bg-zinc-950/90 border border-cyan-500/40 text-center shadow-2xl">
                        <div className="text-xs font-mono font-black text-cyan-400 tracking-wider flex items-center gap-1.5 justify-center">
                          <Zap className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                          <span>CLICK TO START 3D ORBIT ENGINE</span>
                        </div>
                        <p className="text-[10px] text-zinc-400 font-mono mt-1">
                          Engages 60FPS noise lighting & smooth inertial gyroscopic physics
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom Spectrum & Telemetry HUD */}
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-zinc-300 z-20 bg-black/85 backdrop-blur-md p-2 rounded-xl border border-white/10 pointer-events-auto">
                  {/* Light Spectrum Selection */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] text-zinc-500 font-bold">[NOISE LIGHTS]:</span>
                    {(['cyber', 'solar', 'emerald', 'violet'] as const).map((spec) => (
                      <button
                        key={spec}
                        onClick={() => {
                          playClickSound();
                          setLightSpectrum(spec);
                          if (!isOrbitStarted) {
                            setIsOrbitStarted(true);
                            playLaserSound();
                          }
                        }}
                        className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase transition-all cursor-pointer ${
                          lightSpectrum === spec
                            ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30'
                            : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
                        }`}
                      >
                        {spec}
                      </button>
                    ))}
                  </div>

                  {/* Telemetry, Zoom & Rotate Controls */}
                  <div className="flex items-center gap-1.5 text-[9px]">
                    <button
                      onClick={() => {
                        playClickSound();
                        targetCameraDistanceRef.current = THREE.MathUtils.clamp(targetCameraDistanceRef.current - 3, 14, 36);
                      }}
                      className="p-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 cursor-pointer"
                      title="Zoom In (or scroll wheel)"
                    >
                      <ZoomIn className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => {
                        playClickSound();
                        targetCameraDistanceRef.current = THREE.MathUtils.clamp(targetCameraDistanceRef.current + 3, 14, 36);
                      }}
                      className="p-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 cursor-pointer"
                      title="Zoom Out (or scroll wheel)"
                    >
                      <ZoomOut className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => {
                        playClickSound();
                        targetRotationRef.current = { x: 0.25, y: 0.5 };
                        targetCameraDistanceRef.current = 24;
                        velocityRef.current = { x: 0, y: 0 };
                      }}
                      className="p-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 cursor-pointer"
                      title="Reset 3D Perspective"
                    >
                      <RotateCcw className="w-3 h-3" />
                    </button>

                    <button
                      onClick={() => {
                        playClickSound();
                        if (!isOrbitStarted) {
                          setIsOrbitStarted(true);
                          playLaserSound();
                        } else {
                          setIsAutoRotating(!isAutoRotating);
                        }
                      }}
                      className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer transition-colors ${
                        !isOrbitStarted
                          ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/30'
                          : isAutoRotating
                            ? 'bg-zinc-800 hover:bg-zinc-700 text-white'
                            : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                      }`}
                    >
                      {!isOrbitStarted ? 'START ORBIT' : isAutoRotating ? 'PAUSE ROTATION' : 'RESUME ROTATION'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Mode 3: Code Blueprint HUD */}
            {viewMode === 'blueprint' && (
              <div className="w-full h-full p-4 overflow-y-auto font-mono text-xs text-zinc-300 bg-black/90 rounded-xl border border-zinc-800">
                <div className="flex items-center justify-between text-[10px] text-zinc-500 pb-2 mb-3 border-b border-zinc-800">
                  <span>// ARCHITECTURE_BLUEPRINT_SPEC.TS</span>
                  <span className="text-emerald-400">STATUS: COMPILED</span>
                </div>
                <pre className="text-[11px] leading-relaxed text-indigo-300 overflow-x-auto">
                  {activeLayer.codeSnippet}
                </pre>
              </div>
            )}

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] text-zinc-500 z-20 pointer-events-none">
              <span>ACTIVE_NODE: {activeLayer.id.toUpperCase()}</span>
              <span>SCROLL_TO_CYCLE_TIERS</span>
            </div>
          </div>
        </div>

        {/* Right Column: Layer Detailed Breakdown HUD - Span 6 */}
        <div className="lg:col-span-6 space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLayer.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className={`p-6 sm:p-7 rounded-2xl border ${
                isDarkMode
                  ? 'bg-zinc-950/85 border-zinc-800 text-zinc-100 shadow-2xl'
                  : 'bg-white border-zinc-300 text-zinc-900 shadow-lg'
              }`}
            >
              {/* Header Title & Category */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800 text-xs">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: activeLayer.color }}
                  />
                  <span className="font-bold" style={{ color: activeLayer.color }}>
                    // TIER_{activeLayer.tierNumber} : {activeLayer.category}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400">
                  {activeLayer.technologies.length} CORE TECHNOLOGIES
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black font-heading tracking-tight mb-1 text-white">
                {activeLayer.name}
              </h3>
              <p className="text-xs text-zinc-400 mb-6 font-sans leading-relaxed">
                {activeLayer.subtitle}
              </p>

              {/* Metrics Grid */}
              <div className="grid grid-cols-3 gap-2.5 mb-6">
                {activeLayer.metrics.map((metric, mIdx) => (
                  <div
                    key={mIdx}
                    className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80 text-center"
                  >
                    <div className="text-[10px] text-zinc-500 font-bold mb-0.5 truncate">
                      {metric.label}
                    </div>
                    <div
                      className="text-sm sm:text-base font-black"
                      style={{ color: activeLayer.color }}
                    >
                      {metric.value}
                    </div>
                    <div className="text-[9px] text-zinc-400 truncate mt-0.5">
                      {metric.detail}
                    </div>
                  </div>
                ))}
              </div>

              {/* Technologies List with Benchmarks */}
              <div className="space-y-3 mb-6">
                <div className="text-[11px] font-bold text-zinc-400 flex items-center justify-between">
                  <span>// SPECIALIZED_FRAMEWORKS</span>
                  <span>PROFICIENCY_LEVEL</span>
                </div>

                {activeLayer.technologies.map((tech, tIdx) => (
                  <div
                    key={tIdx}
                    onClick={() => {
                      playClickSound();
                      setSelectedTech(selectedTech === tech.name ? null : tech.name);
                    }}
                    className={`p-3 rounded-xl border transition-all cursor-pointer ${
                      selectedTech === tech.name
                        ? `${activeLayer.accentBg} ${activeLayer.borderColor}`
                        : 'bg-zinc-900/50 hover:bg-zinc-900 border-zinc-800'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-zinc-200">{tech.name}</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400">
                          {tech.level}
                        </span>
                      </div>
                      <span className="text-xs font-bold" style={{ color: activeLayer.color }}>
                        {tech.percentage}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-zinc-800/80 h-1.5 rounded-full overflow-hidden mb-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${tech.percentage}%` }}
                        transition={{ duration: 0.8, delay: tIdx * 0.05 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: activeLayer.color }}
                      />
                    </div>

                    <p className="text-[11px] text-zinc-400 font-sans">{tech.description}</p>

                    {/* Used in projects tags */}
                    <div className="flex items-center gap-1.5 mt-2 pt-1.5 border-t border-zinc-800/60 text-[10px]">
                      <span className="text-zinc-500 font-bold">SHIPPED IN:</span>
                      {tech.projects.map((proj, pIdx) => (
                        <span
                          key={pIdx}
                          className="px-1.5 py-0.2 rounded bg-zinc-800/80 text-indigo-300 font-bold"
                        >
                          {proj}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Architectural Highlights */}
              <div className="p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-1.5 text-xs font-sans text-zinc-300">
                <div className="font-mono text-[10px] font-bold text-zinc-400 mb-2">
                  // PRODUCTION_ARCHITECTURAL_DECISIONS
                </div>
                {activeLayer.architecturePoints.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2 text-[11px]">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
