import { SceneManager } from './scene.js';
import { BrainObjects } from './objects.js';
import { AnimationController } from './animations.js';
import { InteractionController } from './interactions.js';
import { PostProcessing } from './postprocessing.js';
import { initializeUI, updateStats } from './ui.js';

class NeuralBrainApp {
  constructor() {
    this.sceneManager = new SceneManager();
    this.brainObjects = new BrainObjects(this.sceneManager.scene);
    this.animationController = null;
    this.interactionController = null;
    this.postProcessing = null;
    
    this.init();
  }

  init() {
    this.brainObjects.createNeuralNetwork();

    this.animationController = new AnimationController(this.brainObjects);
    
    this.interactionController = new InteractionController(
      this.sceneManager.camera,
      this.sceneManager.renderer,
      this.sceneManager.scene,
      this.brainObjects
    );

    this.postProcessing = new PostProcessing(
      this.sceneManager.renderer,
      this.sceneManager.scene,
      this.sceneManager.camera
    );

    initializeUI();
    this.updateStatsDisplay();

    this.animate();
  }

  updateStatsDisplay() {
    const neurons = this.brainObjects.getNeurons();
    const connections = this.brainObjects.getConnections();
    const signals = this.brainObjects.getSignals();
    
    updateStats(
      neurons.filter(n => n.userData.isActive).length,
      signals.length,
      connections.length
    );
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const deltaTime = this.sceneManager.getDeltaTime();
    const elapsedTime = this.sceneManager.getElapsedTime();

    this.animationController.update(deltaTime, elapsedTime);
    this.interactionController.update();
    this.updateStatsDisplay();
    
    this.postProcessing.render();
  }

  dispose() {
    this.brainObjects.dispose();
    this.animationController.dispose();
    this.interactionController.dispose();
    this.postProcessing.dispose();
    this.sceneManager.dispose();
  }
}

const app = new NeuralBrainApp();

window.addEventListener('beforeunload', () => {
  app.dispose();
});