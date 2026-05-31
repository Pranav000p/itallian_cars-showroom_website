"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type * as THREE from "three";

interface CarViewer360Props {
  carColor: string; // Hex color string, e.g. "#D40000"
}

export default function CarViewer360({ carColor }: CarViewer360Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [interacted, setInteracted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const paintMaterialsRef = useRef<any[]>([]);

  // Dynamic color updating effect
  useEffect(() => {
    paintMaterialsRef.current.forEach((mat) => {
      if (mat && mat.color) {
        mat.color.set(carColor);
      }
    });
  }, [carColor]);

  useEffect(() => {
    if (!mountRef.current) return;

    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    let activeScene: any = null;
    let activeRenderer: any = null;

    // Load Three.js and GLTFLoader dynamically at runtime to optimize bundle memory
    Promise.all([
      import("three"),
      import("three/examples/jsm/loaders/GLTFLoader.js")
    ]).then(([THREE, { GLTFLoader }]) => {
      if (!mountRef.current) return;

      // 1. Scene, Camera, WebGLRenderer
      const scene = new THREE.Scene();
      activeScene = scene;
      scene.background = null; // Let the glassmorphic container style show through
      scene.fog = new THREE.FogExp2(0x0a0a0a, 0.015); // Extremely subtle fog

      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.set(3.8, 1.3, 3.8);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      activeRenderer = renderer;
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.95;
      container.appendChild(renderer.domElement);

      // 2. Powerful High-End 7-Point Studio Lighting Configuration
      const ambient = new THREE.AmbientLight(0xffffff, 1.25);
      scene.add(ambient);

      // Hemisphere light for global ambient fill (sky=warm white, ground=deep blue)
      const hemiLight = new THREE.HemisphereLight(0xffeedd, 0x112244, 0.95);
      scene.add(hemiLight);

      // Dynamic Key Light (Warm softbox overhead-front)
      const softKey = new THREE.SpotLight(0xfff5e6, 5.0, 25, Math.PI / 4, 0.4, 0.8);
      softKey.position.set(5, 7, 5);
      softKey.castShadow = true;
      softKey.shadow.bias = -0.0005;
      softKey.shadow.mapSize.width = 1024;
      softKey.shadow.mapSize.height = 1024;
      scene.add(softKey);

      // Contrast Fill Light (Cool blue/grey light from opposite side)
      const fillLight = new THREE.DirectionalLight(0xe0f0ff, 2.2);
      fillLight.position.set(-5, 4, -5);
      scene.add(fillLight);

      // High performance intense Red Rim Light (Maserati/Italian racing highlight)
      const rimRedAccent = new THREE.DirectionalLight(0xff3333, 2.0);
      rimRedAccent.position.set(-4, 2, 4);
      scene.add(rimRedAccent);

      // Golden Halo Backlight
      const haloLight = new THREE.DirectionalLight(0xd4af37, 1.0);
      haloLight.position.set(0, 5, -5);
      scene.add(haloLight);

      // Front Camera-aligned Light for front panel brightness
      const frontLight = new THREE.DirectionalLight(0xffffff, 1.8);
      frontLight.position.set(4, 2, 6);
      scene.add(frontLight);

      // Top overhead white wash
      const topLight = new THREE.DirectionalLight(0xffffff, 1.5);
      topLight.position.set(0, 10, 0);
      scene.add(topLight);

      // 3. Ground Showroom Floor with subtle golden grid
      const floorGrid = new THREE.GridHelper(30, 40, 0xd4af37, 0x1f1f1f);
      floorGrid.position.y = -0.62;
      scene.add(floorGrid);

      const floorGeom = new THREE.PlaneGeometry(60, 60);
      const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0x070707,
        roughness: 0.18,
        metalness: 0.95,
      });
      const floorMesh = new THREE.Mesh(floorGeom, floorMaterial);
      floorMesh.rotation.x = -Math.PI / 2;
      floorMesh.position.y = -0.63;
      floorMesh.receiveShadow = true;
      scene.add(floorMesh);

      // Group to hold the loaded car model
      const carGroup = new THREE.Group();
      carGroup.position.set(0, -0.62, 0); // Anchored to grid floor
      scene.add(carGroup);

      // 4. Asynchronous Loading of 2021 Maserati MC20 GLB Model
      const loader = new GLTFLoader();
      paintMaterialsRef.current = [];

      loader.load(
        "/models/2021_maserati_mc20.glb",
        (gltf) => {
          const model = gltf.scene;

          // Reset references
          const paintMaterials: any[] = [];

          // Traverse model to configure shadows, premium metallic reflections, and carpaint detection
          model.traverse((child: any) => {
            if (child.isMesh) {
              const mesh = child as THREE.Mesh;
              mesh.castShadow = true;
              mesh.receiveShadow = true;

              if (mesh.material) {
                const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
                materials.forEach((mat: any) => {
                  if (mat.isMeshStandardMaterial || mat.isMeshPhysicalMaterial || mat instanceof THREE.MeshStandardMaterial) {
                    const matName = mat.name.toLowerCase();
                    
                    // Primary car body paint material mapping detection
                    const isBodyPaint = 
                      matName.includes("paint") || 
                      matName.includes("body") || 
                      matName.includes("exterior") || 
                      matName.includes("shell") || 
                      matName.includes("carrozz") || // Carrozzeria in Italian
                      matName.includes("vernice") || // Vernice in Italian
                      matName.includes("paint_rosso") ||
                      matName.includes("primary") ||
                      matName.includes("metall") ||
                      matName.includes("car_paint") ||
                      matName.includes("ext_c") ||
                      matName.includes("skin");

                    if (isBodyPaint) {
                      paintMaterials.push(mat);
                      // Standardize to high gloss metallic finish
                      mat.metalness = 0.9;
                      mat.roughness = 0.12;
                      if (mat.clearcoat !== undefined) {
                        mat.clearcoat = 1.0;
                        mat.clearcoatRoughness = 0.03;
                      }
                    } else if (mat.color) {
                      // Boost dark details slightly so tires, grill and interior parts are visible
                      const r = mat.color.r;
                      const g = mat.color.g;
                      const b = mat.color.b;
                      const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
                      if (brightness < 0.06) {
                        mat.color.multiplyScalar(2.5);
                      }
                    }
                  }
                });
              }
            }
          });

          // Safe Fallback: if no specific paint materials were found, target all highly metallic materials
          if (paintMaterials.length === 0) {
            model.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;
                if (mesh.material) {
                  const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
                  materials.forEach((mat: any) => {
                    if (mat.isMeshStandardMaterial || mat instanceof THREE.MeshStandardMaterial) {
                      const matName = mat.name.toLowerCase();
                      // Avoid glass, tires, shadows or light glows
                      if (
                        !matName.includes("glass") && 
                        !matName.includes("window") && 
                        !matName.includes("tire") && 
                        !matName.includes("rubber") && 
                        !matName.includes("wheel") && 
                        !matName.includes("rim") && 
                        !matName.includes("light") && 
                        !matName.includes("chrome") &&
                        !matName.includes("carbon")
                      ) {
                        paintMaterials.push(mat);
                      }
                    }
                  });
                }
              }
            });
          }

          // Keep paint materials saved for dynamic color configurations
          paintMaterialsRef.current = paintMaterials;
          
          // Apply initial color palette
          paintMaterials.forEach((mat) => {
            mat.color.set(carColor);
          });

          // 5. Automated Center and Precise Scale Adjustments
          const box = new THREE.Box3().setFromObject(model);
          const center = box.getCenter(new THREE.Vector3());
          const size = box.getSize(new THREE.Vector3());

          // Reposition model geometry centered inside parent carGroup
          model.position.x += (model.position.x - center.x);
          model.position.z += (model.position.z - center.z);
          // Place lowest point exactly at carGroup origin (resting on grid floor)
          const bottomY = box.min.y - center.y;
          model.position.y -= bottomY;

          // Auto-scale to ensure it sits perfectly in standard showroom dimensions (2.5 units target)
          const maxDim = Math.max(size.x, size.y, size.z);
          if (maxDim > 0) {
            const scaleFactor = 2.45 / maxDim;
            model.scale.set(scaleFactor, scaleFactor, scaleFactor);
          }

          carGroup.add(model);
          setLoading(false);
        },
        (xhr) => {
          if (xhr.total > 0) {
            const percent = Math.round((xhr.loaded / xhr.total) * 100);
            setLoadingProgress(percent);
          }
        },
        (error) => {
          console.error("Failed to load Maserati MC20 model:", error);
          setLoading(false);
        }
      );

      // 6. Interactive Drag & Spin Mechanics
      let isDragging = false;
      let previousPointerPosition = { x: 0, y: 0 };
      let rotationVelocity = 0.002; // Smooth auto-spin momentum

      const onPointerDown = (e: PointerEvent) => {
        isDragging = true;
        setInteracted(true);
        previousPointerPosition = { x: e.clientX, y: e.clientY };
      };

      const onPointerMove = (e: PointerEvent) => {
        if (!isDragging) return;
        const deltaX = e.clientX - previousPointerPosition.x;
        
        // Rotate the car showcase group on the grid floor
        carGroup.rotation.y += deltaX * 0.007;

        previousPointerPosition = { x: e.clientX, y: e.clientY };
        rotationVelocity = 0; // Clear auto-rotation momentum during drag
      };

      const onPointerUp = () => {
        isDragging = false;
      };

      container.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);

      // 7. Ambient Studio Render Loop
      let startTimestamp = Date.now();
      const animate = () => {
        requestAnimationFrame(animate);

        const elapsed = (Date.now() - startTimestamp) / 1000;

        // Smooth idle auto-rotation if user isn't actively dragging
        if (!isDragging && !loading) {
          carGroup.rotation.y += rotationVelocity;
          if (rotationVelocity < 0.0018) {
            rotationVelocity += 0.00005; // Smoothly return to spin
          }
        }

        // Dynamic studio floor specular reflections shift
        floorMaterial.roughness = 0.18 + Math.sin(elapsed * 1.5) * 0.015;

        // Ensure camera is always pointing at the car showcase center
        camera.lookAt(0, -0.1, 0);

        renderer.render(scene, camera);
      };

      animate();

      // 8. Responsive Viewport Handler
      const handleResize = () => {
        const w = container.clientWidth;
        const h = container.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener("resize", handleResize);

      // Clean up event listeners on unmount
      return () => {
        container.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("resize", handleResize);
      };
    }).catch(err => {
      console.error("Failed to load dynamically imported Three.js packages:", err);
    });

    return () => {
      container.innerHTML = "";
      if (activeScene) {
        activeScene.clear();
      }
      if (activeRenderer) {
        activeRenderer.dispose();
      }
    };
  }, [loading]);

  return (
    <div className="relative w-full h-full cursor-grab active:cursor-grabbing">
      
      {/* Dynamic Glassmorphic Loader Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-30"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            style={{ backgroundColor: "#0A0A0A" }}
          >
            <div className="flex flex-col items-center gap-6 px-10 py-8 rounded-2xl bg-[#111111]/80 border border-[var(--glass)] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] backdrop-blur-md">
              {/* Spinner */}
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="animate-spin w-16 h-16 text-[var(--accent-red)]" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-15" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                  <path className="opacity-85" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span className="absolute font-semibold text-[10px] tracking-widest text-white mono-text">
                  {loadingProgress}%
                </span>
              </div>

              <div className="text-center">
                <h4 className="display-text text-lg font-light tracking-[0.2em] text-white uppercase mb-2">
                  Inizializzazione
                </h4>
                <p className="mono-text text-[9px] tracking-[0.25em] text-[var(--text-secondary)] uppercase">
                  Maserati MC20 3D Model
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 360 Degree Drag Interaction Guide Overlay */}
      <AnimatePresence>
        {!loading && !interacted && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <div className="flex flex-col items-center gap-3 px-6 py-4 rounded-lg bg-[#0E0E0E]/90 border border-[var(--accent-red)]/40 shadow-[0_4px_30px_rgba(212,0,0,0.25)]">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 256 256" fill="var(--accent-red)" className="animate-pulse">
                <path d="M224,128a96,96,0,0,1-96,96,8,8,0,0,1,0-16,80,80,0,1,0-80-80c0,19,6.58,37.38,18.52,51.82l15-15A8,8,0,0,1,96,170v48a8,8,0,0,1-8,8H40a8,8,0,0,1-5.66-13.66l18.4-18.4C38.93,176.63,32,152.92,32,128A96,96,0,0,1,224,128Z"/>
              </svg>
              <p className="mono-text text-[9px] tracking-[0.25em] text-white/90 uppercase font-medium">
                Trascina per esplorare a 360°
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WebGL Canvas Render Target */}
      <div ref={mountRef} className="w-full h-full select-none" />

    </div>
  );
}
