import * as THREE from 'three';

// ==================== 1. 取得畫面元素 ====================
const container = document.getElementById('canvas-container');
const promptEl = document.getElementById('prompt');
const bannerEl = document.getElementById('banner');
const fadeEl = document.getElementById('fade-overlay');
const gameFrame = document.getElementById('game-frame');

// ==================== 2. 建立場景、相機與渲染器 ====================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
scene.fog = new THREE.Fog(0x87ceeb, 35, 90);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 150);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ==================== 3. 燈光設定 ====================
const hemiLight = new THREE.HemisphereLight(0xffffff, 0x557733, 0.75);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xfff8e7, 0.95);
dirLight.position.set(18, 28, 16);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(2048, 2048);
dirLight.shadow.camera.near = 5;
dirLight.shadow.camera.far = 70;
const shadowBound = 24;
dirLight.shadow.camera.left = -shadowBound;
dirLight.shadow.camera.right = shadowBound;
dirLight.shadow.camera.top = shadowBound;
dirLight.shadow.camera.bottom = -shadowBound;
scene.add(dirLight);

// ==================== 4. 40x40 草地、十字道路與碰撞箱 ====================
const TOWN_HALF = 20;
const colliders = [];

function addCollider(cx, cz, width, depth) {
  colliders.push({
    minX: cx - width / 2,
    maxX: cx + width / 2,
    minZ: cz - depth / 2,
    maxZ: cz + depth / 2,
  });
}

function isColliding(x, z, radius = 0.45) {
  for (const box of colliders) {
    if (x + radius > box.minX && x - radius < box.maxX && z + radius > box.minZ && z - radius < box.maxZ) {
      return true;
    }
  }
  return false;
}

const grass = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 40),
  new THREE.MeshLambertMaterial({ color: 0x6ab04c })
);
grass.rotation.x = -Math.PI / 2;
grass.receiveShadow = true;
scene.add(grass);

const roadMat = new THREE.MeshLambertMaterial({ color: 0x535c68 });
const roadNS = new THREE.Mesh(new THREE.PlaneGeometry(5, 40), roadMat);
roadNS.rotation.x = -Math.PI / 2;
roadNS.position.y = 0.02;
roadNS.receiveShadow = true;
scene.add(roadNS);

const roadEW = new THREE.Mesh(new THREE.PlaneGeometry(40, 5), roadMat);
roadEW.rotation.x = -Math.PI / 2;
roadEW.position.y = 0.025;
roadEW.receiveShadow = true;
scene.add(roadEW);

// ==================== 5. 4 棟房子與 8 棵樹 ====================
function createHouse(x, z, wallColor, roofColor) {
  const group = new THREE.Group();
  const w = 5;
  const h = 3.5;
  const d = 5;

  const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: wallColor }));
  wall.position.y = h / 2;
  wall.castShadow = true;
  wall.receiveShadow = true;
  group.add(wall);

  const roof = new THREE.Mesh(new THREE.ConeGeometry(4.2, 2.5, 4), new THREE.MeshLambertMaterial({ color: roofColor }));
  roof.position.y = h + 1.25;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  group.add(roof);

  const door = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.8, 0.1), new THREE.MeshLambertMaterial({ color: 0x5d4037 }));
  door.position.set(0, 0.9, d / 2 + 0.05);
  group.add(door);

  group.position.set(x, 0, z);
  scene.add(group);
  addCollider(x, z, w, d);
}

createHouse(-11, -10, 0xf6e58d, 0xeb4d4b);
createHouse(11, -10, 0x7ed6df, 0x22a6b3);
createHouse(-11, 11, 0xffbe76, 0xf0932b);
createHouse(11, 11, 0xbadc58, 0x6ab04c);

function createTree(x, z) {
  const group = new THREE.Group();

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 1.8, 8), new THREE.MeshLambertMaterial({ color: 0x795548 }));
  trunk.position.y = 0.9;
  trunk.castShadow = true;
  group.add(trunk);

  const leafMat = new THREE.MeshLambertMaterial({ color: 0x2e7d32 });
  const leaf1 = new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.2, 8), leafMat);
  leaf1.position.y = 2.6;
  leaf1.castShadow = true;
  group.add(leaf1);

  const leaf2 = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.8, 8), leafMat);
  leaf2.position.y = 3.8;
  leaf2.castShadow = true;
  group.add(leaf2);

  group.position.set(x, 0, z);
  scene.add(group);
}

const treeCoords = [
  [-6, -5], [6, -5], [-6, 5], [6, 5],
  [-16, -3], [16, -3], [-16, 4], [16, 4],
];
for (const [tx, tz] of treeCoords) {
  createTree(tx, tz);
}

// ==================== 6. 電玩店（深紫屋身 + 霓虹招牌 + 旋轉門） ====================
const arcadePos = { x: 0, z: -13 };
const arcadeW = 8;
const arcadeH = 5.5;
const arcadeD = 6;
const arcadeGroup = new THREE.Group();
arcadeGroup.position.set(arcadePos.x, 0, arcadePos.z);
scene.add(arcadeGroup);

const arcadeBody = new THREE.Mesh(
  new THREE.BoxGeometry(arcadeW, arcadeH, arcadeD),
  new THREE.MeshLambertMaterial({ color: 0x3b1a5e })
);
arcadeBody.position.y = arcadeH / 2;
arcadeBody.castShadow = true;
arcadeBody.receiveShadow = true;
arcadeGroup.add(arcadeBody);

const arcadeRoof = new THREE.Mesh(
  new THREE.BoxGeometry(arcadeW + 0.6, 0.5, arcadeD + 0.6),
  new THREE.MeshLambertMaterial({ color: 0x240b36 })
);
arcadeRoof.position.y = arcadeH + 0.25;
arcadeRoof.castShadow = true;
arcadeGroup.add(arcadeRoof);

const doorwayWidth = 1.6;
const doorwayHeight = 2.6;
const doorwayBack = new THREE.Mesh(
  new THREE.PlaneGeometry(doorwayWidth, doorwayHeight),
  new THREE.MeshBasicMaterial({ color: 0x050508 })
);
doorwayBack.position.set(0, doorwayHeight / 2, arcadeD / 2 + 0.02);
arcadeGroup.add(doorwayBack);

const doorPivot = new THREE.Group();
doorPivot.position.set(-doorwayWidth / 2, 0, arcadeD / 2 + 0.06);
arcadeGroup.add(doorPivot);

const arcadeDoor = new THREE.Mesh(
  new THREE.BoxGeometry(doorwayWidth, doorwayHeight, 0.14),
  new THREE.MeshLambertMaterial({ color: 0xff4db8 })
);
arcadeDoor.position.set(doorwayWidth / 2, doorwayHeight / 2, 0);
doorPivot.add(arcadeDoor);

function createSignTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#140826';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#ff4db8';
  ctx.lineWidth = 10;
  ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);

  ctx.fillStyle = '#ff66cc';
  ctx.shadowColor = '#ff1493';
  ctx.shadowBlur = 18;
  ctx.font = 'bold 64px "Microsoft JhengHei", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('GAME 電玩店', canvas.width / 2, canvas.height / 2 + 4);

  return new THREE.CanvasTexture(canvas);
}

const signMesh = new THREE.Mesh(
  new THREE.BoxGeometry(6.4, 2.0, 0.25),
  [
    new THREE.MeshBasicMaterial({ color: 0x240b36 }),
    new THREE.MeshBasicMaterial({ color: 0x240b36 }),
    new THREE.MeshBasicMaterial({ color: 0x240b36 }),
    new THREE.MeshBasicMaterial({ color: 0x240b36 }),
    new THREE.MeshBasicMaterial({ map: createSignTexture() }),
    new THREE.MeshBasicMaterial({ color: 0x240b36 }),
  ]
);
signMesh.position.set(0, arcadeH + 1.5, arcadeD / 2 - 0.1);
arcadeGroup.add(signMesh);

addCollider(arcadePos.x, arcadePos.z, arcadeW, arcadeD);
const doorWorldPos = new THREE.Vector3(arcadePos.x, 0, arcadePos.z + arcadeD / 2);

// ==================== 7. 主角（方塊身體、球頭、圓柱手腳、紅帽） ====================
const player = new THREE.Group();
player.position.set(0, 0, 4);
player.rotation.y = Math.PI;
scene.add(player);

const pBody = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.0, 0.5), new THREE.MeshLambertMaterial({ color: 0x3498db }));
pBody.position.y = 1.25;
pBody.castShadow = true;
player.add(pBody);

const pHead = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 16), new THREE.MeshLambertMaterial({ color: 0xfad7a0 }));
pHead.position.y = 2.15;
pHead.castShadow = true;
player.add(pHead);

const hatMat = new THREE.MeshLambertMaterial({ color: 0xe74c3c });
const hatCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.4, 0.28, 16), hatMat);
hatCrown.position.y = 2.48;
hatCrown.castShadow = true;
player.add(hatCrown);

const hatBrim = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 0.55), hatMat);
hatBrim.position.set(0, 2.38, 0.22);
player.add(hatBrim);

function makeLimb(parent, color, len, rad, x, y) {
  const pivot = new THREE.Group();
  pivot.position.set(x, y, 0);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, len, 10), new THREE.MeshLambertMaterial({ color }));
  mesh.position.y = -len / 2;
  mesh.castShadow = true;
  pivot.add(mesh);
  parent.add(pivot);
  return pivot;
}

const leftArm = makeLimb(player, 0x3498db, 0.75, 0.14, -0.56, 1.68);
const rightArm = makeLimb(player, 0x3498db, 0.75, 0.14, 0.56, 1.68);
const leftLeg = makeLimb(player, 0x2c3e50, 0.78, 0.16, -0.22, 0.78);
const rightLeg = makeLimb(player, 0x2c3e50, 0.78, 0.16, 0.22, 0.78);

// ==================== 8. 動物（貓、狗、兔子）與走路 NPC ====================
const animals = [];
const npcs = [];

function spawnCat(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.32, 0.24), new THREE.MeshLambertMaterial({ color: 0xe67e22 }));
  b.position.y = 0.25;
  b.castShadow = true;
  g.add(b);

  const h = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), new THREE.MeshLambertMaterial({ color: 0xe67e22 }));
  h.position.set(0.24, 0.42, 0);
  h.castShadow = true;
  g.add(h);

  const earMat = new THREE.MeshLambertMaterial({ color: 0xd35400 });
  const e1 = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.12, 4), earMat);
  e1.position.set(0.22, 0.58, -0.07);
  g.add(e1);
  const e2 = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.12, 4), earMat);
  e2.position.set(0.22, 0.58, 0.07);
  g.add(e2);

  const tailPivot = new THREE.Group();
  tailPivot.position.set(-0.22, 0.36, 0);
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.32), new THREE.MeshLambertMaterial({ color: 0xe67e22 }));
  tail.position.y = 0.16;
  tail.rotation.z = -0.6;
  tailPivot.add(tail);
  g.add(tailPivot);

  scene.add(g);
  animals.push({ mesh: g, type: 'cat', speed: 1.4, timer: 0, dirX: 1, dirZ: 0, tail: tailPivot });
}

function spawnDog(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.4, 0.3), new THREE.MeshLambertMaterial({ color: 0xf5f5dc }));
  b.position.y = 0.32;
  b.castShadow = true;
  g.add(b);

  const brownMat = new THREE.MeshLambertMaterial({ color: 0x6e473b });
  const spot = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.15, 0.32), brownMat);
  spot.position.set(-0.05, 0.42, 0);
  g.add(spot);

  const h = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.3), new THREE.MeshLambertMaterial({ color: 0xf5f5dc }));
  h.position.set(0.35, 0.55, 0);
  h.castShadow = true;
  g.add(h);

  const e1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.1), brownMat);
  e1.position.set(0.35, 0.5, -0.16);
  g.add(e1);
  const e2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.1), brownMat);
  e2.position.set(0.35, 0.5, 0.16);
  g.add(e2);

  const tailPivot = new THREE.Group();
  tailPivot.position.set(-0.3, 0.42, 0);
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.32), brownMat);
  tail.position.y = 0.16;
  tail.rotation.z = -0.5;
  tailPivot.add(tail);
  g.add(tailPivot);

  scene.add(g);
  animals.push({ mesh: g, type: 'dog', speed: 1.8, timer: 0, dirX: 1, dirZ: 0, tail: tailPivot });
}

function spawnRabbit(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const whiteMat = new THREE.MeshLambertMaterial({ color: 0xfafafa });

  const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), whiteMat);
  b.scale.set(1.4, 1, 1);
  b.position.y = 0.22;
  b.castShadow = true;
  g.add(b);

  const h = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 12), whiteMat);
  h.position.set(0.22, 0.36, 0);
  h.castShadow = true;
  g.add(h);

  const earMat = new THREE.MeshLambertMaterial({ color: 0xffe4e1 });
  const e1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.26, 0.08), earMat);
  e1.position.set(0.18, 0.54, -0.06);
  e1.rotation.z = -0.15;
  g.add(e1);
  const e2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.26, 0.08), earMat);
  e2.position.set(0.18, 0.54, 0.06);
  e2.rotation.z = -0.15;
  g.add(e2);

  const tail = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), whiteMat);
  tail.position.set(-0.3, 0.24, 0);
  g.add(tail);

  scene.add(g);
  animals.push({ mesh: g, type: 'rabbit', speed: 2.2, timer: 0, dirX: 1, dirZ: 0, jump: Math.random() * 10 });
}

spawnCat(-5, 6);
spawnDog(4, -4);
spawnRabbit(-8, -6);
spawnRabbit(8, 7);

function spawnNPC(x, z, shirtColor, pantsColor, hairColor) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);

  const b = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.95, 0.45), new THREE.MeshLambertMaterial({ color: shirtColor }));
  b.position.y = 1.18;
  b.castShadow = true;
  g.add(b);

  const h = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 12), new THREE.MeshLambertMaterial({ color: 0xfad7a0 }));
  h.position.y = 2.0;
  h.castShadow = true;
  g.add(h);

  const hair = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.18, 0.44), new THREE.MeshLambertMaterial({ color: hairColor }));
  hair.position.y = 2.24;
  g.add(hair);

  const armL = makeLimb(g, shirtColor, 0.68, 0.13, -0.5, 1.58);
  const armR = makeLimb(g, shirtColor, 0.68, 0.13, 0.5, 1.58);
  const legL = makeLimb(g, pantsColor, 0.72, 0.14, -0.2, 0.72);
  const legR = makeLimb(g, pantsColor, 0.72, 0.14, 0.2, 0.72);

  scene.add(g);
  npcs.push({
    mesh: g,
    armL, armR, legL, legR,
    walkTime: Math.random() * 20,
    speed: 2.0 + Math.random() * 1.2,
    timer: 0,
    dirX: 1,
    dirZ: 0,
  });
}

spawnNPC(-8, 3, 0x2ecc71, 0x2c3e50, 0xd35400);
spawnNPC(6, 2, 0x9b59b6, 0x34495e, 0xf1c40f);
spawnNPC(-12, -7, 0xe67e22, 0x7f8c8d, 0x2c3e50);
spawnNPC(10, -5, 0x1abc9c, 0x2c3e50, 0x8e44ad);

// ==================== 9. 鍵盤與手機觸控控制 ====================
const keys = { up: false, down: false, left: false, right: false };

window.addEventListener('keydown', (e) => {
  if (e.code === 'ArrowUp' || e.code === 'KeyW') keys.up = true;
  if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.down = true;
  if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = true;
  if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;
  if (e.code === 'KeyE') tryEnterArcade();
});

window.addEventListener('keyup', (e) => {
  if (e.code === 'ArrowUp' || e.code === 'KeyW') keys.up = false;
  if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.down = false;
  if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
  if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
});

function bindTouchBtn(id, keyName) {
  const btn = document.getElementById(id);
  const onDown = (e) => { e.preventDefault(); keys[keyName] = true; btn.classList.add('active'); };
  const onUp = (e) => { e.preventDefault(); keys[keyName] = false; btn.classList.remove('active'); };
  btn.addEventListener('pointerdown', onDown);
  btn.addEventListener('pointerup', onUp);
  btn.addEventListener('pointerleave', onUp);
  btn.addEventListener('pointercancel', onUp);
}

bindTouchBtn('btn-up', 'up');
bindTouchBtn('btn-down', 'down');
bindTouchBtn('btn-left', 'left');
bindTouchBtn('btn-right', 'right');

document.getElementById('btn-action').addEventListener('pointerdown', (e) => {
  e.preventDefault();
  tryEnterArcade();
});

// ==================== 10. 遊戲狀態與 p5.js iframe 溝通 ====================
let gameState = 'explore'; // 'explore' | 'entering' | 'inGame' | 'exiting'
let stateTimer = 0;
let doorAngle = 0;
let targetDoorAngle = 0;
let playerWalkTime = 0;
let bannerTimer = 0;

function isNearDoor() {
  return player.position.distanceTo(doorWorldPos) <= 2.3;
}

function tryEnterArcade() {
  if (gameState !== 'explore' || !isNearDoor()) return;
  gameState = 'entering';
  stateTimer = 0;
  targetDoorAngle = -Math.PI * 0.65;
  promptEl.style.display = 'none';
  player.position.set(doorWorldPos.x, 0, doorWorldPos.z + 1.2);
  player.rotation.y = Math.PI;
}

function openGameIframe() {
  gameState = 'inGame';
  gameFrame.style.display = 'block';
  gameFrame.src = './game/index.html';
  gameFrame.onload = () => {
    gameFrame.contentWindow?.focus();
  };
}

window.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.type !== 'game-cleared') return;

  const score = data.score ?? 0;
  gameFrame.style.display = 'none';
  gameFrame.src = 'about:blank';

  bannerEl.textContent = `闖關完成！得分 ${score} / 3`;
  bannerEl.style.display = 'block';
  bannerTimer = 5.0;

  gameState = 'exiting';
  stateTimer = 0;
  fadeEl.style.opacity = '0';
  doorAngle = -Math.PI * 0.65;
  targetDoorAngle = -Math.PI * 0.65;
  player.position.set(doorWorldPos.x, 0, doorWorldPos.z - 0.5);
  player.rotation.y = 0;
});

// ==================== 11. 主動畫迴圈 ====================
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.getElapsedTime();

  doorAngle += (targetDoorAngle - doorAngle) * Math.min(1, dt * 8);
  doorPivot.rotation.y = doorAngle;

  if (bannerTimer > 0) {
    bannerTimer -= dt;
    if (bannerTimer <= 0) {
      bannerEl.style.display = 'none';
    }
  }

  for (const a of animals) {
    a.timer -= dt;
    if (a.timer <= 0) {
      const ang = Math.random() * Math.PI * 2;
      a.dirX = Math.cos(ang);
      a.dirZ = Math.sin(ang);
      a.timer = 2.0 + Math.random() * 3.5;
    }
    const nx = a.mesh.position.x + a.dirX * a.speed * dt;
    const nz = a.mesh.position.z + a.dirZ * a.speed * dt;
    if (Math.abs(nx) < TOWN_HALF - 1 && Math.abs(nz) < TOWN_HALF - 1 && !isColliding(nx, nz, 0.35)) {
      a.mesh.position.x = nx;
      a.mesh.position.z = nz;
      a.mesh.rotation.y = Math.atan2(a.dirX, a.dirZ);
    } else {
      a.timer = 0;
    }
    if (a.type === 'cat' || a.type === 'dog') {
      a.tail.rotation.y = Math.sin(elapsed * 12) * 0.45;
    } else if (a.type === 'rabbit') {
      a.jump += dt * 14;
      a.mesh.position.y = Math.max(0, Math.sin(a.jump) * 0.3);
    }
  }

  for (const n of npcs) {
    n.timer -= dt;
    if (n.timer <= 0) {
      const ang = Math.random() * Math.PI * 2;
      n.dirX = Math.cos(ang);
      n.dirZ = Math.sin(ang);
      n.timer = 2.5 + Math.random() * 4.0;
    }
    const nx = n.mesh.position.x + n.dirX * n.speed * dt;
    const nz = n.mesh.position.z + n.dirZ * n.speed * dt;
    if (Math.abs(nx) < TOWN_HALF - 1 && Math.abs(nz) < TOWN_HALF - 1 && !isColliding(nx, nz, 0.4)) {
      n.mesh.position.x = nx;
      n.mesh.position.z = nz;
      n.mesh.rotation.y = Math.atan2(n.dirX, n.dirZ);

      n.walkTime += dt * 8;
      const sw = Math.sin(n.walkTime) * 0.6;
      n.armL.rotation.x = sw;
      n.armR.rotation.x = -sw;
      n.legL.rotation.x = -sw;
      n.legR.rotation.x = sw;
    } else {
      n.timer = 0;
    }
  }

  if (gameState === 'explore') {
    const turnSpeed = 2.6;
    if (keys.left) player.rotation.y += turnSpeed * dt;
    if (keys.right) player.rotation.y -= turnSpeed * dt;

    let moveDir = 0;
    if (keys.up) moveDir += 1;
    if (keys.down) moveDir -= 1;

    if (moveDir !== 0) {
      const moveSpeed = 5.5;
      const fx = Math.sin(player.rotation.y);
      const fz = Math.cos(player.rotation.y);
      const nextX = player.position.x + fx * moveDir * moveSpeed * dt;
      const nextZ = player.position.z + fz * moveDir * moveSpeed * dt;

      const clampedX = Math.max(-TOWN_HALF + 0.8, Math.min(TOWN_HALF - 0.8, nextX));
      const clampedZ = Math.max(-TOWN_HALF + 0.8, Math.min(TOWN_HALF - 0.8, nextZ));

      if (!isColliding(clampedX, player.position.z)) {
        player.position.x = clampedX;
      }
      if (!isColliding(player.position.x, clampedZ)) {
        player.position.z = clampedZ;
      }

      playerWalkTime += dt * 10;
      const swing = Math.sin(playerWalkTime) * 0.65;
      leftArm.rotation.x = swing;
      rightArm.rotation.x = -swing;
      leftLeg.rotation.x = -swing;
      rightLeg.rotation.x = swing;
    } else {
      leftArm.rotation.x *= 0.8;
      rightArm.rotation.x *= 0.8;
      leftLeg.rotation.x *= 0.8;
      rightLeg.rotation.x *= 0.8;
    }

    promptEl.style.display = isNearDoor() ? 'block' : 'none';
  } else if (gameState === 'entering') {
    stateTimer += dt;
    if (stateTimer > 0.4 && stateTimer <= 1.3) {
      player.position.z -= 2.4 * dt;
      playerWalkTime += dt * 10;
      const swing = Math.sin(playerWalkTime) * 0.6;
      leftArm.rotation.x = swing;
      rightArm.rotation.x = -swing;
      leftLeg.rotation.x = -swing;
      rightLeg.rotation.x = swing;
    }
    if (stateTimer > 0.8) {
      fadeEl.style.opacity = '1';
    }
    if (stateTimer > 1.4) {
      openGameIframe();
    }
  } else if (gameState === 'exiting') {
    stateTimer += dt;
    if (stateTimer <= 0.9) {
      player.position.z += 3.8 * dt;
      playerWalkTime += dt * 12;
      const swing = Math.sin(playerWalkTime) * 0.7;
      leftArm.rotation.x = swing;
      rightArm.rotation.x = -swing;
      leftLeg.rotation.x = -swing;
      rightLeg.rotation.x = swing;
    } else if (stateTimer <= 1.6) {
      const jumpT = (stateTimer - 0.9) / 0.7;
      player.position.y = Math.sin(jumpT * Math.PI) * 1.3;
      leftArm.rotation.x = -Math.PI * 0.85;
      rightArm.rotation.x = -Math.PI * 0.85;
      leftLeg.rotation.x = 0;
      rightLeg.rotation.x = 0;
    } else {
      player.position.y = 0;
      leftArm.rotation.x = 0;
      rightArm.rotation.x = 0;
      targetDoorAngle = 0;
      gameState = 'explore';
    }
  }

  const backOffset = new THREE.Vector3(
    -Math.sin(player.rotation.y) * 7.5,
    4.5,
    -Math.cos(player.rotation.y) * 7.5
  );
  const desiredCamPos = player.position.clone().add(backOffset);
  camera.position.lerp(desiredCamPos, Math.min(1, dt * 6));
  camera.lookAt(player.position.x, player.position.y + 1.5, player.position.z);

  renderer.render(scene, camera);
}

animate();
