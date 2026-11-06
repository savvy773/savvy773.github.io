// 3D card viewer: loaded on the first "3D로 돌려 보기" click; three.js comes from the page's import map (jsdelivr).
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export function open(box) {
  if (box.classList.contains('is-live')) return;
  box.classList.add('is-loading');
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.001, 100);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.2;
  controls.addEventListener('start', () => { controls.autoRotate = false; });
  const size = () => {
    const { clientWidth: w, clientHeight: h } = box;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
  };
  new GLTFLoader().load(box.dataset.model, (gltf) => {
    const model = gltf.scene;
    const bounds = new THREE.Box3().setFromObject(model);
    const center = bounds.getCenter(new THREE.Vector3());
    const radius = bounds.getSize(new THREE.Vector3()).length() / 2;
    model.position.sub(center);
    scene.add(model);
    const dist = radius / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2)) * 0.62;
    camera.position.set(dist * 0.55, dist * 0.3, dist * 0.8);
    camera.near = dist / 100; camera.far = dist * 10;
    controls.target.set(0, 0, 0);
    controls.minDistance = radius * 0.8; controls.maxDistance = dist * 3;
    renderer.domElement.className = 'm3d-canvas';
    renderer.domElement.setAttribute('aria-label', (box.dataset.title || '3D 모델') + ': 끌어서 돌리기, 휠로 확대');
    box.append(renderer.domElement);
    size();
    new ResizeObserver(size).observe(box);
    box.classList.remove('is-loading');
    box.classList.add('is-live');
    renderer.setAnimationLoop(() => { controls.update(); renderer.render(scene, camera); });
  }, undefined, () => { box.classList.remove('is-loading'); box.querySelector('.m3d-go').textContent = '불러오지 못했습니다'; });
}
