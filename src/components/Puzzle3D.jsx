import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const COLORS = [0xffd66e, 0x7dc8be, 0x8e88ed, 0xf48bab];
const TARGETS = [
  new THREE.Vector3(-1.65, 0.8, 0),
  new THREE.Vector3(1.65, 0.8, 0),
  new THREE.Vector3(-1.65, -0.8, 0),
  new THREE.Vector3(1.65, -0.8, 0),
];

function createPiece(index) {
  const group = new THREE.Group();
  const planet = new THREE.Mesh(
    new THREE.SphereGeometry(index === 0 ? 0.66 : 0.48, 36, 28),
    new THREE.MeshStandardMaterial({ color: COLORS[index], roughness: 0.62, metalness: 0.04 }),
  );
  planet.castShadow = true;
  planet.userData.pieceIndex = index;
  group.add(planet);
  if (index === 0) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.94, 0.08, 12, 72),
      new THREE.MeshStandardMaterial({ color: 0xfff0bd, roughness: 0.45 }),
    );
    ring.rotation.x = Math.PI / 2.5;
    ring.userData.pieceIndex = index;
    group.add(ring);
  }
  const pole = new THREE.Mesh(
    new THREE.ConeGeometry(0.13, 0.42, 18),
    new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }),
  );
  pole.position.y = index === 0 ? 0.8 : 0.65;
  pole.userData.pieceIndex = index;
  group.add(pole);
  group.userData.pieceIndex = index;
  group.traverse((child) => {
    if (child.isMesh) child.userData.pieceIndex = index;
  });
  return group;
}

export default function Puzzle3D({ onScore, onComplete }) {
  const mountRef = useRef(null);
  const sceneState = useRef(null);
  const [placedCount, setPlacedCount] = useState(0);
  const [hint, setHint] = useState('ลากดาวเคราะห์แต่ละดวงไปวางบนวงโคจรที่เรืองแสง');

  function resetCamera() {
    const state = sceneState.current;
    if (!state) return;
    state.camera.position.set(0, 0, 10.7);
    state.controls.target.set(0, 0, 0);
    state.camera.lookAt(0, 0, 0);
    state.controls.update();
  }

  function zoomCamera(factor) {
    const state = sceneState.current;
    if (!state) return;
    const direction = state.camera.position.clone().sub(state.controls.target).multiplyScalar(factor);
    state.camera.position.copy(state.controls.target).add(direction);
    state.controls.update();
  }

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#f5f7fb');
    const camera = new THREE.PerspectiveCamera(42, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 10.7);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x8a9ab8, 2.2));
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(-3, 5, 8);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.minDistance = 7;
    controls.maxDistance = 16;
    controls.enablePan = false;

    const markerMaterial = new THREE.MeshBasicMaterial({ color: 0x99a9c5, transparent: true, opacity: 0.35 });
    TARGETS.forEach((position, index) => {
      const marker = new THREE.Mesh(new THREE.TorusGeometry(index === 0 ? 0.92 : 0.72, 0.035, 8, 48), markerMaterial);
      marker.position.copy(position);
      marker.rotation.x = Math.PI / 2;
      scene.add(marker);
      const label = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 10, 8),
        new THREE.MeshBasicMaterial({ color: COLORS[index] }),
      );
      label.position.copy(position);
      label.position.z = 0.05;
      scene.add(label);
    });

    const pieces = [0, 1, 2, 3].map((index) => {
      const group = createPiece(index);
      group.position.set([-4.4, 4.1, -4.2, 4.2][index], [-2.4, -2.35, 2.3, 2.25][index], 0);
      group.traverse((child) => {
        if (child.isMesh) child.userData.pieceIndex = index;
      });
      scene.add(group);
      return group;
    });
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const intersection = new THREE.Vector3();
    let activePiece = null;
    let selectedIndex = null;
    let didComplete = false;
    let completionTimer;

    function onPointerDown(event) {
      event.preventDefault();
      const bounds = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(pieces.flatMap((group) => group.children), false)[0];
      if (hit && Number.isInteger(hit.object.userData.pieceIndex)) {
        selectedIndex = hit.object.userData.pieceIndex;
        activePiece = pieces[selectedIndex];
        controls.enabled = false;
        renderer.domElement.setPointerCapture?.(event.pointerId);
        setHint('เยี่ยมเลย! ลากไปวางใกล้วงโคจรที่มีสีตรงกัน');
      }
    }

    function onPointerMove(event) {
      if (!activePiece) return;
      const bounds = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      if (raycaster.ray.intersectPlane(plane, intersection)) activePiece.position.copy(intersection);
    }

    function onPointerUp() {
      if (!activePiece || selectedIndex === null) return;
      const distance = activePiece.position.distanceTo(TARGETS[selectedIndex]);
      if (distance < 1.15) {
        activePiece.position.copy(TARGETS[selectedIndex]);
        activePiece.userData.placed = true;
        activePiece.traverse((child) => {
          if (child.material) child.material.emissive?.setHex(0x17121c);
        });
        const nextCount = pieces.filter((piece) => piece.userData.placed).length;
        setPlacedCount(nextCount);
        setHint(nextCount === pieces.length ? 'ประกอบระบบสุริยะสำเร็จแล้ว!' : 'วางได้พอดี! มาหาดาวเคราะห์ดวงถัดไปกัน');
        onScore((score) => score + 125);
        if (nextCount === pieces.length && !didComplete) {
          didComplete = true;
          completionTimer = window.setTimeout(() => onComplete({ scoreDelta: 125, moves: pieces.length, hints: 0, wrong: 0 }), 0);
        }
      } else {
        onScore((score) => Math.max(0, score - 10));
        setHint('ยังไม่ตรงนะ ลองวงโคจรอื่นดู ค่อย ๆ สำรวจไปด้วยกัน!');
      }
      activePiece = null;
      selectedIndex = null;
      controls.enabled = true;
    }

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    const resizeObserver = new ResizeObserver(() => {
      if (!mount.clientWidth || !mount.clientHeight) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    });
    resizeObserver.observe(mount);
    let frame = 0;
    function animate() {
      frame = requestAnimationFrame(animate);
      controls.update();
      pieces.forEach((piece, index) => {
        if (!piece.userData.placed && piece !== activePiece) piece.rotation.y += 0.003 + index * 0.0004;
      });
      renderer.render(scene, camera);
    }
    animate();
    sceneState.current = { renderer, controls, camera };

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      window.clearTimeout(completionTimer);
      controls.dispose();
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
          else object.material.dispose();
        }
      });
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      sceneState.current = null;
    };
  }, [onComplete, onScore]);

  return (
    <div className="three-game-card">
      <div className="three-game-top">
        <div><p className="eyebrow">เวิร์กช็อป 3 มิติ</p><h2>มาประกอบระบบสุริยะกัน</h2></div>
        <span className="progress-pill">วางดาวเคราะห์แล้ว {placedCount} / 4 ดวง</span>
      </div>
      <div className="three-controls" role="group" aria-label="การควบคุมมุมมองสามมิติ">
        <button type="button" className="button button-control" onClick={() => zoomCamera(0.82)} aria-label="ซูมเข้า">＋ ซูมเข้า</button>
        <button type="button" className="button button-control" onClick={() => zoomCamera(1.22)} aria-label="ซูมออก">− ซูมออก</button>
        <button type="button" className="button button-control" onClick={resetCamera}>ปรับมุมมองเริ่มต้น</button>
      </div>
      <div className="three-canvas" ref={mountRef} role="img" aria-label="ปริศนาระบบสุริยะแบบโต้ตอบ 3 มิติ" />
      <div className="three-game-footer">
        <p>{hint}</p>
        <span>ลากเพื่อประกอบ · หมุนเพื่อสำรวจ · เลื่อนเพื่อซูม</span>
      </div>
    </div>
  );
}
