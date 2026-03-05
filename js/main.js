import { SceneManager } from './scene.js';
import { AtomObjects } from './objects.js';
import { AnimationController } from './animations.js';
import { InteractionController } from './interactions.js';
import { PostProcessing } from './postprocessing.js';
import { initializeUI } from './ui.js';

class QuantumAtomApp {
  constructor() {
    this.sceneManager = new SceneManager();
    this.atomObjects = new AtomObjects(this.sceneManager.scene);
    this.animationController = null;
    this.interactionController = null;
    this.postProcessing = null;
    
    this.init();
  }

  init() {
    this.atomObjects.createNucleus();
    this.atomObjects.createElectronShells();
    this.atomObjects.createElectronCloud();

    this.animationController = new AnimationController(this.atomObjects);
    
    this.interactionController = new InteractionController(
      this.sceneManager.camera,
      this.sceneManager.renderer,
      this.sceneManager.scene,
      this.atomObjects
    );

    this.postProcessing = new PostProcessing(
      this.sceneManager.renderer,
      this.sceneManager.scene,
      this.sceneManager.camera
    );

    initializeUI();

    this.animate();
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const deltaTime = this.sceneManager.getDeltaTime();
    const elapsedTime = this.sceneManager.getElapsedTime();

    this.animationController.update(deltaTime, elapsedTime);
    this.interactionController.update();
    
    this.postProcessing.render();
  }

  dispose() {
    this.atomObjects.dispose();
    this.animationController.dispose();
    this.interactionController.dispose();
    this.postProcessing.dispose();
    this.sceneManager.dispose();
  }
}

const app = new QuantumAtomApp();

window.addEventListener('beforeunload', () => {
  app.dispose();
});