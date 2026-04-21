"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeadphoneModel() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // Scene setup
    const scene = new THREE.Scene();
    
    // Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 6;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0x9333E0, 2);
    mainLight.position.set(5, 5, 5);
    scene.add(mainLight);

    const blueLight = new THREE.DirectionalLight(0x3333CC, 1);
    blueLight.position.set(-5, -2, 2);
    scene.add(blueLight);

    // Procedural Headphone Group
    const headphone = new THREE.Group();

    // Material
    const purpleMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x9333E0,
      metalness: 0.6,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });

    const blackMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x111111,
      metalness: 0.8,
      roughness: 0.3,
    });

    // Earcups
    const earcupGeom = new THREE.CylinderGeometry(1.2, 1.2, 0.6, 32);
    const leftEarcup = new THREE.Mesh(earcupGeom, purpleMaterial);
    leftEarcup.rotation.z = Math.PI / 2;
    leftEarcup.position.x = -1.8;
    headphone.add(leftEarcup);

    const rightEarcup = new THREE.Mesh(earcupGeom, purpleMaterial);
    rightEarcup.rotation.z = Math.PI / 2;
    rightEarcup.position.x = 1.8;
    headphone.add(rightEarcup);

    // Ear cushions
    const cushionGeom = new THREE.TorusGeometry(1, 0.3, 16, 100);
    const leftCushion = new THREE.Mesh(cushionGeom, blackMaterial);
    leftCushion.rotation.y = Math.PI / 2;
    leftCushion.position.x = -1.5;
    headphone.add(leftCushion);

    const rightCushion = new THREE.Mesh(cushionGeom, blackMaterial);
    rightCushion.rotation.y = -Math.PI / 2;
    rightCushion.position.x = 1.5;
    headphone.add(rightCushion);

    // Headband
    const headbandGeom = new THREE.TorusGeometry(2, 0.15, 16, 100, Math.PI);
    const headband = new THREE.Mesh(headbandGeom, purpleMaterial);
    headband.position.y = 0;
    headband.rotation.z = -Math.PI;
    headphone.add(headband);

    scene.add(headphone);

    // Mouse movement interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (event: MouseEvent) => {
      const rect = mountRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX = (event.clientX - rect.left - width / 2) / (width / 2);
      mouseY = (event.clientY - rect.top - height / 2) / (height / 2);
    };

    window.addEventListener('mousemove', onMouseMove);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      targetX = mouseX * 0.5;
      targetY = mouseY * 0.5;

      headphone.rotation.y += (targetX - headphone.rotation.y) * 0.05;
      headphone.rotation.x += (targetY - headphone.rotation.x) * 0.05;
      
      // Idle rotation if no interaction
      if (Math.abs(mouseX) < 0.01 && Math.abs(mouseY) < 0.01) {
        headphone.rotation.y += 0.005;
      }

      renderer.render(scene, camera);
    };

    animate();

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
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      mountRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full min-h-[400px]" />;
}