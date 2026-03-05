import * as THREE from 'three';

export class AnimationController {
  constructor(brainObjects) {
    this.brainObjects = brainObjects;
    this.time = 0;
    this.firingInterval = 0.3;
    this.lastFiring = 0;
  }

  update(deltaTime, elapsedTime) {
    this.time = elapsedTime;
    this.animateNeurons();
    this.animateSignals(deltaTime);
    this.triggerRandomFiring();
  }

  animateNeurons() {
    const neurons = this.brainObjects.getNeurons();
    
    neurons.forEach(neuron => {
      const floatY = Math.sin(this.time * 0.5 + neuron.position.x) * 0.1;
      neuron.position.y += floatY * 0.01;
      
      neuron.rotation.y += 0.01;
      neuron.rotation.x += 0.005;
    });
  }

  animateSignals(deltaTime) {
    const signals = this.brainObjects.getSignals();
    
    for (let i = signals.length - 1; i >= 0; i--) {
      const signal = signals[i];
      const userData = signal.userData;
      
      userData.progress += deltaTime * userData.speed;
      
      if (userData.progress >= 1) {
        this.scene.remove(signal);
        signal.geometry.dispose();
        signal.material.dispose();
        signals.splice(i, 1);
        
        if (Math.random() > 0.3) {
          this.brainObjects.fireNeuron(userData.target, this.time);
        }
      } else {
        signal.position.lerpVectors(
          userData.source.position,
          userData.target.position,
          userData.progress
        );
        
        signal.material.opacity = 1 - userData.progress * 0.5;
      }
    }
  }

  triggerRandomFiring() {
    if (this.time - this.lastFiring > this.firingInterval) {
      const neurons = this.brainObjects.getNeurons();
      const randomNeuron = neurons[Math.floor(Math.random() * neurons.length)];
      this.brainObjects.fireNeuron(randomNeuron, this.time);
      this.lastFiring = this.time;
      this.firingInterval = 0.2 + Math.random() * 0.4;
    }
  }

  dispose() {
    // Cleanup if needed
  }
}