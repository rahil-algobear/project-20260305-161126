import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { updateInfoPanel, showInfoPanel, hideInfoPanel } from './ui.js';

export class InteractionController {
  constructor(camera, renderer, scene, brainObjects) {
    this.camera = camera;
    this.renderer = renderer;
    this.scene = scene;
    this.brainObjects = brainObjects;
    
    this.controls = new OrbitControls(camera, renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.minDistance = 15;
    this.controls.maxDistance = 50;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 0.3;
    this.controls.enablePan = false;

    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.selectedNeuron = null;
    this.hoveredNeuron = null;

    this.setupEventListeners();
  }

  setupEventListeners() {
    window.addEventListener('mousemove', (event) => this.onMouseMove(event));
    window.addEventListener('click', (event) => this.onClick(event));
    window.addEventListener('keydown', (event) => this.onKeyDown(event));

    const closeBtn = document.getElementById('close-info');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.deselectNeuron();
        hideInfoPanel();
      });
    }
  }

  onMouseMove(event) {
    this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);
    const neurons = this.brainObjects.getNeurons();
    
    const intersects = this.raycaster.intersectObjects(neurons);

    if (intersects.length > 0) {
      const neuron = intersects[0].object;
      
      if (this.hoveredNeuron !== neuron && this.selectedNeuron !== neuron) {
        if (this.hoveredNeuron && this.hoveredNeuron !== this.selectedNeuron) {
          this.unhighlightNeuron(this.hoveredNeuron);
        }
        this.hoveredNeuron = neuron;
        this.renderer.domElement.style.cursor = 'pointer';
        this.highlightNeuron(neuron);
      }
    } else {
      if (this.hoveredNeuron && this.hoveredNeuron !== this.selectedNeuron) {
        this.unhighlightNeuron(this.hoveredNeuron);
        this.hoveredNeuron = null;
      }
      this.renderer.domElement.style.cursor = 'default';
    }
  }

  onClick(event) {
    this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);
    const neurons = this.brainObjects.getNeurons();
    
    const intersects = this.raycaster.intersectObjects(neurons);

    if (intersects.length > 0) {
      const neuron = intersects[0].object;
      
      if (this.selectedNeuron === neuron) {
        this.deselectNeuron();
        hideInfoPanel();
      } else {
        if (this.selectedNeuron) {
          this.deselectNeuron();
        }
        this.selectNeuron(neuron);
      }
    } else {
      if (this.selectedNeuron) {
        this.deselectNeuron();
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
      if (this.selectedNeuron) {
        this.deselectNeuron();
        hideInfoPanel();
      }
    }
  }

  selectNeuron(neuron) {
    this.selectedNeuron = neuron;
    this.highlightNeuron(neuron, true);
    
    const userData = neuron.userData;
    updateInfoPanel(userData);
    showInfoPanel();

    this.controls.autoRotate = false;
  }

  deselectNeuron() {
    if (this.selectedNeuron) {
      this.unhighlightNeuron(this.selectedNeuron);
      this.selectedNeuron = null;
    }
    this.controls.autoRotate = true;
  }

  highlightNeuron(neuron, isSelected = false) {
    const scale = isSelected ? 1.5 : 1.3;
    neuron.scale.setScalar(scale);
    neuron.material.emissiveIntensity = isSelected ? 1.2 : 0.8;
  }

  unhighlightNeuron(neuron) {
    neuron.scale.setScalar(1);
    neuron.material.emissiveIntensity = neuron.userData.isActive ? 1.5 : 0.3;
  }

  resetCamera() {
    this.camera.position.set(0, 10, 25);
    this.controls.target.set(0, 0, 0);
    this.controls.update();
  }

  update() {
    this.controls.update();
  }

  dispose() {
    this.controls.dispose();
  }
}