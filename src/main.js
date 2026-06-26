import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './styles.css';

const container = document.getElementById('canvas-container');
const infoBox = document.getElementById('object-info');
const timeline = document.getElementById('timeline');
const timelineLabel = document.getElementById('timeline-label');
const toggleLidar = document.getElementById('toggle-lidar');
const toggleMetadata = document.getElementById('toggle-metadata');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x151515);

const camera = new THREE.PerspectiveCamera(55, container.clientWidth / container.clientHeight, 0.1, 100);
camera.position.set(6, 5, 8);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1.2, 0);
controls.enableDamping = true;

const ambient = new THREE.AmbientLight(0xffffff, 0.58);
scene.add(ambient);

const dirLight = new THREE.DirectionalLight(0xffffff, 1.1);
dirLight.position.set(4, 6, 3);
scene.add(dirLight);

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const selectable = [];
const labelObjects = [];

const materials = {
  stone: new THREE.MeshStandardMaterial({ color: 0xb9a98b, roughness: 0.75 }),
  ruinStone: new THREE.MeshStandardMaterial({ color: 0x746b5d, roughness: 0.9 }),
  terracotta: new THREE.MeshStandardMaterial({ color: 0xb75d3c, roughness: 0.65 }),
  metadataBlue: new THREE.MeshBasicMaterial({ color: 0x6eb6ff }),
  lidar: new THREE.PointsMaterial({ color: 0x4de0ff, size: 0.055 }),
  floor: new THREE.MeshStandardMaterial({ color: 0x67594b, roughness: 0.85 })
};

function addBox(name, position, scale, material, metadata) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), material);
  mesh.position.set(...position);
  mesh.scale.set(...scale);
  mesh.userData = metadata;
  scene.add(mesh);
  selectable.push(mesh);
  return mesh;
}

function addCylinder(name, position, radius, height, material, metadata) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 28), material);
  mesh.position.set(...position);
  mesh.userData = metadata;
  scene.add(mesh);
  selectable.push(mesh);
  return mesh;
}

function addLabel(text, object, offsetY = 0.7) {
  const div = document.createElement('div');
  div.className = 'label';
  div.textContent = text;
  container.appendChild(div);
  labelObjects.push({ div, object, offsetY });
}

const floor = addBox('floor', [0, -0.05, 0], [8, 0.1, 7], materials.floor, {
  title: 'Excavated Floor Surface',
  type: '3D scene component',
  interpretation: 'Base geometry representing the archaeological surface.',
  confidence: 'Medium',
  data: 'Procedural geometry; could be replaced by photogrammetry or LiDAR-derived mesh.'
});

const backWall = addBox('backWall', [0, 1.35, -3.3], [7.5, 2.7, 0.18], materials.ruinStone, {
  title: 'Partially Reconstructed Wall',
  type: 'Architectural element',
  interpretation: 'Shows how a present ruin can be digitally extended into a hypothesised ancient wall.',
  confidence: 'Medium-low',
  data: 'Placeholder reconstruction based on simplified geometry.'
});

const leftWall = addBox('leftWall', [-3.7, 1.1, -0.4], [0.18, 2.2, 5.8], materials.ruinStone, {
  title: 'Side Wall Fragment',
  type: 'Architectural element',
  interpretation: 'Ruined wall fragment used to demonstrate present-condition and past-state toggling.',
  confidence: 'Medium',
  data: 'Procedural mesh.'
});

const columnA = addCylinder('columnA', [-2.2, 1.15, -1.5], 0.25, 2.3, materials.stone, {
  title: 'Column A',
  type: 'Architectural reconstruction',
  interpretation: 'A simplified column reconstructed from visible base remains.',
  confidence: 'Medium',
  data: 'Procedural 3D model; future version could align with scan data.'
});

const columnB = addCylinder('columnB', [2.2, 1.15, -1.5], 0.25, 2.3, materials.stone, {
  title: 'Column B',
  type: 'Architectural reconstruction',
  interpretation: 'Mirrored column used to demonstrate symmetry-based reconstruction assumptions.',
  confidence: 'Low-medium',
  data: 'Hypothetical reconstruction.'
});

const altar = addBox('altar', [0, 0.35, -0.8], [1.25, 0.7, 0.8], materials.stone, {
  title: 'Central Stone Platform',
  type: 'Artefact / architectural feature',
  interpretation: 'A central feature that could hold archaeological annotations, uncertain interpretations, or linked records.',
  confidence: 'Low',
  data: 'Demonstration object.'
});

const amphora = addCylinder('amphora', [1.35, 0.45, 0.7], 0.28, 0.9, materials.terracotta, {
  title: 'Ceramic Vessel',
  type: 'Moveable artefact',
  interpretation: 'A simplified ceramic vessel showing how artefact metadata can be linked to a 3D scene.',
  confidence: 'Demonstration only',
  data: 'Procedural shape, not a scanned object.'
});

addLabel('Wall fragment', backWall, 1.7);
addLabel('Column A', columnA, 1.45);
addLabel('Column B', columnB, 1.45);
addLabel('Ceramic vessel', amphora, 0.75);
addLabel('Stone platform', altar, 0.65);

// Simulated remote-sensing point cloud layer
const lidarPositions = [];
for (let i = 0; i < 520; i++) {
  const x = (Math.random() - 0.5) * 7.2;
  const z = -3.35 + (Math.random() - 0.5) * 0.12;
  const y = Math.random() * 2.8;
  lidarPositions.push(x, y, z);
}
for (let i = 0; i < 260; i++) {
  const x = -3.76 + (Math.random() - 0.5) * 0.12;
  const z = (Math.random() - 0.5) * 5.8;
  const y = Math.random() * 2.2;
  lidarPositions.push(x, y, z);
}
const lidarGeometry = new THREE.BufferGeometry();
lidarGeometry.setAttribute('position', new THREE.Float32BufferAttribute(lidarPositions, 3));
const lidarLayer = new THREE.Points(lidarGeometry, materials.lidar);
lidarLayer.userData = {
  title: 'Simulated Remote-Sensing Layer',
  type: 'LiDAR-style point cloud',
  interpretation: 'This placeholder point cloud represents how scan data could be layered over a 3D reconstruction.',
  confidence: 'Demonstration only',
  data: 'Randomly generated points for proof-of-learning demo.'
};
scene.add(lidarLayer);
selectable.push(lidarLayer);

function setReconstructionLevel(value) {
  const v = Number(value) / 100;
  timelineLabel.textContent = `${value}% reconstructed`;

  // present-condition ruins are darker and lower; past reconstruction becomes fuller
  backWall.scale.y = 1.1 + v * 1.6;
  backWall.position.y = backWall.scale.y / 2;
  leftWall.scale.y = 0.7 + v * 1.5;
  leftWall.position.y = leftWall.scale.y / 2;

  columnA.scale.y = 0.35 + v * 0.65;
  columnB.scale.y = 0.25 + v * 0.75;
  columnA.position.y = (2.3 * columnA.scale.y) / 2;
  columnB.position.y = (2.3 * columnB.scale.y) / 2;

  amphora.visible = v > 0.25;
}

function showInfo(data) {
  infoBox.innerHTML = `
    <strong>${data.title || 'Scene element'}</strong><br/>
    <b>Type:</b> ${data.type || 'N/A'}<br/>
    <b>Interpretation:</b> ${data.interpretation || 'N/A'}<br/>
    <b>Confidence:</b> ${data.confidence || 'N/A'}<br/>
    <b>Data source:</b> ${data.data || 'N/A'}
  `;
}

function onPointerDown(event) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(selectable, true);
  if (hits.length > 0) {
    showInfo(hits[0].object.userData);
  }
}

function updateLabels() {
  const show = toggleMetadata.checked;
  labelObjects.forEach(({ div, object, offsetY }) => {
    if (!show || !object.visible) {
      div.style.display = 'none';
      return;
    }
    const p = object.position.clone();
    p.y += offsetY;
    p.project(camera);
    const x = (p.x * 0.5 + 0.5) * container.clientWidth;
    const y = (-p.y * 0.5 + 0.5) * container.clientHeight;
    div.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
    div.style.display = 'block';
  });
}

timeline.addEventListener('input', (e) => setReconstructionLevel(e.target.value));
toggleLidar.addEventListener('change', () => { lidarLayer.visible = toggleLidar.checked; });
renderer.domElement.addEventListener('pointerdown', onPointerDown);

window.addEventListener('resize', () => {
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
});

setReconstructionLevel(timeline.value);
showInfo({
  title: 'Demo overview',
  type: 'PastSense-inspired prototype',
  interpretation: 'Interactive cultural-heritage digital twin scene with metadata, reconstruction states, and a simulated sensing layer.',
  confidence: 'Prototype',
  data: 'Built with Three.js as a proof-of-learning and software demonstration.'
});

function animate() {
  controls.update();
  updateLabels();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();
