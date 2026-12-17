---
title: 程式設計與實習（一）：小鎮電玩店（三小時實作）　作業筆記

---


# 程式設計與實習（一）：小鎮電玩店（三小時實作）　作業筆記

:::info
🌐 **作品網站（可直接執行）**：https://0220alisa-sketch.github.io/arcade-town/
📦 **程式碼壓縮檔下載**：https://0220alisa-sketch.github.io/arcade-town/%E7%B9%B3%E4%BA%A4/%E5%B0%8F%E9%8E%AE%E9%9B%BB%E7%8E%A9%E5%BA%97_20261217/%E5%B0%8F%E9%8E%AE%E9%9B%BB%E7%8E%A9%E5%BA%97_20261217_%E7%A8%8B%E5%BC%8F%E7%A2%BC.zip
💻 **GitHub 原始碼**：https://github.com/0220alisa-sketch/arcade-town
📝 **HackMD 筆記**：https://hackmd.io/@Qian22222/ryZjkGWW7x
:::

## 詢問AI_1

> 需求卡｜結果：成功｜2026/12/17 14:31:22

:::success
```tex!
【角色】你是熟悉 three.js 和網頁遊戲的程式老師，請用大一同學聽得懂的話說明你做了什麼
【本專案需求書】
1. 用 three.js 做一塊 3D 小鎮街區：有道路、至少 3 棟房子和一些樹，其中一棟是「電玩店」，招牌要看得出是電玩店。
2. 主角可以在小鎮裡走動，走路時手腳會擺動，相機跟在主角後面；主角不能穿過房子，也不能走出小鎮。
3. 主角靠近電玩店門口時，畫面提示可以開門；開門時門要真的轉開，主角再走進去。
4. 進到店裡後，畫面換成 game 資料夾的 p5.js 電動玩具遊戲（角色闖關測驗）。
5. 在遊戲裡答完三位關主的題目、走到遊戲最右邊的「出口」，就回到 three.js 小鎮。
6. 回到小鎮時，主角從電玩店的門跑出來，畫面上顯示闖關完成和得分。
7. 手機上也能玩：要有方向按鈕和開門按鈕。
8. 每段程式都有中文註解，最後放上 GitHub Pages。
【目標】依照本專案需求書，做出一個 3D 小鎮網頁：主角可以走進電玩店玩 p5.js 遊戲，闖關完成後從店裡跑出來
【使用對象】大一同學與老師，用電腦（鍵盤）和手機（觸控）試玩
【內容】40×40 草地、十字道路、4 棟顏色不同的房子（方塊加四角錐屋頂）、8 棵樹；電玩店是深紫色大房子，屋頂招牌用 CanvasTexture 寫「GAME 電玩店」（霓虹粉紅字）；主角用方塊身體、球形頭、圓柱手腳組成，戴紅色帽子；遊戲在 game/index.html
【版面】網頁全螢幕；相機在主角後上方跟隨；提示文字在畫面下方中央；遊戲用全螢幕 iframe 蓋在 3D 畫面上；過關橫幅在畫面上方中央；手機時左下角放 ↑↓←→ 按鈕、右下角放圓形「E」按鈕，提示文字改放畫面上方
【互動】方向鍵或 WASD 走路和轉彎，碰到房子停住；走到電玩店門口 2 公尺內顯示「按 E 開門」；
按 E：門繞著門邊轉開 → 主角自動走進門裡、畫面變黑 → 顯示 game/index.html（載入後讓遊戲取得鍵盤焦點）；
遊戲走到出口時會送出 postMessage 訊息 { type: "game-cleared", score }：收到後關掉遊戲，主角從門裡往外跑、跳一下舉起雙手，上方跳出「闖關完成！得分 n / 3」，然後門關上、可以繼續走
【限制】three.js 用 lib/three.module.js（在 index.html 用 importmap 設定 "three"），不要用 CDN，也不要載入外部模型、圖片或字型；3D 物件全部用 three.js 內建幾何組合；game 資料夾不要修改；請給我完整的檔案內容並註明檔名，每一段程式都加中文註解
【驗收條件】
1. 當我開啟網頁，應該看到小鎮、電玩店招牌和主角
2. 當我按住 ↑，應該看到主角往前走、手腳擺動，撞到房子會停住
3. 當我走到電玩店門口按 E，應該看到門轉開、主角走進去，接著出現 p5.js 遊戲
4. 當我在遊戲裡答完題、走到出口，應該看到回到小鎮、主角從門裡跑出來，上方顯示得分
5. 當我用 F12 切換成手機模式，應該看到方向按鈕和 E 按鈕可以用

【回覆方式】
請提供修改後「完整」的檔案內容（不要只給片段），並註明檔名；最後用繁體中文三行以內說明你改了什麼。
```
:::

## 詢問後_程式碼_1
::::spoiler 按下顯示_程式碼_1
:::info
**index.html**
```html=
<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <!-- 讓手機版面正確縮放，並禁止雙擊放大 -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>3D 小鎮與電玩店冒險</title>

  <!-- 設定 importmap：告訴瀏覽器 "three" 指向本地的 lib/three.module.js，不使用 CDN -->
  <script type="importmap">
    {
      "imports": {
        "three": "./lib/three.module.js"
      }
    }
  </script>

  <style>
    /* 讓網頁全螢幕顯示，移除預設邊距與捲軸 */
    * {
      box-sizing: border-box;
      user-select: none;
      -webkit-user-select: none;
    }
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background-color: #87ceeb; /* 天空藍底色 */
      font-family: "Microsoft JhengHei", "PingFang TC", sans-serif;
    }

    /* 3D 畫布填滿整個視窗 */
    #canvas-container {
      width: 100%;
      height: 100%;
      position: fixed;
      top: 0;
      left: 0;
      z-index: 1;
    }

    /* 提示文字：電腦版放在畫面下方中央 */
    #prompt {
      position: fixed;
      bottom: 36px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(20, 20, 35, 0.85);
      color: #fff;
      padding: 12px 24px;
      border-radius: 999px;
      font-size: 18px;
      font-weight: bold;
      letter-spacing: 1px;
      border: 2px solid #ff4db8;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4);
      z-index: 10;
      display: none; /* 靠近電玩店門口才顯示 */
      white-space: nowrap;
    }

    /* 過關橫幅：顯示在畫面上方中央 */
    #banner {
      position: fixed;
      top: 24px;
      left: 50%;
      transform: translateX(-50%);
      background: linear-gradient(135deg, #6a0dad, #ff1493);
      color: #fff;
      padding: 14px 32px;
      border-radius: 16px;
      font-size: 22px;
      font-weight: bold;
      border: 3px solid #ffe066;
      box-shadow: 0 6px 24px rgba(0, 0, 0, 0.45);
      z-index: 20;
      display: none;
      white-space: nowrap;
    }

    /* 進店與出店的黑色轉場遮罩 */
    #fade-overlay {
      position: fixed;
      inset: 0;
      background: #000;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.5s ease;
      z-index: 30;
    }

    /* p5.js 遊戲的全螢幕 iframe */
    #game-frame {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      border: none;
      display: none; /* 進店後才顯示 */
      z-index: 40;
      background: #000;
    }

    /* 手機虛擬按鍵容器（預設隱藏，手機或觸控螢幕才顯示） */
    #mobile-controls {
      display: none;
      position: fixed;
      inset: 0;
      pointer-events: none; /* 讓中間區域可以穿透 */
      z-index: 15;
    }

    /* 左下角方向鍵區域 */
    #dpad {
      position: fixed;
      left: 20px;
      bottom: 24px;
      width: 160px;
      height: 160px;
      pointer-events: auto;
      touch-action: none;
    }
    .dir-btn {
      position: absolute;
      width: 52px;
      height: 52px;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.35);
      border: 2px solid rgba(255, 255, 255, 0.75);
      color: #fff;
      font-size: 22px;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.3);
      backdrop-filter: blur(4px);
    }
    .dir-btn:active, .dir-btn.active {
      background: rgba(255, 77, 184, 0.75);
    }
    #btn-up    { top: 0;    left: 54px; }
    #btn-down  { bottom: 0; left: 54px; }
    #btn-left  { top: 54px; left: 0;    }
    #btn-right { top: 54px; right: 0;   }

    /* 右下角圓形「E」按鈕 */
    #btn-action {
      position: fixed;
      right: 28px;
      bottom: 52px;
      width: 72px;
      height: 72px;
      border-radius: 50%;
      background: rgba(255, 77, 184, 0.75);
      border: 3px solid #fff;
      color: #fff;
      font-size: 28px;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: auto;
      touch-action: none;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.4);
    }
    #btn-action:active {
      transform: scale(0.92);
      background: rgba(255, 20, 147, 0.95);
    }

    /* 手機版面（螢幕寬度小於 820px 或觸控裝置）調整 */
    @media (max-width: 820px), (pointer: coarse) {
      #mobile-controls {
        display: block;
      }
      /* 手機時提示文字改放在畫面上方，避免被按鈕擋住 */
      #prompt {
        bottom: auto;
        top: 20px;
        font-size: 16px;
        padding: 10px 20px;
      }
    }
  </style>
</head>
<body>
  <!-- 3D 畫面容器 -->
  <div id="canvas-container"></div>

  <!-- 互動提示文字 -->
  <div id="prompt">按 E 開門</div>

  <!-- 闖關完成橫幅 -->
  <div id="banner">闖關完成！得分 0 / 3</div>

  <!-- 轉場黑幕 -->
  <div id="fade-overlay"></div>

  <!-- p5.js 遊戲 iframe（進店時載入 game/index.html） -->
  <iframe id="game-frame" title="電玩店遊戲"></iframe>

  <!-- 手機虛擬按鍵 -->
  <div id="mobile-controls">
    <div id="dpad">
      <div id="btn-up" class="dir-btn">↑</div>
      <div id="btn-down" class="dir-btn">↓</div>
      <div id="btn-left" class="dir-btn">←</div>
      <div id="btn-right" class="dir-btn">→</div>
    </div>
    <div id="btn-action">E</div>
  </div>

  <script type="module">
    import * as THREE from 'three';

    // ==================== 1. 取得網頁元素 ====================
    const container = document.getElementById('canvas-container');
    const promptEl = document.getElementById('prompt');
    const bannerEl = document.getElementById('banner');
    const fadeEl = document.getElementById('fade-overlay');
    const gameFrame = document.getElementById('game-frame');

    // ==================== 2. 建立場景、相機與渲染器 ====================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb); // 天空藍背景
    scene.fog = new THREE.Fog(0x87ceeb, 30, 85); // 加上淡淡的霧氣讓遠景更自然

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      150
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true; // 開啟陰影
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 視窗大小改變時自動調整畫面
    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // ==================== 3. 加入燈光 ====================
    // 半球光讓天空與地面有自然反光
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x446633, 0.7);
    scene.add(hemiLight);

    // 太陽光（平行光）並開啟陰影
    const dirLight = new THREE.DirectionalLight(0xfff8e7, 0.9);
    dirLight.position.set(18, 28, 16);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(2048, 2048);
    dirLight.shadow.camera.near = 5;
    dirLight.shadow.camera.far = 70;
    const s = 24;
    dirLight.shadow.camera.left = -s;
    dirLight.shadow.camera.right = s;
    dirLight.shadow.camera.top = s;
    dirLight.shadow.camera.bottom = -s;
    scene.add(dirLight);

    // ==================== 4. 建立 40x40 草地與十字道路 ====================
    const TOWN_HALF = 20; // 小鎮邊界 ±20（總寬 40x40）

    const grass = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.MeshLambertMaterial({ color: 0x6ab04c })
    );
    grass.rotation.x = -Math.PI / 2;
    grass.receiveShadow = true;
    scene.add(grass);

    // 十字道路（南北向 + 東西向）
    const roadMat = new THREE.MeshLambertMaterial({ color: 0x535c68 });
    const roadNS = new THREE.Mesh(new THREE.PlaneGeometry(5, 40), roadMat);
    roadNS.rotation.x = -Math.PI / 2;
    roadNS.position.y = 0.02; // 稍微抬高避免與草地破圖重疊
    roadNS.receiveShadow = true;
    scene.add(roadNS);

    const roadEW = new THREE.Mesh(new THREE.PlaneGeometry(40, 5), roadMat);
    roadEW.rotation.x = -Math.PI / 2;
    roadEW.position.y = 0.025;
    roadEW.receiveShadow = true;
    scene.add(roadEW);

    // ==================== 5. 碰撞箱管理（防止穿牆） ====================
    const colliders = []; // 存放所有建築物的矩形範圍 { minX, maxX, minZ, maxZ }

    function addCollider(cx, cz, width, depth) {
      colliders.push({
        minX: cx - width / 2,
        maxX: cx + width / 2,
        minZ: cz - depth / 2,
        maxZ: cz + depth / 2,
      });
    }

    // 檢查座標 (x, z) 加上角色半徑 r 是否撞到任何建築物
    function isColliding(x, z, r = 0.45) {
      for (const box of colliders) {
        if (
          x + r > box.minX &&
          x - r < box.maxX &&
          z + r > box.minZ &&
          z - r < box.maxZ
        ) {
          return true;
        }
      }
      return false;
    }

    // ==================== 6. 建立 4 棟一般房子（方塊 + 四角錐屋頂） ====================
    function createHouse(x, z, wallColor, roofColor) {
      const group = new THREE.Group();
      const w = 5, h = 3.5, d = 5;

      // 房子主體
      const wall = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshLambertMaterial({ color: wallColor })
      );
      wall.position.y = h / 2;
      wall.castShadow = true;
      wall.receiveShadow = true;
      group.add(wall);

      // 四角錐屋頂（ConeGeometry 設為 4 個邊）
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(4.2, 2.5, 4),
        new THREE.MeshLambertMaterial({ color: roofColor })
      );
      roof.position.y = h + 1.25;
      roof.rotation.y = Math.PI / 4; // 轉 45 度對齊方塊四邊
      roof.castShadow = true;
      group.add(roof);

      // 裝飾用的小門
      const door = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 1.8, 0.1),
        new THREE.MeshLambertMaterial({ color: 0x5d4037 })
      );
      door.position.set(0, 0.9, d / 2 + 0.05);
      group.add(door);

      group.position.set(x, 0, z);
      scene.add(group);

      addCollider(x, z, w, d);
    }

    // 在小鎮各角落放置 4 棟不同顏色的房子
    createHouse(-11, -10, 0xf6e58d, 0xeb4d4b); // 黃牆紅頂
    createHouse(11, -10, 0x7ed6df, 0x22a6b3);  // 淺藍牆深藍頂
    createHouse(-11, 11, 0xffbe76, 0xf0932b);  // 橘黃牆深橘頂
    createHouse(11, 11, 0xbadc58, 0x6ab04c);   // 淺綠牆深綠頂

    // ==================== 7. 建立 8 棵樹 ====================
    function createTree(x, z) {
      const group = new THREE.Group();

      // 樹幹（圓柱）
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.36, 1.8, 8),
        new THREE.MeshLambertMaterial({ color: 0x795548 })
      );
      trunk.position.y = 0.9;
      trunk.castShadow = true;
      group.add(trunk);

      // 樹葉（兩層圓錐）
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

    const treePositions = [
      [-6, -5], [6, -5], [-6, 5], [6, 5],
      [-16, -3], [16, -3], [-16, 4], [16, 4],
    ];
    treePositions.forEach(([x, z]) => createTree(x, z));

    // ==================== 8. 建立電玩店（深紫色大房子 + 霓虹招牌 + 可轉開的門） ====================
    const arcadePos = { x: 0, z: -13 }; // 電玩店放在北邊道路盡頭
    const arcadeW = 8, arcadeH = 5.5, arcadeD = 6;
    const arcadeGroup = new THREE.Group();
    arcadeGroup.position.set(arcadePos.x, 0, arcadePos.z);
    scene.add(arcadeGroup);

    // 主體牆壁
    const arcadeBody = new THREE.Mesh(
      new THREE.BoxGeometry(arcadeW, arcadeH, arcadeD),
      new THREE.MeshLambertMaterial({ color: 0x3b1a5e }) // 深紫色
    );
    arcadeBody.position.y = arcadeH / 2;
    arcadeBody.castShadow = true;
    arcadeBody.receiveShadow = true;
    arcadeGroup.add(arcadeBody);

    // 電玩店屋頂裝飾
    const arcadeRoof = new THREE.Mesh(
      new THREE.BoxGeometry(arcadeW + 0.6, 0.5, arcadeD + 0.6),
      new THREE.MeshLambertMaterial({ color: 0x240b36 })
    );
    arcadeRoof.position.y = arcadeH + 0.25;
    arcadeRoof.castShadow = true;
    arcadeGroup.add(arcadeRoof);

    // 黑色門洞背景（門轉開後會看到黑黑的店內入口）
    const doorwayWidth = 1.6;
    const doorwayHeight = 2.6;
    const doorwayBack = new THREE.Mesh(
      new THREE.PlaneGeometry(doorwayWidth, doorwayHeight),
      new THREE.MeshBasicMaterial({ color: 0x050508 })
    );
    doorwayBack.position.set(0, doorwayHeight / 2, arcadeD / 2 + 0.02);
    arcadeGroup.add(doorwayBack);

    // 建立繞著左邊門框旋轉的「門軸 (Pivot)」
    const doorPivot = new THREE.Group();
    doorPivot.position.set(-doorwayWidth / 2, 0, arcadeD / 2 + 0.06);
    arcadeGroup.add(doorPivot);

    const arcadeDoor = new THREE.Mesh(
      new THREE.BoxGeometry(doorwayWidth, doorwayHeight, 0.14),
      new THREE.MeshLambertMaterial({ color: 0xff4db8 }) // 亮粉紫門板
    );
    // 讓門板中心偏移半個門寬，這樣轉動 doorPivot 就會繞著門邊開門
    arcadeDoor.position.set(doorwayWidth / 2, doorwayHeight / 2, 0);
    doorPivot.add(arcadeDoor);

    // 用 CanvasTexture 畫出「GAME 電玩店」霓虹粉紅字招牌
    function createArcadeSignTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 160;
      const ctx = canvas.getContext('2d');

      // 深色底板
      ctx.fillStyle = '#140826';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 霓虹外框
      ctx.strokeStyle = '#ff4db8';
      ctx.lineWidth = 10;
      ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);

      // 發光霓虹文字
      ctx.fillStyle = '#ff66cc';
      ctx.shadowColor = '#ff1493';
      ctx.shadowBlur = 18;
      ctx.font = 'bold 64px "Microsoft JhengHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('GAME 電玩店', canvas.width / 2, canvas.height / 2 + 4);

      const texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;
      return texture;
    }

    const signMesh = new THREE.Mesh(
      new THREE.BoxGeometry(6.4, 2.0, 0.25),
      [
        new THREE.MeshBasicMaterial({ color: 0x240b36 }), // 右
        new THREE.MeshBasicMaterial({ color: 0x240b36 }), // 左
        new THREE.MeshBasicMaterial({ color: 0x240b36 }), // 上
        new THREE.MeshBasicMaterial({ color: 0x240b36 }), // 下
        new THREE.MeshBasicMaterial({ map: createArcadeSignTexture() }), // 前面
        new THREE.MeshBasicMaterial({ color: 0x240b36 }), // 後
      ]
    );
    signMesh.position.set(0, arcadeH + 1.5, arcadeD / 2 - 0.1);
    arcadeGroup.add(signMesh);

    // 註冊電玩店的碰撞範圍
    addCollider(arcadePos.x, arcadePos.z, arcadeW, arcadeD);

    // 門口前方的感應點座標（世界座標）
    const doorWorldPos = new THREE.Vector3(arcadePos.x, 0, arcadePos.z + arcadeD / 2);

    // ==================== 9. 建立主角（方塊身體、球頭、圓柱手腳、紅帽） ====================
    const player = new THREE.Group();
    // 起始位置放在馬路中央，面向北方的電玩店（Math.PI 代表朝 -Z 方向）
    player.position.set(0, 0, 4);
    player.rotation.y = Math.PI;
    scene.add(player);

    // 身體（方塊）
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 1.0, 0.5),
      new THREE.MeshLambertMaterial({ color: 0x3498db }) // 藍色上衣
    );
    body.position.y = 1.25;
    body.castShadow = true;
    player.add(body);

    // 頭（球形）
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.38, 16, 16),
      new THREE.MeshLambertMaterial({ color: 0xfad7a0 }) // 膚色
    );
    head.position.y = 2.15;
    head.castShadow = true;
    player.add(head);

    // 紅帽子（帽冠 + 帽沿）
    const hatMat = new THREE.MeshLambertMaterial({ color: 0xe74c3c });
    const hatCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.4, 0.28, 16), hatMat);
    hatCrown.position.y = 2.48;
    hatCrown.castShadow = true;
    player.add(hatCrown);

    const hatBrim = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 0.55), hatMat);
    hatBrim.position.set(0, 2.38, 0.22); // 帽沿朝向角色前方 (+Z)
    player.add(hatBrim);

    // 建立手腳的 helper（把旋轉中心放在肩膀或臀部）
    function createLimb(color, length, radius, x, y) {
      const pivot = new THREE.Group();
      pivot.position.set(x, y, 0);
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius, length, 10),
        new THREE.MeshLambertMaterial({ color })
      );
      mesh.position.y = -length / 2;
      mesh.castShadow = true;
      pivot.add(mesh);
      player.add(pivot);
      return pivot;
    }

    const leftArm  = createLimb(0x3498db, 0.75, 0.14, -0.56, 1.68);
    const rightArm = createLimb(0x3498db, 0.75, 0.14,  0.56, 1.68);
    const leftLeg  = createLimb(0x2c3e50, 0.78, 0.16, -0.22, 0.78);
    const rightLeg = createLimb(0x2c3e50, 0.78, 0.16,  0.22, 0.78);

    // ==================== 10. 鍵盤與手機觸控輸入 ====================
    const keys = {
      up: false,
      down: false,
      left: false,
      right: false,
    };

    window.addEventListener('keydown', (e) => {
      const code = e.code;
      if (code === 'ArrowUp' || code === 'KeyW') keys.up = true;
      if (code === 'ArrowDown' || code === 'KeyS') keys.down = true;
      if (code === 'ArrowLeft' || code === 'KeyA') keys.left = true;
      if (code === 'ArrowRight' || code === 'KeyD') keys.right = true;
      if (code === 'KeyE') tryEnterArcade();
    });

    window.addEventListener('keyup', (e) => {
      const code = e.code;
      if (code === 'ArrowUp' || code === 'KeyW') keys.up = false;
      if (code === 'ArrowDown' || code === 'KeyS') keys.down = false;
      if (code === 'ArrowLeft' || code === 'KeyA') keys.left = false;
      if (code === 'ArrowRight' || code === 'KeyD') keys.right = false;
    });

    // 綁定手機虛擬方向按鈕
    function bindTouchButton(id, keyName) {
      const btn = document.getElementById(id);
      const start = (e) => { e.preventDefault(); keys[keyName] = true; btn.classList.add('active'); };
      const end = (e) => { e.preventDefault(); keys[keyName] = false; btn.classList.remove('active'); };
      btn.addEventListener('pointerdown', start);
      btn.addEventListener('pointerup', end);
      btn.addEventListener('pointerleave', end);
      btn.addEventListener('pointercancel', end);
    }
    bindTouchButton('btn-up', 'up');
    bindTouchButton('btn-down', 'down');
    bindTouchButton('btn-left', 'left');
    bindTouchButton('btn-right', 'right');

    // 綁定手機「E」按鈕
    document.getElementById('btn-action').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      tryEnterArcade();
    });

    // ==================== 11. 遊戲狀態機（探索 / 進店 / 玩遊戲 / 過關出來） ====================
    // 狀態：'explore' | 'entering' | 'inGame' | 'exiting'
    let state = 'explore';
    let stateTimer = 0;
    let doorAngle = 0;
    let targetDoorAngle = 0;
    let walkTime = 0;
    let bannerTimer = 0;

    // 檢查是否靠近電玩店門口（2 公尺內）
    function isNearDoor() {
      const dist = player.position.distanceTo(doorWorldPos);
      return dist <= 2.3;
    }

    // 嘗試開門進入電玩店
    function tryEnterArcade() {
      if (state !== 'explore' || !isNearDoor()) return;
      state = 'entering';
      stateTimer = 0;
      targetDoorAngle = -Math.PI * 0.65; // 門往外轉開
      promptEl.style.display = 'none';
      // 讓主角對準門洞中央並面向門內 (-Z)
      player.position.set(doorWorldPos.x, 0, doorWorldPos.z + 1.2);
      player.rotation.y = Math.PI;
    }

    // 開啟 p5.js 遊戲 iframe
    function openGameIframe() {
      state = 'inGame';
      gameFrame.style.display = 'block';
      gameFrame.src = './game/index.html';
      gameFrame.onload = () => {
        // 載入後讓遊戲取得鍵盤焦點，方向鍵才能直接控制 p5.js
        gameFrame.contentWindow?.focus();
      };
    }

    // 監聽來自 p5.js 遊戲的 postMessage 通關訊息
    window.addEventListener('message', (event) => {
      const data = event.data;
      if (data && data.type === 'game-cleared') {
        const score = data.score ?? 0;

        // 關閉遊戲 iframe
        gameFrame.style.display = 'none';
        gameFrame.src = 'about:blank';

        // 顯示過關橫幅
        bannerEl.textContent = `闖關完成！得分 ${score} / 3`;
        bannerEl.style.display = 'block';
        bannerTimer = 5.0; // 顯示 5 秒

        // 準備讓主角從門裡往外跑
        state = 'exiting';
        stateTimer = 0;
        fadeEl.style.opacity = '0';
        doorAngle = -Math.PI * 0.65;
        targetDoorAngle = -Math.PI * 0.65;
        player.position.set(doorWorldPos.x, 0, doorWorldPos.z - 0.5);
        player.rotation.y = 0; // 面向南方 (+Z) 跑出門外
      }
    });

    // ==================== 12. 主動畫迴圈 ====================
    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);

      // 平滑更新門的旋轉角度
      doorAngle += (targetDoorAngle - doorAngle) * Math.min(1, dt * 8);
      doorPivot.rotation.y = doorAngle;

      // 過關橫幅倒數隱藏
      if (bannerTimer > 0) {
        bannerTimer -= dt;
        if (bannerTimer <= 0) bannerEl.style.display = 'none';
      }

      if (state === 'explore') {
        // 1. 角色左右轉彎
        const turnSpeed = 2.6;
        if (keys.left) player.rotation.y += turnSpeed * dt;
        if (keys.right) player.rotation.y -= turnSpeed * dt;

        // 2. 角色前後移動
        let moveDir = 0;
        if (keys.up) moveDir += 1;
        if (keys.down) moveDir -= 1;

        if (moveDir !== 0) {
          const moveSpeed = 5.5;
          const forwardX = Math.sin(player.rotation.y);
          const forwardZ = Math.cos(player.rotation.y);
          const nextX = player.position.x + forwardX * moveDir * moveSpeed * dt;
          const nextZ = player.position.z + forwardZ * moveDir * moveSpeed * dt;

          // 限制不能走出 40x40 小鎮邊界
          const clampedX = Math.max(-TOWN_HALF + 0.8, Math.min(TOWN_HALF - 0.8, nextX));
          const clampedZ = Math.max(-TOWN_HALF + 0.8, Math.min(TOWN_HALF - 0.8, nextZ));

          // 分軸檢查碰撞，讓角色撞到房子時會順暢停住或滑行
          if (!isColliding(clampedX, player.position.z)) {
            player.position.x = clampedX;
          }
          if (!isColliding(player.position.x, clampedZ)) {
            player.position.z = clampedZ;
          }

          // 手腳擺動走路動畫
          walkTime += dt * 10;
          const swing = Math.sin(walkTime) * 0.65;
          leftArm.rotation.x = swing;
          rightArm.rotation.x = -swing;
          leftLeg.rotation.x = -swing;
          rightLeg.rotation.x = swing;
        } else {
          // 站立時手腳慢慢回到自然位置
          leftArm.rotation.x *= 0.8;
          rightArm.rotation.x *= 0.8;
          leftLeg.rotation.x *= 0.8;
          rightLeg.rotation.x *= 0.8;
        }

        // 3. 靠近電玩店門口顯示提示文字
        promptEl.style.display = isNearDoor() ? 'block' : 'none';

      } else if (state === 'entering') {
        stateTimer += dt;
        // 前 0.4 秒先等門打開，之後自動走進店內並淡出黑幕
        if (stateTimer > 0.4 && stateTimer <= 1.3) {
          player.position.z -= 2.4 * dt;
          walkTime += dt * 10;
          const swing = Math.sin(walkTime) * 0.6;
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

      } else if (state === 'exiting') {
        stateTimer += dt;
        // 0 ~ 0.9 秒：從門裡往外跑
        if (stateTimer <= 0.9) {
          player.position.z += 3.8 * dt;
          walkTime += dt * 12;
          const swing = Math.sin(walkTime) * 0.7;
          leftArm.rotation.x = swing;
          rightArm.rotation.x = -swing;
          leftLeg.rotation.x = -swing;
          rightLeg.rotation.x = swing;
        }
        // 0.9 ~ 1.6 秒：開心跳一下並舉起雙手
        else if (stateTimer <= 1.6) {
          const jumpT = (stateTimer - 0.9) / 0.7;
          player.position.y = Math.sin(jumpT * Math.PI) * 1.3;
          leftArm.rotation.x = -Math.PI * 0.85;
          rightArm.rotation.x = -Math.PI * 0.85;
          leftLeg.rotation.x = 0;
          rightLeg.rotation.x = 0;
        }
        // 動畫結束：落地、關門、恢復自由探索
        else {
          player.position.y = 0;
          leftArm.rotation.x = 0;
          rightArm.rotation.x = 0;
          targetDoorAngle = 0; // 把門關上
          state = 'explore';
        }
      }

      // 4. 第三人稱相機平滑跟隨在主角後上方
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
  </script>
</body>
</html>
```
:::
:::info
**main.js**
```javascript=
import * as THREE from 'three';

// ==================== 1. 取得網頁元素 ====================
const container = document.getElementById('canvas-container');
const promptEl = document.getElementById('prompt');
const bannerEl = document.getElementById('banner');
const fadeEl = document.getElementById('fade-overlay');
const gameFrame = document.getElementById('game-frame');

// ==================== 2. 建立場景、相機與渲染器 ====================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb); // 天空藍背景
scene.fog = new THREE.Fog(0x87ceeb, 30, 85); // 加上淡淡的霧氣讓遠景更自然

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  150
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true; // 開啟陰影
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// 視窗大小改變時自動調整畫面
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ==================== 3. 加入燈光 ====================
// 半球光讓天空與地面有自然反光
const hemiLight = new THREE.HemisphereLight(0xffffff, 0x446633, 0.7);
scene.add(hemiLight);

// 太陽光（平行光）並開啟陰影
const dirLight = new THREE.DirectionalLight(0xfff8e7, 0.9);
dirLight.position.set(18, 28, 16);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(2048, 2048);
dirLight.shadow.camera.near = 5;
dirLight.shadow.camera.far = 70;
const s = 24;
dirLight.shadow.camera.left = -s;
dirLight.shadow.camera.right = s;
dirLight.shadow.camera.top = s;
dirLight.shadow.camera.bottom = -s;
scene.add(dirLight);

// ==================== 4. 建立 40x40 草地與十字道路 ====================
const TOWN_HALF = 20; // 小鎮邊界 ±20（總寬 40x40）

const grass = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 40),
  new THREE.MeshLambertMaterial({ color: 0x6ab04c })
);
grass.rotation.x = -Math.PI / 2;
grass.receiveShadow = true;
scene.add(grass);

// 十字道路（南北向 + 東西向）
const roadMat = new THREE.MeshLambertMaterial({ color: 0x535c68 });
const roadNS = new THREE.Mesh(new THREE.PlaneGeometry(5, 40), roadMat);
roadNS.rotation.x = -Math.PI / 2;
roadNS.position.y = 0.02; // 稍微抬高避免與草地破圖重疊
roadNS.receiveShadow = true;
scene.add(roadNS);

const roadEW = new THREE.Mesh(new THREE.PlaneGeometry(40, 5), roadMat);
roadEW.rotation.x = -Math.PI / 2;
roadEW.position.y = 0.025;
roadEW.receiveShadow = true;
scene.add(roadEW);

// ==================== 5. 碰撞箱管理（防止穿牆） ====================
const colliders = []; // 存放所有建築物的矩形範圍 { minX, maxX, minZ, maxZ }

function addCollider(cx, cz, width, depth) {
  colliders.push({
    minX: cx - width / 2,
    maxX: cx + width / 2,
    minZ: cz - depth / 2,
    maxZ: cz + depth / 2,
  });
}

// 檢查座標 (x, z) 加上角色半徑 r 是否撞到任何建築物
function isColliding(x, z, r = 0.45) {
  for (const box of colliders) {
    if (
      x + r > box.minX &&
      x - r < box.maxX &&
      z + r > box.minZ &&
      z - r < box.maxZ
    ) {
      return true;
    }
  }
  return false;
}

// ==================== 6. 建立 4 棟一般房子（方塊 + 四角錐屋頂） ====================
function createHouse(x, z, wallColor, roofColor) {
  const group = new THREE.Group();
  const w = 5, h = 3.5, d = 5;

  // 房子主體
  const wall = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshLambertMaterial({ color: wallColor })
  );
  wall.position.y = h / 2;
  wall.castShadow = true;
  wall.receiveShadow = true;
  group.add(wall);

  // 四角錐屋頂（ConeGeometry 設為 4 個邊）
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(4.2, 2.5, 4),
    new THREE.MeshLambertMaterial({ color: roofColor })
  );
  roof.position.y = h + 1.25;
  roof.rotation.y = Math.PI / 4; // 轉 45 度對齊方塊四邊
  roof.castShadow = true;
  group.add(roof);

  // 裝飾用的小門
  const door = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 1.8, 0.1),
    new THREE.MeshLambertMaterial({ color: 0x5d4037 })
  );
  door.position.set(0, 0.9, d / 2 + 0.05);
  group.add(door);

  group.position.set(x, 0, z);
  scene.add(group);

  addCollider(x, z, w, d);
}

// 在小鎮各角落放置 4 棟不同顏色的房子
createHouse(-11, -10, 0xf6e58d, 0xeb4d4b); // 黃牆紅頂
createHouse(11, -10, 0x7ed6df, 0x22a6b3);  // 淺藍牆深藍頂
createHouse(-11, 11, 0xffbe76, 0xf0932b);  // 橘黃牆深橘頂
createHouse(11, 11, 0xbadc58, 0x6ab04c);   // 淺綠牆深綠頂

// ==================== 7. 建立 8 棵樹 ====================
function createTree(x, z) {
  const group = new THREE.Group();

  // 樹幹（圓柱）
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.36, 1.8, 8),
    new THREE.MeshLambertMaterial({ color: 0x795548 })
  );
  trunk.position.y = 0.9;
  trunk.castShadow = true;
  group.add(trunk);

  // 樹葉（兩層圓錐）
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

const treePositions = [
  [-6, -5], [6, -5], [-6, 5], [6, 5],
  [-16, -3], [16, -3], [-16, 4], [16, 4],
];
treePositions.forEach(([x, z]) => createTree(x, z));

// ==================== 8. 建立電玩店（深紫色大房子 + 霓虹招牌 + 可轉開的門） ====================
const arcadePos = { x: 0, z: -13 }; // 電玩店放在北邊道路盡頭
const arcadeW = 8, arcadeH = 5.5, arcadeD = 6;
const arcadeGroup = new THREE.Group();
arcadeGroup.position.set(arcadePos.x, 0, arcadePos.z);
scene.add(arcadeGroup);

// 主體牆壁
const arcadeBody = new THREE.Mesh(
  new THREE.BoxGeometry(arcadeW, arcadeH, arcadeD),
  new THREE.MeshLambertMaterial({ color: 0x3b1a5e }) // 深紫色
);
arcadeBody.position.y = arcadeH / 2;
arcadeBody.castShadow = true;
arcadeBody.receiveShadow = true;
arcadeGroup.add(arcadeBody);

// 電玩店屋頂裝飾
const arcadeRoof = new THREE.Mesh(
  new THREE.BoxGeometry(arcadeW + 0.6, 0.5, arcadeD + 0.6),
  new THREE.MeshLambertMaterial({ color: 0x240b36 })
);
arcadeRoof.position.y = arcadeH + 0.25;
arcadeRoof.castShadow = true;
arcadeGroup.add(arcadeRoof);

// 黑色門洞背景（門轉開後會看到黑黑的店內入口）
const doorwayWidth = 1.6;
const doorwayHeight = 2.6;
const doorwayBack = new THREE.Mesh(
  new THREE.PlaneGeometry(doorwayWidth, doorwayHeight),
  new THREE.MeshBasicMaterial({ color: 0x050508 })
);
doorwayBack.position.set(0, doorwayHeight / 2, arcadeD / 2 + 0.02);
arcadeGroup.add(doorwayBack);

// 建立繞著左邊門框旋轉的「門軸 (Pivot)」
const doorPivot = new THREE.Group();
doorPivot.position.set(-doorwayWidth / 2, 0, arcadeD / 2 + 0.06);
arcadeGroup.add(doorPivot);

const arcadeDoor = new THREE.Mesh(
  new THREE.BoxGeometry(doorwayWidth, doorwayHeight, 0.14),
  new THREE.MeshLambertMaterial({ color: 0xff4db8 }) // 亮粉紫門板
);
// 讓門板中心偏移半個門寬，這樣轉動 doorPivot 就會繞著門邊開門
arcadeDoor.position.set(doorwayWidth / 2, doorwayHeight / 2, 0);
doorPivot.add(arcadeDoor);

// 用 CanvasTexture 畫出「GAME 電玩店」霓虹粉紅字招牌
function createArcadeSignTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  // 深色底板
  ctx.fillStyle = '#140826';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 霓虹外框
  ctx.strokeStyle = '#ff4db8';
  ctx.lineWidth = 10;
  ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);

  // 發光霓虹文字
  ctx.fillStyle = '#ff66cc';
  ctx.shadowColor = '#ff1493';
  ctx.shadowBlur = 18;
  ctx.font = 'bold 64px "Microsoft JhengHei", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('GAME 電玩店', canvas.width / 2, canvas.height / 2 + 4);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

const signMesh = new THREE.Mesh(
  new THREE.BoxGeometry(6.4, 2.0, 0.25),
  [
    new THREE.MeshBasicMaterial({ color: 0x240b36 }), // 右
    new THREE.MeshBasicMaterial({ color: 0x240b36 }), // 左
    new THREE.MeshBasicMaterial({ color: 0x240b36 }), // 上
    new THREE.MeshBasicMaterial({ color: 0x240b36 }), // 下
    new THREE.MeshBasicMaterial({ map: createArcadeSignTexture() }), // 前面
    new THREE.MeshBasicMaterial({ color: 0x240b36 }), // 後
  ]
);
signMesh.position.set(0, arcadeH + 1.5, arcadeD / 2 - 0.1);
arcadeGroup.add(signMesh);

// 註冊電玩店的碰撞範圍
addCollider(arcadePos.x, arcadePos.z, arcadeW, arcadeD);

// 門口前方的感應點座標（世界座標）
const doorWorldPos = new THREE.Vector3(arcadePos.x, 0, arcadePos.z + arcadeD / 2);

// ==================== 9. 建立主角（方塊身體、球頭、圓柱手腳、紅帽） ====================
const player = new THREE.Group();
// 起始位置放在馬路中央，面向北方的電玩店（Math.PI 代表朝 -Z 方向）
player.position.set(0, 0, 4);
player.rotation.y = Math.PI;
scene.add(player);

// 身體（方塊）
const body = new THREE.Mesh(
  new THREE.BoxGeometry(0.8, 1.0, 0.5),
  new THREE.MeshLambertMaterial({ color: 0x3498db }) // 藍色上衣
);
body.position.y = 1.25;
body.castShadow = true;
player.add(body);

// 頭（球形）
const head = new THREE.Mesh(
  new THREE.SphereGeometry(0.38, 16, 16),
  new THREE.MeshLambertMaterial({ color: 0xfad7a0 }) // 膚色
);
head.position.y = 2.15;
head.castShadow = true;
player.add(head);

// 紅帽子（帽冠 + 帽沿）
const hatMat = new THREE.MeshLambertMaterial({ color: 0xe74c3c });
const hatCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.4, 0.28, 16), hatMat);
hatCrown.position.y = 2.48;
hatCrown.castShadow = true;
player.add(hatCrown);

const hatBrim = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 0.55), hatMat);
hatBrim.position.set(0, 2.38, 0.22); // 帽沿朝向角色前方 (+Z)
player.add(hatBrim);

// 建立手腳的 helper（把旋轉中心放在肩膀或臀部）
function createLimb(color, length, radius, x, y) {
  const pivot = new THREE.Group();
  pivot.position.set(x, y, 0);
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, length, 10),
    new THREE.MeshLambertMaterial({ color })
  );
  mesh.position.y = -length / 2;
  mesh.castShadow = true;
  pivot.add(mesh);
  player.add(pivot);
  return pivot;
}

const leftArm  = createLimb(0x3498db, 0.75, 0.14, -0.56, 1.68);
const rightArm = createLimb(0x3498db, 0.75, 0.14,  0.56, 1.68);
const leftLeg  = createLimb(0x2c3e50, 0.78, 0.16, -0.22, 0.78);
const rightLeg = createLimb(0x2c3e50, 0.78, 0.16,  0.22, 0.78);

// ==================== 10. 鍵盤與手機觸控輸入 ====================
const keys = {
  up: false,
  down: false,
  left: false,
  right: false,
};

window.addEventListener('keydown', (e) => {
  const code = e.code;
  if (code === 'ArrowUp' || code === 'KeyW') keys.up = true;
  if (code === 'ArrowDown' || code === 'KeyS') keys.down = true;
  if (code === 'ArrowLeft' || code === 'KeyA') keys.left = true;
  if (code === 'ArrowRight' || code === 'KeyD') keys.right = true;
  if (code === 'KeyE') tryEnterArcade();
});

window.addEventListener('keyup', (e) => {
  const code = e.code;
  if (code === 'ArrowUp' || code === 'KeyW') keys.up = false;
  if (code === 'ArrowDown' || code === 'KeyS') keys.down = false;
  if (code === 'ArrowLeft' || code === 'KeyA') keys.left = false;
  if (code === 'ArrowRight' || code === 'KeyD') keys.right = false;
});

// 綁定手機虛擬方向按鈕
function bindTouchButton(id, keyName) {
  const btn = document.getElementById(id);
  const start = (e) => { e.preventDefault(); keys[keyName] = true; btn.classList.add('active'); };
  const end = (e) => { e.preventDefault(); keys[keyName] = false; btn.classList.remove('active'); };
  btn.addEventListener('pointerdown', start);
  btn.addEventListener('pointerup', end);
  btn.addEventListener('pointerleave', end);
  btn.addEventListener('pointercancel', end);
}
bindTouchButton('btn-up', 'up');
bindTouchButton('btn-down', 'down');
bindTouchButton('btn-left', 'left');
bindTouchButton('btn-right', 'right');

// 綁定手機「E」按鈕
document.getElementById('btn-action').addEventListener('pointerdown', (e) => {
  e.preventDefault();
  tryEnterArcade();
});

// ==================== 11. 遊戲狀態機（探索 / 進店 / 玩遊戲 / 過關出來） ====================
// 狀態：'explore' | 'entering' | 'inGame' | 'exiting'
let state = 'explore';
let stateTimer = 0;
let doorAngle = 0;
let targetDoorAngle = 0;
let walkTime = 0;
let bannerTimer = 0;

// 檢查是否靠近電玩店門口（2 公尺內）
function isNearDoor() {
  const dist = player.position.distanceTo(doorWorldPos);
  return dist <= 2.3;
}

// 嘗試開門進入電玩店
function tryEnterArcade() {
  if (state !== 'explore' || !isNearDoor()) return;
  state = 'entering';
  stateTimer = 0;
  targetDoorAngle = -Math.PI * 0.65; // 門往外轉開
  promptEl.style.display = 'none';
  // 讓主角對準門洞中央並面向門內 (-Z)
  player.position.set(doorWorldPos.x, 0, doorWorldPos.z + 1.2);
  player.rotation.y = Math.PI;
}

// 開啟 p5.js 遊戲 iframe
function openGameIframe() {
  state = 'inGame';
  gameFrame.style.display = 'block';
  gameFrame.src = './game/index.html';
  gameFrame.onload = () => {
    // 載入後讓遊戲取得鍵盤焦點，方向鍵才能直接控制 p5.js
    gameFrame.contentWindow?.focus();
  };
}

// 監聽來自 p5.js 遊戲的 postMessage 通關訊息
window.addEventListener('message', (event) => {
  const data = event.data;
  if (data && data.type === 'game-cleared') {
    const score = data.score ?? 0;

    // 關閉遊戲 iframe
    gameFrame.style.display = 'none';
    gameFrame.src = 'about:blank';

    // 顯示過關橫幅
    bannerEl.textContent = `闖關完成！得分 ${score} / 3`;
    bannerEl.style.display = 'block';
    bannerTimer = 5.0; // 顯示 5 秒

    // 準備讓主角從門裡往外跑
    state = 'exiting';
    stateTimer = 0;
    fadeEl.style.opacity = '0';
    doorAngle = -Math.PI * 0.65;
    targetDoorAngle = -Math.PI * 0.65;
    player.position.set(doorWorldPos.x, 0, doorWorldPos.z - 0.5);
    player.rotation.y = 0; // 面向南方 (+Z) 跑出門外
  }
});

// ==================== 12. 主動畫迴圈 ====================
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);

  // 平滑更新門的旋轉角度
  doorAngle += (targetDoorAngle - doorAngle) * Math.min(1, dt * 8);
  doorPivot.rotation.y = doorAngle;

  // 過關橫幅倒數隱藏
  if (bannerTimer > 0) {
    bannerTimer -= dt;
    if (bannerTimer <= 0) bannerEl.style.display = 'none';
  }

  if (state === 'explore') {
    // 1. 角色左右轉彎
    const turnSpeed = 2.6;
    if (keys.left) player.rotation.y += turnSpeed * dt;
    if (keys.right) player.rotation.y -= turnSpeed * dt;

    // 2. 角色前後移動
    let moveDir = 0;
    if (keys.up) moveDir += 1;
    if (keys.down) moveDir -= 1;

    if (moveDir !== 0) {
      const moveSpeed = 5.5;
      const forwardX = Math.sin(player.rotation.y);
      const forwardZ = Math.cos(player.rotation.y);
      const nextX = player.position.x + forwardX * moveDir * moveSpeed * dt;
      const nextZ = player.position.z + forwardZ * moveDir * moveSpeed * dt;

      // 限制不能走出 40x40 小鎮邊界
      const clampedX = Math.max(-TOWN_HALF + 0.8, Math.min(TOWN_HALF - 0.8, nextX));
      const clampedZ = Math.max(-TOWN_HALF + 0.8, Math.min(TOWN_HALF - 0.8, nextZ));

      // 分軸檢查碰撞，讓角色撞到房子時會順暢停住或滑行
      if (!isColliding(clampedX, player.position.z)) {
        player.position.x = clampedX;
      }
      if (!isColliding(player.position.x, clampedZ)) {
        player.position.z = clampedZ;
      }

      // 手腳擺動走路動畫
      walkTime += dt * 10;
      const swing = Math.sin(walkTime) * 0.65;
      leftArm.rotation.x = swing;
      rightArm.rotation.x = -swing;
      leftLeg.rotation.x = -swing;
      rightLeg.rotation.x = swing;
    } else {
      // 站立時手腳慢慢回到自然位置
      leftArm.rotation.x *= 0.8;
      rightArm.rotation.x *= 0.8;
      leftLeg.rotation.x *= 0.8;
      rightLeg.rotation.x *= 0.8;
    }

    // 3. 靠近電玩店門口顯示提示文字
    promptEl.style.display = isNearDoor() ? 'block' : 'none';

  } else if (state === 'entering') {
    stateTimer += dt;
    // 前 0.4 秒先等門打開，之後自動走進店內並淡出黑幕
    if (stateTimer > 0.4 && stateTimer <= 1.3) {
      player.position.z -= 2.4 * dt;
      walkTime += dt * 10;
      const swing = Math.sin(walkTime) * 0.6;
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

  } else if (state === 'exiting') {
    stateTimer += dt;
    // 0 ~ 0.9 秒：從門裡往外跑
    if (stateTimer <= 0.9) {
      player.position.z += 3.8 * dt;
      walkTime += dt * 12;
      const swing = Math.sin(walkTime) * 0.7;
      leftArm.rotation.x = swing;
      rightArm.rotation.x = -swing;
      leftLeg.rotation.x = -swing;
      rightLeg.rotation.x = swing;
    }
    // 0.9 ~ 1.6 秒：開心跳一下並舉起雙手
    else if (stateTimer <= 1.6) {
      const jumpT = (stateTimer - 0.9) / 0.7;
      player.position.y = Math.sin(jumpT * Math.PI) * 1.3;
      leftArm.rotation.x = -Math.PI * 0.85;
      rightArm.rotation.x = -Math.PI * 0.85;
      leftLeg.rotation.x = 0;
      rightLeg.rotation.x = 0;
    }
    // 動畫結束：落地、關門、恢復自由探索
    else {
      player.position.y = 0;
      leftArm.rotation.x = 0;
      rightArm.rotation.x = 0;
      targetDoorAngle = 0; // 把門關上
      state = 'explore';
    }
  }

  // 4. 第三人稱相機平滑跟隨在主角後上方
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
```
:::
:::info
**style.css**
```css=
/* 讓網頁全螢幕顯示，並禁止選取文字與雙擊放大干擾操作 */
* {
  box-sizing: border-box;
  user-select: none;
  -webkit-user-select: none;
}

html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: #87ceeb; /* 天空藍底色 */
  font-family: "Microsoft JhengHei", "PingFang TC", sans-serif;
}

/* 3D 畫布填滿整個視窗 */
#canvas-container {
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1;
}

/* 互動提示文字：電腦版放在畫面下方中央 */
#prompt {
  position: fixed;
  bottom: 36px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(20, 20, 35, 0.85);
  color: #fff;
  padding: 12px 24px;
  border-radius: 999px;
  font-size: 18px;
  font-weight: bold;
  letter-spacing: 1px;
  border: 2px solid #ff4db8;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4);
  z-index: 10;
  display: none; /* 靠近電玩店門口才顯示 */
  white-space: nowrap;
}

/* 闖關完成橫幅：顯示在畫面上方中央 */
#banner {
  position: fixed;
  top: 24px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #6a0dad, #ff1493);
  color: #fff;
  padding: 14px 32px;
  border-radius: 16px;
  font-size: 22px;
  font-weight: bold;
  border: 3px solid #ffe066;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.45);
  z-index: 20;
  display: none;
  white-space: nowrap;
}

/* 進店與出店的黑色轉場遮罩 */
#fade-overlay {
  position: fixed;
  inset: 0;
  background: #000;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.5s ease;
  z-index: 30;
}

/* p5.js 遊戲的全螢幕 iframe */
#game-frame {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  border: none;
  display: none; /* 進店後才顯示 */
  z-index: 40;
  background: #000;
}

/* 手機虛擬按鍵容器（預設隱藏，手機或觸控螢幕才顯示） */
#mobile-controls {
  display: none;
  position: fixed;
  inset: 0;
  pointer-events: none; /* 讓中間畫面可以正常接收觸控/滑鼠事件 */
  z-index: 15;
}

/* 左下角方向鍵區域 */
#dpad {
  position: fixed;
  left: 20px;
  bottom: 24px;
  width: 160px;
  height: 160px;
  pointer-events: auto;
  touch-action: none;
}

.dir-btn {
  position: absolute;
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.35);
  border: 2px solid rgba(255, 255, 255, 0.75);
  color: #fff;
  font-size: 22px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(4px);
}

.dir-btn:active,
.dir-btn.active {
  background: rgba(255, 77, 184, 0.75);
}

#btn-up    { top: 0;    left: 54px; }
#btn-down  { bottom: 0; left: 54px; }
#btn-left  { top: 54px; left: 0;    }
#btn-right { top: 54px; right: 0;   }

/* 右下角圓形「E」按鈕 */
#btn-action {
  position: fixed;
  right: 28px;
  bottom: 52px;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: rgba(255, 77, 184, 0.75);
  border: 3px solid #fff;
  color: #fff;
  font-size: 28px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto;
  touch-action: none;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.4);
}

#btn-action:active {
  transform: scale(0.92);
  background: rgba(255, 20, 147, 0.95);
}

/* 手機版面（螢幕寬度小於 820px 或觸控裝置）調整 */
@media (max-width: 820px), (pointer: coarse) {
  #mobile-controls {
    display: block;
  }

  /* 手機時提示文字改放在畫面上方，避免被方向鍵或 E 按鈕擋住 */
  #prompt {
    bottom: auto;
    top: 20px;
    font-size: 16px;
    padding: 10px 20px;
  }
}
```
:::
::::

![貼圖_1]()

---

## 詢問AI_2

> 需求卡｜結果：成功｜2026/12/17 14:43:48

:::success
```tex!
可以產生幾個動物在3d的廠景上 比如有貓狗兔子 並有多人在上面走動

【本專案需求書】
1. 用 three.js 做一塊 3D 小鎮街區：有道路、至少 3 棟房子和一些樹，其中一棟是「電玩店」，招牌要看得出是電玩店。
2. 主角可以在小鎮裡走動，走路時手腳會擺動，相機跟在主角後面；主角不能穿過房子，也不能走出小鎮。
3. 主角靠近電玩店門口時，畫面提示可以開門；開門時門要真的轉開，主角再走進去。
4. 進到店裡後，畫面換成 game 資料夾的 p5.js 電動玩具遊戲（角色闖關測驗）。
5. 在遊戲裡答完三位關主的題目、走到遊戲最右邊的「出口」，就回到 three.js 小鎮。
6. 回到小鎮時，主角從電玩店的門跑出來，畫面上顯示闖關完成和得分。
7. 手機上也能玩：要有方向按鈕和開門按鈕。
8. 每段程式都有中文註解，最後放上 GitHub Pages。

【回覆方式】
請提供修改後「完整」的檔案內容（不要只給片段），並註明檔名；最後用繁體中文三行以內說明你改了什麼。
```
:::

## 詢問後_程式碼_2
::::spoiler 按下顯示_程式碼_2
:::info
（這次沒有修改程式檔）
:::
::::

![貼圖_2]()

---


## 作業檢核清單

> 完成 1 / 8 項（打包時間：2026/12/17 15:30:34）

- [x] 有詢問 AI 的筆記紀錄（2 段）
- [ ] 驗收條件全部通過（0 / 5）
- [ ] 筆記有網頁截圖（0 張）
- [ ] 反思三題都寫了（0 / 3）
- [ ] GitHub Pages 網址打得開，電腦和手機都能玩　*自行勾選*
- [ ] 程式每一段都有中文註解　*自行勾選*
- [ ] 筆記裡有每一次詢問 AI 的提示和截圖　*自行勾選*
- [ ] 繳交資料夾已上傳到學校作業區　*自行勾選*
