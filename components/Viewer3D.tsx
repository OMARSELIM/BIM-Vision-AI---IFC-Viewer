
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { IFCElement } from '../types';

interface Viewer3DProps {
  file: File;
  onSelect: (element: IFCElement) => void;
}

const Viewer3D: React.FC<Viewer3DProps> = ({ file, onSelect }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;

    // Simulation of file loading
    const timer = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Setup Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);

    // Setup Camera
    const camera = new THREE.PerspectiveCamera(45, containerRef.current.clientWidth / containerRef.current.clientHeight, 0.1, 1000);
    camera.position.set(10, 10, 10);

    // Setup Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 20, 10);
    scene.add(directionalLight);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // Grid Helper
    const grid = new THREE.GridHelper(20, 20, 0x333333, 0x222222);
    scene.add(grid);

    // Mock IFC Geometry (since real WASM based parsing is async and bulky for this demo)
    // In a production app, we would use web-ifc-three loader
    const boxGeo = new THREE.BoxGeometry(2, 4, 2);
    const boxMat = new THREE.MeshStandardMaterial({ color: 0x444444 });
    const mockModel = new THREE.Mesh(boxGeo, boxMat);
    mockModel.position.y = 2;
    scene.add(mockModel);

    // Some "elements" for selection simulation
    const sphereGeo = new THREE.SphereGeometry(0.5);
    const sphereMat = new THREE.MeshStandardMaterial({ color: 0x2563eb });
    const mockElement = new THREE.Mesh(sphereGeo, sphereMat);
    mockElement.position.set(0, 4.5, 0);
    scene.add(mockElement);

    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Click selection mock
    const onMouseDown = (event: MouseEvent) => {
      // Very basic simulation of selection
      // In real code: Raycaster -> check intersections -> get expressID -> get properties
      const mockElem: IFCElement = {
        expressID: 213,
        type: 'IFCWALLSTANDARDCASE',
        name: 'Exterior Brick Wall',
        properties: [
          { name: 'Width', value: '250mm', category: 'Dimensions' },
          { name: 'Load Bearing', value: true, category: 'Structural' },
          { name: 'Fire Rating', value: '1hr', category: 'Compliance' },
          { name: 'Material', value: 'Clay Brick', category: 'Construction' },
        ]
      };
      onSelect(mockElem);
    };
    renderer.domElement.addEventListener('mousedown', onMouseDown);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('mousedown', onMouseDown);
      if (containerRef.current) containerRef.current.removeChild(renderer.domElement);
      clearInterval(timer);
    };
  }, [file]);

  return (
    <div ref={containerRef} className="w-full h-full">
      {loadingProgress < 100 && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-950 z-10 flex-col">
          <div className="w-64 h-2 bg-gray-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-600 transition-all duration-300" 
              style={{ width: `${loadingProgress}%` }}
            />
          </div>
          <p className="mt-4 text-gray-400 text-sm animate-pulse">Parsing IFC geometry...</p>
        </div>
      )}
      
      {/* Controls Overlay */}
      <div className="absolute bottom-6 left-6 flex flex-col gap-2 pointer-events-none">
        <div className="bg-gray-900/80 backdrop-blur border border-gray-800 p-4 rounded-xl shadow-xl pointer-events-auto">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Viewing Controls</h3>
          <div className="grid grid-cols-2 gap-4 text-xs text-gray-300">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 flex items-center justify-center bg-gray-800 rounded border border-gray-700">L</span>
              Rotate
            </div>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 flex items-center justify-center bg-gray-800 rounded border border-gray-700">R</span>
              Pan
            </div>
            <div className="flex items-center gap-2 col-span-2">
              <span className="w-6 h-6 flex items-center justify-center bg-gray-800 rounded border border-gray-700">S</span>
              Select Element
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Viewer3D;
