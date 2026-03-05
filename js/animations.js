import * as THREE from 'three';

export class AnimationController {
  constructor(atomObjects) {
    this.atomObjects = atomObjects;
    this.time = 0;
  }

  update(deltaTime, elapsedTime) {
    this.time = elapsedTime;
    this.animateNucleus();
    this.animateElectrons(deltaTime);
    this.animateElectronCloud();
    this.updateParticleTrails();
  }

  animateNucleus() {
    const nucleus = this.atomObjects.getNucleus();
    if (!nucleus) return;

    const pulseScale = 1 + Math.sin(this.time * 2) * 0.08;
    nucleus.scale.setScalar(pulseScale);
    nucleus.rotation.y += 0.005;
    nucleus.rotation.x += 0.003;

    const nucleusLight = this.atomObjects.getNucleusLight();
    if (nucleusLight) {
      nucleusLight.intensity = 2 + Math.sin(this.time * 3) * 0.5;
    }
  }

  animateElectrons(deltaTime) {
    const electrons = this.atomObjects.getElectrons();
    
    electrons.forEach(electron => {
      const userData = electron.userData;
      userData.angle += userData.speed * deltaTime;

      const wobble = Math.sin(this.time * 2 + userData.orbitOffset) * 0.3;
      const x = Math.cos(userData.angle) * userData.radius;
      const z = Math.sin(userData.angle) * userData.radius;
      const y = wobble;

      electron.position.set(x, y, z);

      electron.rotation.y += 0.1;
      electron.rotation.x += 0.05;

      const scale = 1 + Math.sin(this.time * 4 + userData.orbitOffset) * 0.2;
      electron.scale.setScalar(scale);
    });
  }

  animateElectronCloud() {
    const cloud = this.atomObjects.getElectronCloud();
    if (!cloud) return;

    cloud.rotation.y += 0.0003;
    cloud.rotation.x += 0.0001;

    const positions = cloud.geometry.attributes.position.array;
    const originalPositions = cloud.geometry.attributes.position.array;

    for (let i = 0; i < positions.length; i += 3) {
      const offset = Math.sin(this.time * 0.5 + i * 0.01) * 0.1;
      positions[i] = originalPositions[i] + offset;
      positions[i + 1] = originalPositions[i + 1] + offset * 0.5;
      positions[i + 2] = originalPositions[i + 2] + offset;
    }

    cloud.geometry.attributes.position.needsUpdate = true;
  }

  updateParticleTrails() {
    const trails = this.atomObjects.getParticleTrails();
    
    trails.forEach(trail => {
      const electron = trail.userData.electron;
      const positions = trail.userData.positions;
      const maxLength = trail.userData.maxLength;

      positions.push(electron.position.clone());

      if (positions.length > maxLength) {
        positions.shift();
      }

      const positionArray = trail.geometry.attributes.position.array;
      for (let i = 0; i < maxLength; i++) {
        if (i < positions.length) {
          positionArray[i * 3] = positions[i].x;
          positionArray[i * 3 + 1] = positions[i].y;
          positionArray[i * 3 + 2] = positions[i].z;
        } else {
          positionArray[i * 3] = 0;
          positionArray[i * 3 + 1] = 0;
          positionArray[i * 3 + 2] = 0;
        }
      }

      trail.geometry.attributes.position.needsUpdate = true;

      const opacity = 0.4 * (positions.length / maxLength);
      trail.material.opacity = opacity;
    });
  }

  dispose() {
    // No specific cleanup needed
  }
}