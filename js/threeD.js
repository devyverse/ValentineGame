//import * as THREE from 'three';
/*import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const controls = new OrbitControls( camera, renderer.domElement );
const loader = new GLTFLoader();*/

const canvas = document.getElementById("bg3d");
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  alpha: true
});
renderer.setSize(window.innerWidth, window.innerHeight);

// Lumière
const light = new THREE.PointLight(0xff4b6e, 2);
light.position.set(5, 5, 5);
scene.add(light);

// Forme de cœur 3D
const shape = new THREE.Shape();
shape.moveTo(0, 0);
shape.bezierCurveTo(0, 1, -1.5, 1.5, -1.5, 0);
shape.bezierCurveTo(-1.5, -1.5, 0, -1, 0, -2);
shape.bezierCurveTo(0, -1, 1.5, -1.5, 1.5, 0);
shape.bezierCurveTo(1.5, 1.5, 0, 1, 0, 0);

const geometry = new THREE.ExtrudeGeometry(shape, {
  depth: 0.5,
  bevelEnabled: true,
  bevelThickness: 0.1,
  bevelSize: 0.1
});

const material = new THREE.MeshPhongMaterial({
  color: 0xff4b6e,
  shininess: 100
});

const heart3D = new THREE.Mesh(geometry, material);
scene.add(heart3D);

// Animation
function animate() {
  requestAnimationFrame(animate);
  heart3D.rotation.y += 0.01;
  heart3D.rotation.x += 0.005;
  renderer.render(scene, camera);
}
animate();

// Resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

