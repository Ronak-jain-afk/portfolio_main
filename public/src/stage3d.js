import * as THREE from 'three';

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

const BG_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

const BG_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform vec2 uResolution;
  uniform vec2 uCorePixel;
  uniform vec3 uBgColor;
  uniform vec3 uAccent;
  uniform float uTravel;
  uniform float uTime;
  uniform float uOpenAmount;
  uniform float uIsLight;
  uniform float uReducedMotion;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    vec2 p = (gl_FragCoord.xy - uCorePixel) / max(uResolution.y, 1.0);
    float r = length(p);

    // Perspective coordinate grid around the compute core
    vec2 gUv = gl_FragCoord.xy / max(uResolution.y, 1.0) - (uCorePixel / max(uResolution.y, 1.0));
    float horizon = abs(gUv.y) + 0.22;
    float gx = (gUv.x / horizon) * 6.5;
    float gy = (1.0 / horizon) * 4.5 + uTravel * 0.35;
    float gridLine = smoothstep(0.96, 1.0, max(abs(sin(gx)), abs(sin(gy))));
    float gridMask = exp(-1.8 * r);
    float gridStrength = mix(0.045, 0.03, uIsLight);

    // Volumetric aurora & compute core
    float halo = exp(-4.8 * r);
    float core = exp(-240.0 * r * r);
    vec3 tint = mix(vec3(0.85, 0.92, 1.0), uAccent, 0.65);

    // Telemetry pulse rings
    float rings = pow(1.0 - abs(fract(log(r + 0.002) * 2.1 - uTravel) - 0.5) * 2.0, 24.0)
      * smoothstep(0.08, 0.36, r)
      * exp(-1.25 * r);
    rings *= (1.0 - uReducedMotion);

    // Radial vignette & subtle film grain
    vec2 centered = (gl_FragCoord.xy / max(uResolution, vec2(1.0))) - 0.5;
    float distCenter = length(centered);
    float vigDark = clamp(1.3 - distCenter * 1.15, 0.15, 1.0);
    float vigLight = clamp(1.0 - distCenter * 0.12, 0.92, 1.0);
    float grain = (hash12(gl_FragCoord.xy + fract(uTime * 17.3) * 100.0) - 0.5);

    vec3 col;
    if (uIsLight < 0.5) {
      vec3 base = uBgColor * vigDark;
      vec3 subtle = tint * halo * 0.10 + tint * gridLine * gridMask * gridStrength;
      subtle *= (1.0 - uOpenAmount * 0.60);
      col = base + subtle + grain * 0.025;
    } else {
      vec3 base = uBgColor * vigLight;
      vec3 paperTint = mix(vec3(1.0), uAccent, 0.14);
      col = mix(base, paperTint, halo * 0.12 * (1.0 - uOpenAmount * 0.55));
      col -= vec3(gridLine * gridMask * gridStrength * (1.0 - uOpenAmount * 0.5));
      col += grain * 0.018;
    }

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

const CARD_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);
    vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const CARD_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform sampler2D uMap;
  uniform vec3 uAccent;
  uniform vec3 uLit;
  uniform vec3 uBg;
  uniform vec3 uCoreWorld;
  uniform float uX;
  uniform float uOpenAmount;
  uniform float uOpenProgress;
  uniform float uHover;
  uniform float uGlint;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vWorldPos;

  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    // Aspect-corrected 16:10 SDF for rounded glass slab
    vec2 p = (vUv - 0.5) * vec2(1.6, 1.0);
    float d = sdRoundBox(p, vec2(0.8, 0.5), 0.075);
    float aa = fwidth(d) * 1.2;
    float shapeAlpha = 1.0 - smoothstep(-aa, aa, d);
    if (shapeAlpha < 0.002) discard;

    vec3 col;
    if (gl_FrontFacing) {
      col = texture2D(uMap, vUv).rgb;
    } else {
      float backGrid = smoothstep(0.95, 1.0, max(abs(sin(vUv.x * 48.0)), abs(sin(vUv.y * 30.0))));
      col = uAccent * 0.42 + vec3(0.08) * backGrid * 0.35;
    }

    vec3 N = normalize(vNormalView) * (gl_FrontFacing ? 1.0 : -1.0);
    vec3 V = normalize(vViewPos);
    float facing = clamp(dot(N, V), 0.0, 1.0);
    col *= (0.88 + 0.12 * facing);

    // Crisp 1px inner border rim
    float edgeMask = smoothstep(-0.016, -0.004, d);
    col = mix(col, uLit, edgeMask * 0.14);

    // Subtle lift on hover
    col += vec3(0.025 * uHover);

    // Depth fog & slot fade
    float back = smoothstep(1.4, 9.5, uX);
    float frontFade = smoothstep(-0.9, -0.2, uX) * (1.0 - back * 0.88) * (1.0 - smoothstep(8.0, 9.5, uX));
    float dim = 1.0 - uOpenAmount * (1.0 - uOpenProgress) * 0.65;
    float alpha = (frontFade + (1.0 - frontFade) * uOpenProgress) * dim * shapeAlpha;

    float fog = back * 0.52 * (1.0 - uOpenProgress);
    col = mix(col, uBg, fog);

    if (alpha < 0.002) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

export class OrbitalStage3D {
  constructor({ container, projects, canvases, onHoverChange, onCardClick, getTargetSlotRect }) {
    this.container = container;
    this.projects = projects;
    this.canvases = canvases;
    this.onHoverChange = onHoverChange;
    this.onCardClick = onCardClick;
    this.getTargetSlotRect = getTargetSlotRect;

    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.isTouchPrimary = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

    this.target = 0;
    this.disp = this.reducedMotion ? 0 : -4.5;
    this.prevDisp = this.disp;
    this.warp = 0;
    this.spin = 0;
    this.elapsed = 0;
    this.openAmount = 0;
    this.openIndex = -1;
    this.hoveredIndex = -1;

    this.ptrTarget = new THREE.Vector2(0, 0);
    this.look = new THREE.Vector2(0, 0);
    this.pointerNdc = new THREE.Vector2(-99, -99);
    this.pointerActive = false;

    this.isLight = false;
    this.bgColor = new THREE.Color('#07090D');
    this.accentColor = new THREE.Color(projects[0].accent);
    this.targetAccent = new THREE.Color(projects[0].accent);

    this.isVisible = true;
    this.isDocVisible = !document.hidden;
    this.lastFrameTime = performance.now();
    this.rafId = 0;

    this.raycaster = new THREE.Raycaster();
    this.cardStates = [];

    this._initScene();
  }

  _initScene() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.setClearColor(this.bgColor, 1);

    const dom = this.renderer.domElement;
    dom.style.width = '100%';
    dom.style.height = '100%';
    dom.style.display = 'block';
    this.container.appendChild(dom);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(48, 1, 0.05, 120);
    this.camera.position.set(0, 0, 0);

    // Full-screen background shader triangle
    const bgGeo = new THREE.BufferGeometry();
    bgGeo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    this.bgMaterial = new THREE.ShaderMaterial({
      vertexShader: BG_VERTEX,
      fragmentShader: BG_FRAGMENT,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uResolution: { value: new THREE.Vector2(1440, 900) },
        uCorePixel: { value: new THREE.Vector2(1000, 600) },
        uBgColor: { value: this.bgColor.clone() },
        uAccent: { value: this.accentColor.clone() },
        uTravel: { value: 0 },
        uTime: { value: 0 },
        uOpenAmount: { value: 0 },
        uIsLight: { value: 0 },
        uReducedMotion: { value: this.reducedMotion ? 1 : 0 },
      },
    });
    this.bgMesh = new THREE.Mesh(bgGeo, this.bgMaterial);
    this.bgMesh.frustumCulled = false;
    this.bgMesh.renderOrder = -10;
    this.scene.add(this.bgMesh);

    // 3D Orbital Spine
    const spineSamples = 120;
    const spinePositions = new Float32Array(spineSamples * 3);
    const spineGeo = new THREE.BufferGeometry();
    spineGeo.setAttribute('position', new THREE.BufferAttribute(spinePositions, 3));
    this.spineMaterial = new THREE.LineBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
    });
    this.spineLine = new THREE.Line(spineGeo, this.spineMaterial);
    this.spineLine.frustumCulled = false;
    this.scene.add(this.spineLine);

    // Cards
    const maxAniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    const basePlane = new THREE.PlaneGeometry(2.6, 1.625, 40, 1);
    const basePosAttr = basePlane.attributes.position;
    const baseX = new Float32Array(basePosAttr.count);
    for (let i = 0; i < basePosAttr.count; i++) {
      baseX[i] = basePosAttr.getX(i);
    }

    this.projects.forEach((project, idx) => {
      const tex = new THREE.CanvasTexture(this.canvases[idx]);
      tex.colorSpace = THREE.LinearSRGBColorSpace;
      tex.anisotropy = maxAniso;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = true;
      tex.needsUpdate = true;

      const geo = basePlane.clone();
      const accent = new THREE.Color(project.accent);
      const lit = accent.clone().lerp(new THREE.Color(0xffffff), 0.45);

      const mat = new THREE.ShaderMaterial({
        vertexShader: CARD_VERTEX,
        fragmentShader: CARD_FRAGMENT,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: true,
        depthTest: true,
        uniforms: {
          uMap: { value: tex },
          uAccent: { value: accent },
          uLit: { value: lit },
          uBg: { value: this.bgColor.clone() },
          uCoreWorld: { value: new THREE.Vector3() },
          uX: { value: idx },
          uOpenAmount: { value: 0 },
          uOpenProgress: { value: 0 },
          uHover: { value: 0 },
          uGlint: { value: -1 },
        },
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData.index = idx;
      this.scene.add(mesh);

      this.cardStates.push({
        project,
        mesh,
        geo,
        mat,
        tex,
        baseX,
        lastK: -999,
        hover: 0,
        glint: -1,
        openProgress: 0,
        openTarget: 0,
        openDir: 1,
        flightStartTime: 0,
        flightFromProgress: 0,
        rollDir: idx % 2 === 0 ? 1 : -1,
      });
    });

    basePlane.dispose();

    this._resize();
    this._bindEvents();
    this._startLoop();
  }

  _bindEvents() {
    this.resizeObserver = new ResizeObserver(() => this._resize());
    this.resizeObserver.observe(this.container);

    this.intersectionObserver = new IntersectionObserver(
      (entries) => {
        this.isVisible = entries[0]?.isIntersecting ?? true;
        this._syncLoopState();
      },
      { threshold: 0.01 }
    );
    this.intersectionObserver.observe(this.container);

    this._onVisibilityChange = () => {
      this.isDocVisible = !document.hidden;
      this._syncLoopState();
    };
    document.addEventListener('visibilitychange', this._onVisibilityChange);

    this._onPointerMove = (e) => {
      if (e.pointerType === 'touch' || this.isTouchPrimary) return;
      const rect = this.container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      this.ptrTarget.set(clamp(nx, -1, 1), clamp(ny, -1, 1));
      this.pointerNdc.set(nx, ny);
      this.pointerActive = true;
    };

    this._onPointerLeave = () => {
      this.ptrTarget.set(0, 0);
      this.pointerActive = false;
      this._setHovered(-1);
    };

    this.container.addEventListener('pointermove', this._onPointerMove, { passive: true });
    this.container.addEventListener('pointerleave', this._onPointerLeave, { passive: true });
  }

  _resize() {
    const rect = this.container.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    this.viewportW = w;
    this.viewportH = h;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);

    const aspect = w / h;
    const isTall = aspect < 0.85;
    this.camera.fov = isTall ? 62 : 48;
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();

    if (isTall) {
      // Scale depth smoothly on narrow mobile viewports so the 2.6-wide card never clips horizontally
      const narrowScale = clamp(aspect / 0.78, 0.50, 1.0);
      this.rig = {
        axisX: 0.28,
        axisY: 0.35,
        rx: 1.35,
        ry: 1.55,
        step: 0.82,
        dz: 1.65,
        z0: -6.2 / narrowScale,
        theta0: -0.35,
        dir: 1,
        tilt: 0.95,
      };
    } else {
      // Pull depth back smoothly on medium/square desktops (~955px) to keep front card clear of edges & telemetry meter
      const wideScale = clamp(aspect / 1.52, 0.78, 1.0);
      this.rig = {
        axisX: 0.92,
        axisY: 0.25,
        rx: 2.15,
        ry: 1.85,
        step: 0.78,
        dz: 1.55,
        z0: -6.6 / wideScale,
        theta0: -0.25,
        dir: 1,
        tilt: 0.88,
      };
    }

    this.bgMaterial.uniforms.uResolution.value.set(w * dpr, h * dpr);
  }

  _syncLoopState() {
    if (this.isVisible && this.isDocVisible) {
      if (!this.rafId) {
        this.lastFrameTime = performance.now();
        this.rafId = requestAnimationFrame((t) => this._tick(t));
      }
    } else if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  _startLoop() {
    this._syncLoopState();
  }

  refreshTextures() {
    this.cardStates.forEach((state) => {
      state.tex.needsUpdate = true;
    });
  }

  setTarget(progress) {
    this.target = clamp(progress, 0, this.projects.length - 1);
  }

  setTheme(isLight) {
    this.isLight = isLight;
    this.bgColor.set(isLight ? '#F3F4F6' : '#07090D');
    this.renderer.setClearColor(this.bgColor, 1);
    this.bgMaterial.uniforms.uBgColor.value.copy(this.bgColor);
    this.bgMaterial.uniforms.uIsLight.value = isLight ? 1 : 0;
    this.spineMaterial.color.set(isLight ? 0x0f172a : 0x94a3b8);
    this.cardStates.forEach((state) => {
      state.mat.uniforms.uBg.value.copy(this.bgColor);
    });
  }

  setOpenCase(index) {
    const now = performance.now();
    this.openIndex = index;
    this.cardStates.forEach((state, idx) => {
      const nextTarget = idx === index ? 1 : 0;
      if (state.openTarget !== nextTarget) {
        state.openTarget = nextTarget;
        state.flightFromProgress = state.openProgress;
        state.flightStartTime = now;
      }
    });
    if (index >= 0) {
      this._setHovered(-1);
    }
  }

  hitTestClientPoint(clientX, clientY) {
    const rect = this.container.getBoundingClientRect();
    if (!rect.width || !rect.height) return -1;
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -(((clientY - rect.top) / rect.height) * 2 - 1)
    );
    return this._raycastVisibleCard(ndc);
  }

  _raycastVisibleCard(ndc) {
    this.raycaster.setFromCamera(ndc, this.camera);
    const meshes = this.cardStates.filter((s) => s.mesh.visible && s.lastAlpha > 0.35).map((s) => s.mesh);
    const hits = this.raycaster.intersectObjects(meshes, false);
    if (hits.length > 0) {
      return hits[0].object.userData.index;
    }
    return -1;
  }

  _setHovered(idx) {
    if (this.hoveredIndex === idx) return;
    this.hoveredIndex = idx;
    if (idx >= 0 && this.openIndex < 0 && !this.reducedMotion) {
      const st = this.cardStates[idx];
      if (st.glint < -0.3 || st.glint > 1.55) {
        st.glint = -0.4;
      }
    }
    this.onHoverChange?.(idx);
  }

  _bendCard(state, k) {
    if (Math.abs(k - state.lastK) < 1e-4) return;
    state.lastK = k;
    const pos = state.geo.attributes.position;
    const norm = state.geo.attributes.normal;
    const baseX = state.baseX;
    const count = pos.count;

    if (k < 1e-4) {
      for (let i = 0; i < count; i++) {
        pos.setX(i, baseX[i]);
        pos.setZ(i, 0);
        norm.setXYZ(i, 0, 0, 1);
      }
    } else {
      for (let i = 0; i < count; i++) {
        const x = baseX[i];
        const a = x * k;
        const s = Math.sin(a);
        const c = Math.cos(a);
        pos.setX(i, s / k);
        pos.setZ(i, (1 - c) / k);
        norm.setXYZ(i, -s, 0, c);
      }
    }
    pos.needsUpdate = true;
    norm.needsUpdate = true;
  }

  _computeTargetSlotTransform(lookX, lookY) {
    const slotRect = this.getTargetSlotRect?.();
    const w = this.viewportW || 1440;
    const h = this.viewportH || 900;
    const r = slotRect && slotRect.width > 10 ? slotRect : { left: 48, top: 100, width: w * 0.45, height: h - 180 };

    const F = Math.max(40, Math.min(r.width, r.height * 1.6));
    const fovRad = THREE.MathUtils.degToRad(this.camera.fov);
    const D = (2.6 * h) / (2 * F * Math.tan(fovRad / 2));

    const cx = r.left + r.width * 0.5;
    const cy = r.top + r.height * 0.5;
    const ndcX = (cx / w) * 2 - 1;
    const ndcY = 1 - (cy / h) * 2;

    const halfH = D * Math.tan(fovRad / 2);
    const halfW = halfH * this.camera.aspect;

    const localPos = new THREE.Vector3(ndcX * halfW, ndcY * halfH, -D);
    localPos.applyEuler(this.camera.rotation);

    const targetEuler = new THREE.Euler(
      this.camera.rotation.x + lookY * 0.08,
      this.camera.rotation.y - lookX * 0.12,
      0,
      'YXZ'
    );
    const targetQuat = new THREE.Quaternion().setFromEuler(targetEuler);

    return { pos: localPos, quat: targetQuat };
  }

  getDisp() {
    return this.disp;
  }

  _tick(now) {
    this.rafId = requestAnimationFrame((t) => this._tick(t));
    const realDt = (now - this.lastFrameTime) / 1000;
    this.lastFrameTime = now;
    const dt = Math.min(0.05, Math.max(0.001, realDt));

    const rm = this.reducedMotion;
    const dispRate = rm ? 40 : 6.5;
    this.prevDisp = this.disp;
    this.disp += (this.target - this.disp) * (1 - Math.exp(-dispRate * dt));

    const vel = (this.disp - this.prevDisp) / dt;
    const targetWarp = rm ? 0 : clamp(Math.abs(vel) * 0.30, 0, 1.2);
    this.warp += (targetWarp - this.warp) * (1 - Math.exp(-5 * dt));

    if (!rm) {
      this.elapsed += dt;
      // Gentle bounded orbital drift so the active front card never rotates into the bottom-left caption
      this.spin = Math.sin(this.elapsed * 0.28) * 0.045 * (1 - this.openAmount * 0.75);
    }

    const openGoal = this.openIndex >= 0 ? 1 : 0;
    this.openAmount += (openGoal - this.openAmount) * (1 - Math.exp(-(rm ? 30 : 5) * dt));

    // Pointer parallax
    const ptrRate = rm || this.isTouchPrimary ? 0 : 3;
    if (ptrRate > 0) {
      const f = 1 - Math.exp(-ptrRate * dt);
      this.look.x += (this.ptrTarget.x - this.look.x) * f;
      this.look.y += (this.ptrTarget.y - this.look.y) * f;
    } else {
      this.look.set(0, 0);
    }

    this.camera.rotation.set(this.look.y * 0.03, -this.look.x * 0.045, 0, 'YXZ');
    this.camera.updateMatrixWorld();

    // Accent tint interpolation
    const activeIdx = this.openIndex >= 0 ? this.openIndex : ((Math.round(this.disp) % 12) + 12) % 12;
    this.targetAccent.set(this.projects[activeIdx].accent);
    this.accentColor.lerp(this.targetAccent, 1 - Math.exp(-(rm ? 20 : 3.5) * dt));

    const rig = this.rig;
    const coreWorld = new THREE.Vector3(rig.axisX * 0.9, rig.axisY + 0.35, rig.z0 - rig.dz * 10.5);
    const coreNDC = coreWorld.clone().project(this.camera);
    const dpr = this.renderer.getPixelRatio();
    const corePixelX = (coreNDC.x * 0.5 + 0.5) * this.viewportW * dpr;
    const corePixelY = (coreNDC.y * 0.5 + 0.5) * this.viewportH * dpr;

    // Update background shader
    const travel = this.disp * 0.45 + (rm ? 0 : this.elapsed * 0.035);
    this.bgMaterial.uniforms.uCorePixel.value.set(corePixelX, corePixelY);
    this.bgMaterial.uniforms.uAccent.value.copy(this.accentColor);
    this.bgMaterial.uniforms.uTravel.value = travel;
    this.bgMaterial.uniforms.uTime.value = this.elapsed;
    this.bgMaterial.uniforms.uOpenAmount.value = this.openAmount;

    // Update 3D orbital spine
    const spineAttr = this.spineLine.geometry.attributes.position;
    const samples = spineAttr.count;
    for (let i = 0; i < samples; i++) {
      const X = -0.5 + (i / (samples - 1)) * 10.0;
      const U = rig.theta0 + rig.dir * X * rig.step * (1 - this.warp * 0.05) + this.spin;
      const z = rig.z0 - X * rig.dz * (1 + this.warp * 0.18);
      spineAttr.setXYZ(i, rig.axisX + rig.rx * Math.cos(U), rig.axisY + rig.ry * Math.sin(U), z);
    }
    spineAttr.needsUpdate = true;
    this.spineMaterial.opacity = (this.isLight ? 0.10 : 0.12) * (1 - this.openAmount);

    // Raycast hover when desktop mouse is on stage and no case study open
    if (this.pointerActive && this.openIndex < 0 && !this.isTouchPrimary) {
      const hit = this._raycastVisibleCard(this.pointerNdc);
      this._setHovered(hit);
    }

    const slotTarget = this._computeTargetSlotTransform(this.look.x, this.look.y);
    const worldUp = new THREE.Vector3(0, 1, 0);
    const helixPos = new THREE.Vector3();
    const normalVec = new THREE.Vector3();
    const upVec = new THREE.Vector3();
    const rightVec = new THREE.Vector3();
    const rotMat = new THREE.Matrix4();
    const helixQuat = new THREE.Quaternion();
    const rollQuat = new THREE.Quaternion();

    for (let j = 0; j < this.cardStates.length; j++) {
      const state = this.cardStates[j];

      // Flight progress easing
      if (state.openProgress !== state.openTarget) {
        const dur = rm ? 320 : state.openTarget === 1 ? 950 : 850;
        const t = clamp((now - state.flightStartTime) / dur, 0, 1);
        const eased = rm ? t : state.openTarget === 1 ? easeInOutCubic(t) : easeOutQuart(t);
        state.openProgress = state.flightFromProgress + (state.openTarget - state.flightFromProgress) * eased;
        if (t >= 1) state.openProgress = state.openTarget;
      }

      // Hover easing
      const hoverGoal = j === this.hoveredIndex && this.openIndex < 0 ? 1 : 0;
      state.hover += (hoverGoal - state.hover) * (1 - Math.exp(-9 * dt));

      // Glint sweep
      if (state.glint >= -0.4 && state.glint <= 1.6) {
        state.glint += dt * 2.2;
        if (state.glint > 1.6) state.glint = -1;
      }

      // Helix slot X
      let X = (((j - this.disp) % 12) + 12) % 12;
      if (X > 9.5) X -= 12;

      const U = rig.theta0 + rig.dir * X * rig.step * (1 - this.warp * 0.05) + this.spin;
      const z = rig.z0 - X * rig.dz * (1 + this.warp * 0.18);

      helixPos.set(rig.axisX + rig.rx * Math.cos(U), rig.axisY + rig.ry * Math.sin(U), z);

      // Hover pull toward helix axis & camera
      if (state.hover > 0.001) {
        const toAxisX = rig.axisX - helixPos.x;
        const toAxisY = rig.axisY - helixPos.y;
        const axisLen = Math.hypot(toAxisX, toAxisY) || 1;
        helixPos.x += (toAxisX / axisLen) * 0.28 * state.hover;
        helixPos.y += (toAxisY / axisLen) * 0.28 * state.hover;
        helixPos.z += 0.32 * state.hover;
      }

      // Helix orientation
      normalVec.set(-Math.cos(U) * 0.85, -Math.sin(U) * 0.85, rig.tilt * (1 + state.hover * 0.35)).normalize();
      upVec.copy(worldUp).addScaledVector(normalVec, -normalVec.y).normalize();
      rightVec.crossVectors(upVec, normalVec).normalize();
      rotMat.makeBasis(rightVec, upVec, normalVec);
      helixQuat.setFromRotationMatrix(rotMat);

      const op = state.openProgress;

      // Curvature
      const k = 0.38 * (1 + this.warp * 0.85) * (1 - state.hover * 0.3) * (1 - smoothstep(0.10, 0.82, op));
      this._bendCard(state, k);

      // Position & rotation blend for flight
      if (op > 0.001 && !rm) {
        state.mesh.position.lerpVectors(helixPos, slotTarget.pos, op);
        state.mesh.position.z += Math.sin(Math.PI * op) * 0.65;
        state.mesh.quaternion.slerpQuaternions(helixQuat, slotTarget.quat, op);
        rollQuat.setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.sin(Math.PI * op) * 0.18 * state.rollDir);
        state.mesh.quaternion.multiply(rollQuat);
      } else if (op > 0.001 && rm) {
        state.mesh.position.copy(slotTarget.pos);
        state.mesh.quaternion.copy(slotTarget.quat);
      } else {
        state.mesh.position.copy(helixPos);
        state.mesh.quaternion.copy(helixQuat);
      }

      const scale = 1 + 0.035 * state.hover * (1 - op);
      state.mesh.scale.setScalar(scale);

      // Depth test / render order during flight
      state.mat.depthTest = op <= 0.02;
      state.mesh.renderOrder = op > 0.02 ? 20 : 0;

      // Compute shader alpha estimate for visibility & raycast
      const back = smoothstep(1.4, 9.5, X);
      const frontFade = smoothstep(-0.9, -0.2, X) * (1 - back * 0.88) * (1 - smoothstep(8.0, 9.5, X));
      const dim = 1 - this.openAmount * (1 - op) * 0.65;
      const alphaEst = (frontFade + (1 - frontFade) * op) * dim;
      state.lastAlpha = alphaEst;
      state.mesh.visible = alphaEst >= 0.002;

      // Uniforms
      state.mat.uniforms.uCoreWorld.value.copy(coreWorld);
      state.mat.uniforms.uX.value = X;
      state.mat.uniforms.uOpenAmount.value = this.openAmount;
      state.mat.uniforms.uOpenProgress.value = op;
      state.mat.uniforms.uHover.value = state.hover;
      state.mat.uniforms.uGlint.value = state.glint;
    }

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();
    document.removeEventListener('visibilitychange', this._onVisibilityChange);
    this.container.removeEventListener('pointermove', this._onPointerMove);
    this.container.removeEventListener('pointerleave', this._onPointerLeave);
    this.renderer.dispose();
  }
}
