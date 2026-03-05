export function updateInfoPanel(neuronData) {
  const title = document.getElementById('info-title');
  const neuronId = document.getElementById('neuron-id');
  const neuronType = document.getElementById('neuron-type');
  const connectionCount = document.getElementById('connection-count');
  const activityLevel = document.getElementById('activity-level');
  const firingRate = document.getElementById('firing-rate');
  const description = document.getElementById('neuron-description');

  const activityLevels = ['Low', 'Medium', 'High'];
  const activity = activityLevels[Math.floor(Math.random() * 3)];

  if (title) title.textContent = 'Neuron Details';
  if (neuronId) neuronId.textContent = neuronData.id;
  if (neuronType) neuronType.textContent = neuronData.type;
  if (connectionCount) connectionCount.textContent = neuronData.connections.length;
  if (activityLevel) activityLevel.textContent = activity;
  if (firingRate) firingRate.textContent = `${neuronData.firingRate} Hz`;
  
  if (description) {
    const desc = neuronData.isExcitatory 
      ? 'This excitatory neuron increases the likelihood of action potentials in connected neurons, promoting signal transmission.'
      : 'This inhibitory neuron decreases the likelihood of action potentials in connected neurons, regulating neural activity.';
    description.textContent = desc;
  }
}

export function showInfoPanel() {
  const panel = document.getElementById('info-panel');
  if (panel) {
    panel.classList.remove('hidden');
  }
}

export function hideInfoPanel() {
  const panel = document.getElementById('info-panel');
  if (panel) {
    panel.classList.add('hidden');
  }
}

export function updateStats(activeNeurons, signalCount, synapseCount) {
  const activeNeuronsEl = document.getElementById('active-neurons');
  const signalCountEl = document.getElementById('signal-count');
  const synapseCountEl = document.getElementById('synapse-count');
  
  if (activeNeuronsEl) activeNeuronsEl.textContent = activeNeurons;
  if (signalCountEl) signalCountEl.textContent = signalCount;
  if (synapseCountEl) synapseCountEl.textContent = synapseCount;
}

export function initializeUI() {
  hideInfoPanel();
  updateStats(0, 0, 0);
}