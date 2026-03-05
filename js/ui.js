export function updateInfoPanel(shellData) {
  const title = document.getElementById('info-title');
  const quantumN = document.getElementById('quantum-n');
  const quantumL = document.getElementById('quantum-l');
  const orbitalType = document.getElementById('orbital-type');
  const maxElectrons = document.getElementById('max-electrons');
  const energyLevel = document.getElementById('energy-level');
  const description = document.getElementById('shell-description');

  const shellNames = ['K Shell', 'L Shell', 'M Shell'];
  const shellDescriptions = [
    'The innermost electron shell, closest to the nucleus. Contains s-orbital electrons with the lowest energy state.',
    'The second electron shell from the nucleus. Contains both s and p orbitals, allowing for more complex electron configurations.',
    'The third electron shell from the nucleus. Contains s, p, and d orbitals, enabling transition metal chemistry and complex bonding.'
  ];

  if (title) title.textContent = shellNames[shellData.shellIndex] || 'Electron Shell';
  if (quantumN) quantumN.textContent = shellData.n;
  if (quantumL) quantumL.textContent = shellData.shellIndex;
  if (orbitalType) orbitalType.textContent = shellData.orbitalType;
  if (maxElectrons) maxElectrons.textContent = shellData.maxElectrons;
  if (energyLevel) energyLevel.textContent = `${shellData.energy.toFixed(2)} eV`;
  if (description) description.textContent = shellDescriptions[shellData.shellIndex] || 'Electron shell information.';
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

export function updateStats(electronCount, shellCount, protonCount) {
  const electronCountEl = document.getElementById('electron-count');
  if (electronCountEl) electronCountEl.textContent = electronCount;
}

export function initializeUI() {
  hideInfoPanel();
  updateStats(6, 3, 6);
}