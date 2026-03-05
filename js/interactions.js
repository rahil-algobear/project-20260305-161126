import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { updateInfoPanel, showInfoPanel, hideInfoPanel } from './ui.js';

export class InteractionController {
  constructor(camera, renderer, scene, atomObjects) {
    this.camera = camera;
    this.renderer = renderer;
    this.scene = scene;
    this.atomObjects = atomObjects;
    
    this.controls = new OrbitControls(camera, renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.minDistance = 10;
    this.controls.maxDistance = 40;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 0.5;
    this.controls.enablePan = false;

    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.selectedShell = null;
    this.hoveredShell = null;
    this.highlightRing = null;

    this.setupEventListeners();
  }

  setupEventListeners() {
    window.addEventListener('mousemove', (event) => this.onMouseMove(event));
    window.addEventListener('click', (event) => this.onClick(event));
    window.addEventListener('keydown', (event) => this.onKeyDown(event));

    const closeBtn = document.getElementById('close-info');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.deselectShell();
        hideInfoPanel();
      });
    }
  }

  onMouseMove(event) {
    this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);
    const shellRings = this.atomObjects.getShellRings();
    
    const intersects = this.raycaster.intersectObjects(
      shellRings.map(ring => ring.children).flat(),
      true
    );

    if (intersects.length > 0) {
      const intersectedObject = intersects[0].object;
      const shellGroup = intersectedObject.parent;
      
      if (shellGroup.userData.shellIndex !== undefined) {
        if (this.hoveredShell !== shellGroup && this.selectedShell !== shellGroup) {
          this.hoveredShell = shellGroup;
          this.renderer.domElement.style.cursor = 'pointer';
          this.highlightShell(shellGroup, 0.3);
        }
      }
    } else {
      if (this.hoveredShell && this.hoveredShell !== this.selectedShell) {
        this.unhighlightShell(this.hoveredShell);
        this.hoveredShell = null;
      }
      this.renderer.domElement.style.cursor = 'default';
    }
  }

  onClick(event) {
    this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);
    const shellRings = this.atomObjects.getShellRings();
    
    const intersects = this.raycaster.intersectObjects(
      shellRings.map(ring => ring.children).flat(),
      true
    );

    if (intersects.length > 0) {
      const intersectedObject = intersects[0].object;
      const shellGroup = intersectedObject.parent;
      
      if (shellGroup.userData.shellIndex !== undefined) {
        if (this.selectedShell === shellGroup) {
          this.deselectShell();
          hideInfoPanel();
        } else {
          if (this.selectedShell) {
            this.deselectShell();
          }
          this.selectShell(shellGroup);
        }
      }
    } else {
      if (this.selectedShell) {
        this.deselectShell();
        hideInfoPanel();
      }
    }
  }

  onKeyDown(event) {
    if (event.code === 'Space') {
      event.preventDefault();
      this.controls.autoRotate = !this.controls.autoRotate;
    } else if (event.code === 'KeyR') {
      this.resetCamera();
    } else if (event.code === 'Escape') {
      if (this.selectedShell) {
        this.deselectShell();
        hideInfoPanel();
      }
    }
  }

  selectShell(shellGroup) {
    this.selectedShell = shellGroup;
    this.highlightShell(shellGroup, 0.6);
    
    const shellData = shellGroup.userData;
    updateInfoPanel(shellData);
    showInfoPanel();

    this.controls.autoRotate = false;
  }

  deselectShell() {
    if (this.selectedShell) {
      this.unhighlightShell(this.selectedShell);
      this.selectedShell = null;
    }
    this.controls.autoRotate = true;
  }

  highlightShell(shellGroup, intensity) {
    shellGroup.traverse(child => {
      if (child.isMesh && child.material) {
        if (child.material.emissive) {
          child.material.emissive.setHex(shellGroup.userData.color);
          child.material.emissiveIntensity = intensity;
        }
        if (child.material.opacity !== undefined) {
          child.userData.originalOpacity = child.material.opacity;
          child.material.opacity = Math.min(child.material.opacity + 0.3, 1.0);
        }
      }
      if (child.isLine && child.material) {
        child.userData.originalOpacity = child.material.opacity;
        child.material.opacity = Math.min(child.material.opacity + 0.3, 1.0);
      }
    });
  }

  unhighlightShell(shellGroup) {
    shellGroup.traverse(child => {
      if (child.isMesh && child.material) {
        if (child.material.emissive) {
          child.material.emissiveIntensity = 0;
        }
        if (child.userData.originalOpacity !== undefined) {
          child.material.opacity = child.userData.originalOpacity;
        }
      }
      if (child.isLine && child.material) {
        if (child.userData.originalOpacity !== undefined) {
          child.material.opacity = child.userData.originalOpacity;
        }
      }
    });
  }

  resetCamera() {
    this.camera.position.set(0, 8, 20);
    this.controls.target.set(0, 0, 0);
    this.controls.update();
  }

  update() {
    this.controls.update();
  }

  dispose() {
    this.controls.dispose();
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('click', this.onClick);
    window.removeEventListener('keydown', this.onKeyDown);
  }
}