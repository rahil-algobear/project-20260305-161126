import * as THREE from 'three';
import { createNucleusMaterial, createElectronMaterial, createOrbitMaterial, createCloudMaterial, createShellRingMaterial } from './materials.js';

export class AtomObjects {
  constructor(scene) {
    this.scene = scene;
    this.nucleus = null;
    this.electrons = [];
    this.orbits = [];
    this.shellRings = [];
    this.electronCloud = null;
    this.particleTrails = [];
    this.electronLights = [];
    
    this.shellData = [
      {
        n: 1,
        radius: 3,
        electronCount: 2,
        color: 0x00ffcc,
        speed: 1.0,
        orbitalType: 's',
        maxElectrons: 2,
        energy: -13.6
      },
      {
        n: 2,
        radius: 5.5,
        electronCount: 2,
        color: 0x7b2fff,
        speed: 0.7,
        orbitalType: 'p',
        maxElectrons: 8,
        energy: -3.4
      },
      {
        n: 3,
        radius: 8,
        electronCount: 2,
        color: 0xff006e,
        speed: 0.5,
        orbitalType: 'd',
        maxElectrons: 18,
        energy: -1.51
      }
    ];
  }

  createNucleus() {
    const geometry = new THREE.IcosahedronGeometry(1.2, 2);
    const material = createNucleusMaterial();
    this.nucleus = new THREE.Mesh(geometry, material);
    this.nucleus.castShadow = true;
    this.nucleus.receiveShadow = true;
    this.scene.add(this.nucleus);

    const nucleusLight = new THREE.PointLight(0x00d4ff, 2, 10);
    nucleusLight.position.set(0, 0, 0);
    this.scene.add(nucleusLight);
    this.nucleusLight = nucleusLight;

    return this.nucleus;
  }

  createElectronShells() {
    this.shellData.forEach((shellInfo, shellIndex) => {
      const shellGroup = new THREE.Group();
      shellGroup.userData = {
        shellIndex,
        ...shellInfo
      };

      const ringGeometry = new THREE.TorusGeometry(shellInfo.radius, 0.02, 16, 100);
      const ringMaterial = createShellRingMaterial(shellInfo.color);
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = Math.PI / 2;
      shellGroup.add(ring);

      const orbitCurve = new THREE.EllipseCurve(
        0, 0,
        shellInfo.radius, shellInfo.radius,
        0, 2 * Math.PI,
        false,
        0
      );
      const orbitPoints = orbitCurve.getPoints(100);
      const orbitGeometry = new THREE.BufferGeometry().setFromPoints(
        orbitPoints.map(p => new THREE.Vector3(p.x, 0, p.y))
      );
      const orbitMaterial = createOrbitMaterial(shellInfo.color);
      const orbitLine = new THREE.Line(orbitGeometry, orbitMaterial);
      shellGroup.add(orbitLine);

      for (let i = 0; i < shellInfo.electronCount; i++) {
        const angle = (i / shellInfo.electronCount) * Math.PI * 2;
        const electronGeometry = new THREE.SphereGeometry(0.15, 16, 16);
        const electronMaterial = createElectronMaterial(shellInfo.color);
        const electron = new THREE.Mesh(electronGeometry, electronMaterial);
        
        electron.userData = {
          shellIndex,
          electronIndex: i,
          angle,
          radius: shellInfo.radius,
          speed: shellInfo.speed,
          color: shellInfo.color,
          orbitOffset: Math.random() * Math.PI * 2
        };

        const electronLight = new THREE.PointLight(shellInfo.color, 0.5, 3);
        electron.add(electronLight);
        this.electronLights.push(electronLight);

        shellGroup.add(electron);
        this.electrons.push(electron);

        const trailGeometry = new THREE.BufferGeometry();
        const trailPositions = new Float32Array(50 * 3);
        trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
        const trailMaterial = new THREE.LineBasicMaterial({
          color: shellInfo.color,
          transparent: true,
          opacity: 0.4,
          blending: THREE.AdditiveBlending
        });
        const trail = new THREE.Line(trailGeometry, trailMaterial);
        trail.userData = {
          positions: [],
          maxLength: 50,
          electron
        };
        this.scene.add(trail);
        this.particleTrails.push(trail);
      }

      this.scene.add(shellGroup);
      this.shellRings.push(shellGroup);
    });
  }

  createElectronCloud() {
    const particleCount = 2000;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    const cloudColors = [
      new THREE.Color(0x00ffcc),
      new THREE.Color(0x7b2fff),
      new THREE.Color(0xff006e),
      new THREE.Color(0x00d4ff)
    ];

    const phi = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < particleCount; i++) {
      const y = 1 - (i / (particleCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const radius = 10 + Math.random() * 2;
      const x = Math.cos(theta) * radiusAtY * radius;
      const z = Math.sin(theta) * radiusAtY * radius;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y * radius;
      positions[i * 3 + 2] = z;

      const color = cloudColors[Math.floor(Math.random() * cloudColors.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      sizes[i] = Math.random() * 0.5 + 0.2;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const material = createCloudMaterial();
    this.electronCloud = new THREE.Points(geometry, material);
    this.scene.add(this.electronCloud);

    return this.electronCloud;
  }

  getShellData() {
    return this.shellData;
  }

  getShellRings() {
    return this.shellRings;
  }

  getElectrons() {
    return this.electrons;
  }

  getParticleTrails() {
    return this.particleTrails;
  }

  getNucleus() {
    return this.nucleus;
  }

  getElectronCloud() {
    return this.electronCloud;
  }

  getNucleusLight() {
    return this.nucleusLight;
  }

  dispose() {
    if (this.nucleus) {
      this.nucleus.geometry.dispose();
      this.nucleus.material.dispose();
    }

    this.electrons.forEach(electron => {
      electron.geometry.dispose();
      electron.material.dispose();
    });

    this.shellRings.forEach(ring => {
      ring.traverse(child => {
        if (child.geometry) child.geometry.dispose();
        if (child.material) child.material.dispose();
      });
    });

    if (this.electronCloud) {
      this.electronCloud.geometry.dispose();
      this.electronCloud.material.dispose();
    }

    this.particleTrails.forEach(trail => {
      trail.geometry.dispose();
      trail.material.dispose();
    });
  }
}