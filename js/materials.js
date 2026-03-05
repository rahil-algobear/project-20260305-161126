import * as THREE from 'three';

export function createNucleusMaterial() {
  return new THREE.MeshPhysicalMaterial({
    color: 0x00d4ff,
    emissive: 0x00d4ff,
    emissiveIntensity: 0.8,
    metalness: 0.3,
    roughness: 0.2,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    transparent: true,
    opacity: 0.95
  });
}

export function createElectronMaterial(color) {
  return new THREE.MeshPhysicalMaterial({
    color: color,
    emissive: color,
    emissiveIntensity: 1.2,
    metalness: 0.8,
    roughness: 0.1,
    transparent: true,
    opacity: 0.9
  });
}

export function createOrbitMaterial(color) {
  return new THREE.LineBasicMaterial({
    color: color,
    transparent: true,
    opacity: 0.15,
    blending: THREE.AdditiveBlending
  });
}

export function createShellRingMaterial(color) {
  return new THREE.MeshBasicMaterial({
    color: color,
    transparent: true,
    opacity: 0.2,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending
  });
}

export function createCloudMaterial() {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.5)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 32, 32);
  const texture = new THREE.CanvasTexture(canvas);

  return new THREE.PointsMaterial({
    size: 0.3,
    map: texture,
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true
  });
}

export function createHighlightMaterial(color) {
  return new THREE.MeshBasicMaterial({
    color: color,
    transparent: true,
    opacity: 0.4,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending
  });
}