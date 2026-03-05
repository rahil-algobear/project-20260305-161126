# Quantum Atom Explorer

An interactive 3D visualization of atomic structure featuring a glowing pulsing nucleus, electron shells with orbiting electrons, particle trails, and an electron probability cloud. Built with Three.js in a neon sci-fi aesthetic.

## Features

- **Pulsing Nucleus**: Glowing icosahedral nucleus with dynamic lighting
- **3 Electron Shells**: K, L, and M shells with distinct colors and quantum properties
- **Orbiting Electrons**: 6 electrons orbiting at different speeds with realistic motion
- **Particle Trails**: Beautiful trailing effects following each electron
- **Electron Cloud**: 2000-particle probability cloud representing quantum uncertainty
- **Interactive Selection**: Click on shells to view quantum numbers and properties
- **Post-Processing**: UnrealBloom for stunning neon glow effects
- **Responsive UI**: Info panels, stats, and legend overlays

## Color Palette

- **Cyan** (#00ffcc) - Shell 1 (K)
- **Purple** (#7b2fff) - Shell 2 (L)
- **Magenta** (#ff006e) - Shell 3 (M)
- **Blue** (#00d4ff) - Nucleus
- **Black** (#0a0a0a) - Background

## How to Run

This project uses ES modules and requires a local server to run properly.

### Option 1: Using Node.js
```bash
npx serve .
```

### Option 2: Using Python
```bash
python3 -m http.server 8000
```

### Option 3: Using VS Code
Install the "Live Server" extension and click "Go Live"

Then open your browser to the provided localhost URL (typically `http://localhost:8000` or `http://localhost:5000`).

## Controls

- **Mouse Drag**: Rotate the camera around the atom
- **Mouse Wheel**: Zoom in/out
- **Click Shell**: Select a shell to view quantum information
- **Space**: Toggle auto-rotation
- **R**: Reset camera position
- **Escape**: Deselect current shell

## Project Structure

```
├── index.html              # Main HTML file
├── style.css               # Styling for overlays and UI
├── js/
│   ├── main.js            # Application entry point
│   ├── scene.js           # Scene, camera, renderer setup
│   ├── objects.js         # Atom geometry creation
│   ├── materials.js       # Material definitions
│   ├── animations.js      # Animation logic
│   ├── interactions.js    # User interaction handling
│   ├── postprocessing.js  # Bloom and effects
│   └── ui.js              # UI overlay management
└── README.md              # This file
```

## Technical Details

- **Three.js Version**: 0.170.0 (loaded via CDN)
- **Renderer**: WebGL with ACES Filmic tone mapping
- **Post-Processing**: EffectComposer with UnrealBloomPass
- **Performance**: Optimized for 60fps on high-end hardware
- **Geometry**: Procedurally generated (no external models)

## Quantum Properties

### Shell 1 (K Shell)
- Principal Quantum Number (n): 1
- Angular Momentum (l): 0
- Orbital Type: s
- Max Electrons: 2
- Energy: -13.6 eV

### Shell 2 (L Shell)
- Principal Quantum Number (n): 2
- Angular Momentum (l): 1
- Orbital Type: p
- Max Electrons: 8
- Energy: -3.4 eV

### Shell 3 (M Shell)
- Principal Quantum Number (n): 3
- Angular Momentum (l): 2
- Orbital Type: d
- Max Electrons: 18
- Energy: -1.51 eV

## Browser Compatibility

Requires a modern browser with WebGL 2.0 support:
- Chrome 90+
- Firefox 88+
- Safari 15+
- Edge 90+

## License

MIT License - Feel free to use and modify as needed.

## Credits

Built with Three.js and modern web technologies. No external assets or models used - everything is procedurally generated.