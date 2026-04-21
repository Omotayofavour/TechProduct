
"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeadphoneModelProps {
  mainColor?: string;
}

export default function HeadphoneModel({ mainColor = '#FFB7C5' }: HeadphoneModelProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const colorRef = useRef(mainColor);

  useEffect(() => {
    colorRef.current = mainColor;
  }, [mainColor]);

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // Scene setup
    const scene = new THREE.Scene();
    
    // Camera setup
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 0, 8);

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.5);
    mainLight.position.set(5, 5, 5);
    scene.add(mainLight);

    const softLight = new THREE.PointLight(0xffffff, 1);
    softLight.position.set(-5, -2, 5);
    scene.add(softLight);

    // Headphone Group
    const headphoneGroup = new THREE.Group();

    // Materials
    const mainMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(colorRef.current),
      metalness: 0.1,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });

    const whiteMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.3,
    });

    const cushionMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xfafafa,
      roughness: 0.8,
    });

    const ledMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 2,
    });

    const portMaterial = new THREE.MeshBasicMaterial({ color: 0x1a1a1a });

    // 1. Headband (Thick, rounded) - ARC AT THE TOP
    const headbandGeom = new THREE.TorusGeometry(2.3, 0.22, 16, 100, Math.PI);
    const headband = new THREE.Mesh(headbandGeom, mainMaterial);
    // Setting rotation.z to 0 keeps the arc in the upper hemisphere
    headband.rotation.z = 0; 
    headphoneGroup.add(headband);

    // 2. Cat Ears - Positioned at the TOP
    const earShape = new THREE.ConeGeometry(0.4, 0.7, 32);
    
    // Left Ear (Attached to top of headband, pushed higher)
    const leftEar = new THREE.Mesh(earShape, mainMaterial);
    leftEar.position.set(-1.1, 2.15, 0);
    leftEar.rotation.z = 0.45;
    headphoneGroup.add(leftEar);

    const leftLed = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.4, 32), ledMaterial);
    leftLed.position.set(-1.1, 2.15, 0.1);
    leftLed.rotation.z = 0.45;
    headphoneGroup.add(leftLed);

    // Right Ear (Attached to top of headband, pushed higher)
    const rightEar = new THREE.Mesh(earShape, mainMaterial);
    rightEar.position.set(1.1, 2.15, 0);
    rightEar.rotation.z = -0.45;
    headphoneGroup.add(rightEar);

    const rightLed = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.4, 32), ledMaterial);
    rightLed.position.set(1.1, 2.15, 0.1);
    rightLed.rotation.z = -0.45;
    headphoneGroup.add(rightLed);

    // 3. Earcups (Large, rounded)
    const earcupGeom = new THREE.CylinderGeometry(1.2, 1.2, 0.8, 64);
    
    // Left Earcup
    const leftEarcup = new THREE.Mesh(earcupGeom, mainMaterial);
    leftEarcup.rotation.z = Math.PI / 2;
    leftEarcup.position.x = -2.1;
    headphoneGroup.add(leftEarcup);

    // Right Earcup
    const rightEarcup = new THREE.Mesh(earcupGeom, mainMaterial);
    rightEarcup.rotation.z = Math.PI / 2;
    rightEarcup.position.x = 2.1;
    headphoneGroup.add(rightEarcup);

    // 4. Cushions
    const cushionGeom = new THREE.TorusGeometry(0.9, 0.35, 16, 100);
    
    const leftCushion = new THREE.Mesh(cushionGeom, cushionMaterial);
    leftCushion.rotation.y = Math.PI / 2;
    leftCushion.position.x = -1.8;
    headphoneGroup.add(leftCushion);

    const rightCushion = new THREE.Mesh(cushionGeom, cushionMaterial);
    rightCushion.rotation.y = -Math.PI / 2;
    rightCushion.position.x = 1.8;
    headphoneGroup.add(rightCushion);

    // 5. Paw Print Decoration
    const pawBaseGeom = new THREE.CircleGeometry(0.3, 32);
    const pawToeGeom = new THREE.CircleGeometry(0.1, 32);

    const createPaw = (x: number) => {
      const paw = new THREE.Group();
      const base = new THREE.Mesh(pawBaseGeom, whiteMaterial);
      base.position.z = 0.41;
      paw.add(base);

      const toePositions = [[-0.2, 0.2], [0, 0.3], [0.2, 0.2]];
      toePositions.forEach(pos => {
        const toe = new THREE.Mesh(pawToeGeom, whiteMaterial);
        toe.position.set(pos[0], pos[1], 0.41);
        paw.add(toe);
      });
      
      paw.position.x = x;
      paw.rotation.y = x > 0 ? -Math.PI/2 : Math.PI/2;
      return paw;
    };

    headphoneGroup.add(createPaw(-2.1));
    headphoneGroup.add(createPaw(2.1));

    // 6. Realistic Ports & Buttons
    // AUX Jack (Bottom of left earcup)
    const auxJack = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.1, 16), portMaterial);
    auxJack.position.set(-2.1, -0.9, 0.2);
    auxJack.rotation.x = Math.PI / 2;
    headphoneGroup.add(auxJack);

    // USB-C Charger (Bottom of right earcup)
    const chargerSlot = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.1), portMaterial);
    chargerSlot.position.set(2.1, -0.9, 0.2);
    chargerSlot.rotation.x = Math.PI / 2;
    headphoneGroup.add(chargerSlot);

    // Power Button (Side of right earcup)
    const powerBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 16), whiteMaterial);
    powerBtn.position.set(2.1, -0.6, 0.8);
    powerBtn.rotation.z = Math.PI / 2;
    powerBtn.rotation.y = Math.PI / 4;
    headphoneGroup.add(powerBtn);

    scene.add(headphoneGroup);

    // Interaction state
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let isDragging = false;
    let lastMouseX = 0;
    let lastMouseY = 0;

    const onPointerMove = (event: PointerEvent) => {
      const rect = mountRef.current?.getBoundingClientRect();
      if (!rect) return;
      
      if (isDragging) {
        const deltaX = event.clientX - lastMouseX;
        const deltaY = event.clientY - lastMouseY;
        targetX += deltaX * 0.01;
        targetY += deltaY * 0.01;
      } else {
        mouseX = (event.clientX - rect.left - width / 2) / (width / 2);
        mouseY = (event.clientY - rect.top - height / 2) / (height / 2);
      }
      
      lastMouseX = event.clientX;
      lastMouseY = event.clientY;
    };

    const onPointerDown = () => { isDragging = true; };
    const onPointerUp = () => { isDragging = false; };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    // Animation loop
    const animate = () => {
      const animationId = requestAnimationFrame(animate);

      // Smooth color transition
      mainMaterial.color.lerp(new THREE.Color(colorRef.current), 0.1);
      
      // Glow pulse effect
      ledMaterial.emissiveIntensity = 1.5 + Math.sin(Date.now() * 0.003) * 0.5;

      if (!isDragging) {
        targetX += (mouseX * 0.5 - targetX) * 0.05;
        targetY += (mouseY * 0.3 - targetY) * 0.05;
        headphoneGroup.rotation.y += 0.005;
      }

      headphoneGroup.rotation.y += (targetX - headphoneGroup.rotation.y) * 0.1;
      headphoneGroup.rotation.x += (targetY - headphoneGroup.rotation.x) * 0.1;

      renderer.render(scene, camera);
      return animationId;
    };

    const animationId = animate();

    const handleResize = () => {
      if (!mountRef.current) return;
      const newWidth = mountRef.current.clientWidth;
      const newHeight = mountRef.current.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      mountRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full min-h-[400px] cursor-grab active:cursor-grabbing" />;
}
