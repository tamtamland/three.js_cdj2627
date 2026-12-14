// import * as THREE from "../build/three.module.js";
// import { OrbitControls } from "../controls/OrbitControls.js";
// import { FontLoader } from "../loaders/FontLoader.js";
// import { TextGeometry } from "../geometries/TextGeometry.js";


import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
// Scene
const scene = new THREE.Scene();

const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};

// axes
// 座標がx軸の左側に配置
// const axesHelper = new THREE.AxesHelper();
// scene.add(axesHelper);

//camera
const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  100,
);
camera.position.set(1, 1, 2);
// scene.add(camera);

//Fonts
const fontLoader = new FontLoader();
fontLoader.load("./fonts/helvetiker_regular.typeface.json", (font) => {
  // console.log("font loaded");
  console.log(font);

  const textGeometry = new TextGeometry("CDJ 2627", {
    font: font,
    size: 0.5,
    height: 0.2,
    curveSegments: 5,
    bevelEnabled: true,
    bevelThickness: 0.03, 
    bevelSize: 0.02,
    bevelOffset: 0,
    bevelSegments: 4,
  });

  // x軸の中央にテキスト配置
  textGeometry.center();

  // material
  const textMaterial = new THREE.MeshNormalMaterial();
  // mesh
  const text = new THREE.Mesh(textGeometry, textMaterial);
  scene.add(text);

  // box
  const boxMaterial = new THREE.MeshNormalMaterial();
  const boxGeometry = new THREE.BoxGeometry(0.4, 0.4, 0.4);
  // boxMaterial,boxGeometryはfor文の外で作成・for文の中でmeshを繰り返す方が軽い

  for (let i = 0; i < 200; i++) {
    const box = new THREE.Mesh(boxGeometry, boxMaterial);

    // randomに散りばめる
    box.position.x = (Math.random() - 0.5) * 10;
    box.position.y = (Math.random() - 0.5) * 10;
    box.position.z = (Math.random() - 0.5) * 10;

    box.rotation.x = Math.random() * Math.PI;
    box.rotation.y = Math.random() * Math.PI;

    const scale = Math.random();
    // setでx。y。z省略
    box.scale.set(scale, scale, scale);

    scene.add(box);
  }

  // circleも追加
  const circleMaterial = new THREE.MeshNormalMaterial({
    side: THREE.DoubleSide,
  });
  const circleGeometry = new THREE.CircleGeometry(0.3, 32); // 半径, 分割数,滑らかな円

  for (let i = 0; i < 200; i++) {
    const circle = new THREE.Mesh(circleGeometry, circleMaterial);
    circle.position.x = (Math.random() - 0.5) * 13;
    circle.position.y = (Math.random() - 0.5) * 12;
    circle.position.z = (Math.random() - 0.5) * 12;

    circle.rotation.x = Math.random() * Math.PI;
    circle.rotation.y = Math.random() * Math.PI;

    const scale = Math.random();
    circle.scale.set(scale, scale, scale);

    scene.add(circle);
  }
});

// Renderer
const renderer = new THREE.WebGLRenderer();
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// Animate
const animate = () => {
  controls.update();

  renderer.render(scene, camera);
  window.requestAnimationFrame(animate);
};

window.addEventListener("resize", () => {
  // Update sizes
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  // Update camera
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  // Update renderer
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

animate();
