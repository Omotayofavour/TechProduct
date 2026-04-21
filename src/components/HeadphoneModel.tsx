
"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeadphoneModelProps {
  mainColor?: string;
}

export default function HeadphoneModel({ mainColor = '#9333E0' }: HeadphoneModelProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const colorRef = useRef(mainColor);

  // Update color reference when prop changes for the animation loop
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
    camera.position.z = 7;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 2);
    mainLight.position.set(5, 5, 5);
    scene.add(mainLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1);
    rimLight.position.set(-5, 2, -5);
    scene.add(rimLight);

    // Sony-inspired Headphone Group
    const headphone = new THREE.Group();

    // Materials
    const headphoneMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(colorRef.current),
      metalness: 0.5,
      roughness: 0.3,
      clearcoat: 0.5,
      clearcoatRoughness: 0.1,
    });

    const blackMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x111111,
      metalness: 0.7,
      roughness: 0.4,
    });

    const cushionMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0a0a0a,
      roughness: 0.9,
    });

    // Earcups (Flatter, sleeker Sony XM5 style)
    const earcupGeom = new THREE.CylinderGeometry(1.3, 1.3, 0.7, 48);
    const leftEarcup = new THREE.Mesh(earcupGeom, headphoneMaterial);
    leftEarcup.rotation.z = Math.PI / 2;
    leftEarcup.position.x = -1.9;
    headphone.add(leftEarcup);

    const rightEarcup = new THREE.Mesh(earcupGeom, headphoneMaterial);
    rightEarcup.rotation.z = Math.PI / 2;
    rightEarcup.position.x = 1.9;
    headphone.add(rightEarcup);

    // Cushions
    const cushionGeom = new THREE.TorusGeometry(1.05, 0.35, 16, 100);
    const leftCushion = new THREE.Mesh(cushionGeom, cushionMaterial);
    leftCushion.rotation.y = Math.PI / 2;
    leftCushion.position.x = -1.6;
    headphone.add(leftCushion);

    const rightCushion = new THREE.Mesh(cushionGeom, cushionMaterial);
    rightCushion.rotation.y = -Math.PI / 2;
    rightCushion.position.x = 1.6;
    headphone.add(rightCushion);

    // Headband (Thinner, single piece design)
    const headbandGeom = new THREE.TorusGeometry(2.1, 0.12, 16, 100, Math.PI);
    const headband = new THREE.Mesh(headbandGeom, headphoneMaterial);
    headband.position.y = 0;
    headband.rotation.z = -Math.PI;
    headphone.add(headband);

    // Connecting pins
    const pinGeom = new THREE.CylinderGeometry(0.08, 0.08, 0.6, 16);
    const leftPin = new THREE.Mesh(pinGeom, blackMaterial);
    leftPin.position.set(-1.9, 0.4, 0);
    headphone.add(leftPin);

    const rightPin = new THREE.Mesh(pinGeom, blackMaterial);
    rightPin.position.set(1.9, 0.4, 0);
    headphone.add(rightPin);

    scene.add(headphone);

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
      headphoneMaterial.color.lerp(new THREE.Color(colorRef.current), 0.1);

      if (!isDragging) {
        targetX += (mouseX * 0.5 - targetX) * 0.05;
        targetY += (mouseY * 0.3 - targetY) * 0.05;
        // Idle rotation
        headphone.rotation.y += 0.005;
      }

      headphone.rotation.y += (targetX - headphone.rotation.y) * 0.1;
      headphone.rotation.x += (targetY - headphone.rotation.x) * 0.1;

      renderer.render(scene, camera);
      return animationId;
    };

    const animationId = animate();

    // Resize handling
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
