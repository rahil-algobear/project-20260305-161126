import * as THREE from 'three';

export class BrainObjects {
  constructor(scene) {
    this.scene = scene;
    this.neurons = [];
    this.connections = [];
    this.signals = [];
    this.neuronLights = [];
  }

  createNeuralNetwork() {
    const layers = [
      { count: 8, radius: 15, y: 0, type: 'excitatory' },
      { count: 12, radius: 12, y: 5, type: 'mixed' },
      { count: 10, radius: 10, y: -5, type: 'inhibitory' }
    ];

    layers.forEach((layer, layerIndex) => {
      for (let i = 0; i < layer.count; i++) {
        const angle = (i / layer.count) * Math.PI * 2;
        const x = Math.cos(angle) * layer.radius + (Math.random() - 0.5) * 2;
        const z = Math.sin(angle) * layer.radius + (Math.random() - 0.5) * 2;
        const y = layer.y + (Math.random() - 0.5) * 3;

        const isExcitatory = layer.type === 'excitatory' || 
          (layer.type === 'mixed' && Math.random() > 0.3);
        
        const neuron = this.createNeuron(x, y, z, isExcitatory, layerIndex, i);
        this.neurons.push(neuron);
      }
    });

    this.createConnections();
  }

  createNeuron(x, y, z, isExcitatory, layerIndex, neuronIndex) {
    const geometry = new THREE.SphereGeometry(0.4, 16, 16);
    const color = isExcitatory ? 0xff006e : 0x00d4ff;
    
    const material = new THREE.MeshPhysicalMaterial({
      color: color,
      emissive: color,
      emissiveIntensity: 0.3,
      metalness: 0.8,
      roughness: 0.2,
      transparent: true,
      opacity: 0.9
    });

    const neuron = new THREE.Mesh(geometry, material);
    neuron.position.set(x, y, z);
    
    neuron.userData = {
      id: `N-${layerIndex}${neuronIndex.toString().padStart(2, '0')}`,
      type: isExcitatory ? 'Excitatory' : 'Inhibitory',
      isExcitatory,
      layerIndex,
      neuronIndex,
      isActive: false,
      firingRate: Math.floor(Math.random() * 50) + 20,
      connections: [],
      lastFired: 0
    };

    const light = new THREE.PointLight(color, 0, 5);
    neuron.add(light);
    this.neuronLights.push(light);

    this.scene.add(neuron);
    return neuron;
  }

  createConnections() {
    this.neurons.forEach((neuron, index) => {
      const connectionCount = Math.floor(Math.random() * 5) + 3;
      
      for (let i = 0; i < connectionCount; i++) {
        const targetIndex = Math.floor(Math.random() * this.neurons.length);
        if (targetIndex !== index) {
          const target = this.neurons[targetIndex];
          
          const points = [neuron.position.clone(), target.position.clone()];
          const geometry = new THREE.BufferGeometry().setFromPoints(points);
          
          const material = new THREE.LineBasicMaterial({
            color: neuron.userData.isExcitatory ? 0xff006e : 0x00d4ff,
            transparent: true,
            opacity: 0.1,
            blending: THREE.AdditiveBlending
          });

          const connection = new THREE.Line(geometry, material);
          connection.userData = {
            source: neuron,
            target: target
          };

          this.scene.add(connection);
          this.connections.push(connection);
          neuron.userData.connections.push(target);
        }
      }
    });
  }

  fireNeuron(neuron, time) {
    if (time - neuron.userData.lastFired < 0.5) return;
    
    neuron.userData.isActive = true;
    neuron.userData.lastFired = time;
    neuron.material.emissiveIntensity = 1.5;
    
    const light = neuron.children[0];
    if (light && light.isLight) {
      light.intensity = 2;
    }

    neuron.userData.connections.forEach(target => {
      this.createSignal(neuron, target);
    });

    setTimeout(() => {
      neuron.userData.isActive = false;
      neuron.material.emissiveIntensity = 0.3;
      if (light && light.isLight) {
        light.intensity = 0;
      }
    }, 300);
  }

  createSignal(source, target) {
    const geometry = new THREE.SphereGeometry(0.15, 8, 8);
    const material = new THREE.MeshBasicMaterial({
      color: 0xffd700,
      transparent: true,
      opacity: 1
    });

    const signal = new THREE.Mesh(geometry, material);
    signal.position.copy(source.position);
    
    signal.userData = {
      source,
      target,
      progress: 0,
      speed: 2 + Math.random()
    };

    const light = new THREE.PointLight(0xffd700, 1, 3);
    signal.add(light);

    this.scene.add(signal);
    this.signals.push(signal);
  }

  getNeurons() {
    return this.neurons;
  }

  getConnections() {
    return this.connections;
  }

  getSignals() {
    return this.signals;
  }

  dispose() {
    this.neurons.forEach(neuron => {
      neuron.geometry.dispose();
      neuron.material.dispose();
    });

    this.connections.forEach(conn => {
      conn.geometry.dispose();
      conn.material.dispose();
    });

    this.signals.forEach(signal => {
      signal.geometry.dispose();
      signal.material.dispose();
      this.scene.remove(signal);
    });
  }
}