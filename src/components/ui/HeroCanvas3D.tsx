"use client";
import { useEffect, useRef } from "react";
import type * as THREE from "three";

interface HeroCanvas3DProps {
  onLightsOn: (val: boolean) => void;
  onEngineStarted: (val: boolean) => void;
  onHeadlineVisible: (val: boolean) => void;
  onModelLoaded: (val: boolean) => void;
}

export default function HeroCanvas3D({
  onLightsOn,
  onEngineStarted,
  onHeadlineVisible,
  onModelLoaded,
}: HeroCanvas3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (!mountRef.current) return;

    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    let activeScene: any = null;
    let activeRenderer: any = null;

    // Load Three.js and GLTFLoader dynamically at runtime
    Promise.all([
      import("three"),
      import("three/examples/jsm/loaders/GLTFLoader.js")
    ]).then(([THREE, { GLTFLoader }]) => {
      if (!mountRef.current) return;

      // 1. Scene setup — NO fog, dark background
      const scene = new THREE.Scene();
      activeScene = scene;
      scene.background = new THREE.Color(0x0d0d12);

      const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
      camera.position.set(4.5, 1.2, 4.5);

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
      activeRenderer = renderer;
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 2.0;
      container.appendChild(renderer.domElement);

      // 2. AGGRESSIVE 6-POINT STUDIO LIGHTING — ensure car is always visible

      // Hemisphere light for global ambient fill (sky=warm white, ground=deep blue)
      const hemiLight = new THREE.HemisphereLight(0xffeedd, 0x112244, 1.0);
      scene.add(hemiLight);

      // Strong ambient base
      const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
      scene.add(ambientLight);

      // KEY LIGHT — Main clean spotlight from above-front-right
      const keyLight = new THREE.SpotLight(0xffffff, 6.0, 30, Math.PI / 3, 0.3, 0.5);
      keyLight.position.set(5, 8, 5);
      keyLight.castShadow = true;
      keyLight.shadow.bias = -0.0005;
      scene.add(keyLight);

      // FILL LIGHT — Softer from the left to reduce harsh shadows
      const fillLight = new THREE.DirectionalLight(0xe8e0ff, 2.5);
      fillLight.position.set(-5, 4, 3);
      scene.add(fillLight);

      // RIM LIGHT — Clean white accent from rear for neutral reflections
      const rimLight = new THREE.DirectionalLight(0xffffff, 1.2);
      rimLight.position.set(-3, 2, -4);
      scene.add(rimLight);

      // FRONT LIGHT — White from camera direction
      const frontLight = new THREE.DirectionalLight(0xffffff, 2.0);
      frontLight.position.set(4, 2, 6);
      scene.add(frontLight);

      // TOP LIGHT — Overhead white wash
      const topLight = new THREE.DirectionalLight(0xffffff, 1.5);
      topLight.position.set(0, 10, 0);
      scene.add(topLight);

      // BOTTOM BOUNCE — Clean upward light to catch undercarriage neutrally
      const bounceLight = new THREE.DirectionalLight(0xffffff, 0.8);
      bounceLight.position.set(0, -2, 0);
      scene.add(bounceLight);

      // Underglow pulsing light (Clean white engine aura, not red/orange)
      const engineGlow = new THREE.PointLight(0xffffff, 0, 5);
      engineGlow.position.set(0, -0.3, 0);
      scene.add(engineGlow);

      // Headlight spotlights (White projection from front)
      const leftHeadlightSpot = new THREE.SpotLight(0xffffff, 0, 15, Math.PI / 7, 0.4, 0.8);
      leftHeadlightSpot.position.set(1.5, -0.1, 0.45);
      leftHeadlightSpot.target.position.set(6, -0.5, 1.1);
      scene.add(leftHeadlightSpot);
      scene.add(leftHeadlightSpot.target);

      const rightHeadlightSpot = new THREE.SpotLight(0xffffff, 0, 15, Math.PI / 7, 0.4, 0.8);
      rightHeadlightSpot.position.set(1.5, -0.1, -0.45);
      rightHeadlightSpot.target.position.set(6, -0.5, -1.1);
      scene.add(rightHeadlightSpot);
      scene.add(rightHeadlightSpot.target);

      // 3. Floor — Dark reflective surface with subtle cool grid
      const gridHelper = new THREE.GridHelper(30, 30, 0x555555, 0x222222);
      gridHelper.position.y = -0.7;
      (gridHelper.material as any).opacity = 0.25;
      (gridHelper.material as any).transparent = true;
      scene.add(gridHelper);

      const floorGeom = new THREE.PlaneGeometry(50, 50);
      const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0x0a0a10,
        roughness: 0.35,
        metalness: 0.7,
      });
      const floorMesh = new THREE.Mesh(floorGeom, floorMaterial);
      floorMesh.rotation.x = -Math.PI / 2;
      floorMesh.position.y = -0.71;
      floorMesh.receiveShadow = true;
      scene.add(floorMesh);

      // Group to hold the loaded car model
      const carGroup = new THREE.Group();
      carGroup.position.set(0, -0.7, 0);
      scene.add(carGroup);

      // Headlight materials saved for glow triggers
      const glowMaterials: any[] = [];

      // 4. Load the Ferrari 296 GTS GLB Model
      const loader = new GLTFLoader();
      let carModel: any = null;

      loader.load(
        "/models/2023_ferrari_296_gts.glb",
        (gltf) => {
          const model = gltf.scene;
          carModel = model;

          // FORCE all materials to be visible — aggressive approach
          // First pass: log all material names and apply bright paint to body parts
          const excludeKeywords = [
            "glass", "window", "windshield", "windscreen",
            "tire", "tyre", "rubber",
            "chrome", "silver", "alumin",
            "brake", "caliper",
            "carbon", "fiber",
            "interior", "cabin", "seat", "dashboard", "steering",
            "shadow", "ground", "floor"
          ];

          model.traverse((child: any) => {
            if (child.isMesh) {
              const mesh = child as THREE.Mesh;
              mesh.castShadow = true;
              mesh.receiveShadow = true;

              if (mesh.material) {
                const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
                materials.forEach((mat: any) => {
                  const matName = (mat.name || "").toLowerCase();

                  // Identify headlights for glow animation
                  if (matName.includes("light") || matName.includes("headlight") || matName.includes("lens") || matName.includes("emissive")) {
                    glowMaterials.push(mat);
                  }

                  // Check if this is a material we should NOT paint
                  const isExcluded = excludeKeywords.some(kw => matName.includes(kw));

                  if (!isExcluded && mat.color) {
                    // Check the material's current color brightness
                    const r = mat.color.r;
                    const g = mat.color.g;
                    const b = mat.color.b;
                    const brightness = 0.299 * r + 0.587 * g + 0.114 * b;

                    // If the material is very dark OR reddish, make it bright Ferrari red
                    if (brightness < 0.15 || (r > g * 1.5 && r > b * 1.5)) {
                      mat.color.setHex(0xcc0000); // Bright Ferrari red
                      if (mat.metalness !== undefined) {
                        mat.metalness = 0.85;
                        mat.roughness = 0.15;
                      }
                      if (mat.clearcoat !== undefined) {
                        mat.clearcoat = 1.0;
                        mat.clearcoatRoughness = 0.04;
                      }
                    }

                    // Boost any materials that are just too dark to see
                    if (brightness < 0.05 && !isExcluded) {
                      mat.color.multiplyScalar(3.0);
                    }
                  }

                  // Ensure no material has zero emissive that would make it invisible
                  if (mat.emissiveIntensity !== undefined && mat.emissiveIntensity === 0) {
                    // Keep emissive at 0 — lighting will handle visibility
                  }
                });
              }
            }
          });

          // Center and scale the model perfectly within the hero space
          const box = new THREE.Box3().setFromObject(model);
          const center = box.getCenter(new THREE.Vector3());
          const size = box.getSize(new THREE.Vector3());

          // Center model geometry horizontally
          model.position.x += (model.position.x - center.x);
          model.position.z += (model.position.z - center.z);
          // Align lowest bounds to bottom of carGroup (rests on grid floor)
          const bottomY = box.min.y - center.y;
          model.position.y -= bottomY;

          // Auto-scale to ideal hero showcase size
          const maxDim = Math.max(size.x, size.y, size.z);
          if (maxDim > 0) {
            const scaleFactor = 2.55 / maxDim;
            model.scale.set(scaleFactor, scaleFactor, scaleFactor);
          }

          carGroup.add(model);
          onModelLoaded(true);
        },
        undefined,
        (err) => {
          console.error("Failed to load Ferrari 296 GTS model inside HeroCanvas3D:", err);
        }
      );

      // 5. ANIMATION TIMELINE TIMINGS
      let startTimestamp = Date.now();
      let animPhase = 0;
      let carEngineVibe = 0;

      const animate = () => {
        requestAnimationFrame(animate);

        const elapsed = (Date.now() - startTimestamp) / 1000;

        // Ensure model is loaded before animating timeline phases
        if (carModel) {
          // Handle Headlights phase (Turns on at 0.8 seconds)
          if (animPhase === 0 && elapsed > 0.8) {
            animPhase = 1;
            onLightsOn(true);
            
            glowMaterials.forEach((mat) => {
              if (mat.emissive !== undefined) {
                mat.emissive.setHex(0xffffff);
                mat.emissiveIntensity = 2.0;
              } else {
                mat.color.setHex(0xffffff);
              }
            });

            // Spotlight intensity tween
            let spotVal = 0;
            const spotTween = setInterval(() => {
              spotVal += 0.2;
              leftHeadlightSpot.intensity = spotVal * 4.5;
              rightHeadlightSpot.intensity = spotVal * 4.5;
              if (spotVal >= 1) clearInterval(spotTween);
            }, 30);
          }

          // Handle Engine start phase (Starts at 1.8 seconds)
          if (animPhase === 1 && elapsed > 1.8) {
            animPhase = 2;
            onEngineStarted(true);
            let glowVal = 0;
            const glowTween = setInterval(() => {
              glowVal += 0.15;
              engineGlow.intensity = glowVal * 3;
              if (glowVal >= 1) clearInterval(glowTween);
            }, 40);
          }

          // Handle Headline reveals (Starts at 2.6 seconds)
          if (animPhase === 2 && elapsed > 2.6) {
            animPhase = 3;
            onHeadlineVisible(true);
          }

          // Engine Vibration effect
          if (animPhase >= 2) {
            carEngineVibe = Math.sin(Date.now() * 0.08) * 0.0035;
            carModel.position.y = carEngineVibe;
          }

          // Slow Auto-Rotation (active after phase 2)
          if (animPhase >= 2) {
            carGroup.rotation.y = (elapsed - 1.8) * 0.13 + Math.PI / 10;
          } else {
            carGroup.rotation.y = Math.PI / 10 + Math.sin(elapsed * 0.5) * 0.015;
          }
        }

        // Mouse Parallax effect on camera
        const targetCamX = 4.5 + mouseRef.current.x * 0.55;
        const targetCamY = 1.2 + mouseRef.current.y * 0.25;
        camera.position.x += (targetCamX - camera.position.x) * 0.05;
        camera.position.y += (targetCamY - camera.position.y) * 0.05;
        camera.lookAt(0, 0.05, 0);

        renderer.render(scene, camera);
      };

      animate();

      // 6. Resize Handler
      const handleResize = () => {
        const w = container.clientWidth;
        const h = container.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
      };
    }).catch((err) => {
      console.error("Failed to dynamically load Three.js inside HeroCanvas3D:", err);
    });

    return () => {
      container.innerHTML = "";
      if (activeScene) activeScene.clear();
      if (activeRenderer) activeRenderer.dispose();
    };
  }, [onLightsOn, onEngineStarted, onHeadlineVisible, onModelLoaded]);

  return <div ref={mountRef} className="absolute inset-0 z-0 pointer-events-auto" />;
}
