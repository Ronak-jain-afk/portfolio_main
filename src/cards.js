const CARD_W = 1024;
const CARD_H = 640;
const MARGIN = 28;
const INNER_R = 22;

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function rgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function mixHex(hexA, hexB, t) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const r = Math.round(a.r + (b.r - a.r) * t);
  const g = Math.round(a.g + (b.g - a.g) * t);
  const bl = Math.round(a.b + (b.b - a.b) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

function roundRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function fitText(ctx, lines, maxW, startPx, weight = 700, family = '"Space Grotesk", system-ui, sans-serif') {
  let size = startPx;
  while (size >= 24) {
    ctx.font = `${weight} ${size}px ${family}`;
    const widest = Math.max(...lines.map((line) => ctx.measureText(line).width));
    if (widest <= maxW) break;
    size -= 2;
  }
  return size;
}

function drawCrosshairs(ctx, x, y, w, h, color) {
  const pad = 16;
  const arm = 7;
  const pts = [
    [x + pad, y + pad],
    [x + w - pad, y + pad],
    [x + pad, y + h - pad],
    [x + w - pad, y + h - pad],
  ];
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.4;
  for (const [px, py] of pts) {
    ctx.beginPath();
    ctx.moveTo(px - arm, py);
    ctx.lineTo(px + arm, py);
    ctx.moveTo(px, py - arm);
    ctx.lineTo(px, py + arm);
    ctx.stroke();
  }
}

function drawSurface(ctx, project) {
  const { accent, ink, darkArt, archetype } = project;
  const grad = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);

  if (darkArt) {
    grad.addColorStop(0, mixHex('#080B12', accent, 0.34));
    grad.addColorStop(0.55, mixHex('#090D16', accent, 0.54));
    grad.addColorStop(1, mixHex('#070A10', accent, 0.78));
  } else {
    grad.addColorStop(0, mixHex(accent, '#FFFFFF', 0.22));
    grad.addColorStop(0.55, accent);
    grad.addColorStop(1, mixHex(accent, ink, 0.14));
  }

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  const ix = MARGIN;
  const iy = MARGIN;
  const iw = CARD_W - MARGIN * 2;
  const ih = CARD_H - MARGIN * 2;

  ctx.save();
  roundRectPath(ctx, ix, iy, iw, ih, INNER_R);
  ctx.clip();

  // Pattern backdrop per archetype
  if (archetype === 'telemetry') {
    ctx.strokeStyle = rgba(ink, 0.08);
    ctx.lineWidth = 1;
    for (let gx = ix; gx <= ix + iw; gx += 24) {
      ctx.beginPath();
      ctx.moveTo(gx, iy);
      ctx.lineTo(gx, iy + ih);
      ctx.stroke();
    }
    for (let gy = iy; gy <= iy + ih; gy += 24) {
      ctx.beginPath();
      ctx.moveTo(ix, gy);
      ctx.lineTo(ix + iw, gy);
      ctx.stroke();
    }
  } else if (archetype === 'schematic') {
    ctx.fillStyle = rgba(ink, 0.14);
    for (let gx = ix + 14; gx < ix + iw; gx += 28) {
      for (let gy = iy + 14; gy < iy + ih; gy += 28) {
        ctx.fillRect(gx - 1, gy - 1, 2, 2);
      }
    }
  } else {
    // interface subtle horizontal hairline rules
    ctx.strokeStyle = rgba(ink, 0.06);
    ctx.lineWidth = 1;
    for (let gy = iy + 32; gy < iy + ih; gy += 32) {
      ctx.beginPath();
      ctx.moveTo(ix, gy);
      ctx.lineTo(ix + iw, gy);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Inner frame stroke & corner ticks
  roundRectPath(ctx, ix, iy, iw, ih, INNER_R);
  ctx.strokeStyle = rgba(ink, 0.24);
  ctx.lineWidth = 1.5;
  ctx.stroke();

  drawCrosshairs(ctx, ix, iy, iw, ih, rgba(ink, 0.36));
}

function drawCommonChrome(ctx, project) {
  const { num, category, name, headline, ink, cardMetricChip, cardFooterSpec } = project;
  const padX = MARGIN + 34;
  const topY = MARGIN + 46;
  const rightEdge = CARD_W - MARGIN - 34;

  // Unboxed monospace header metadata (no pills above/beside headlines)
  ctx.save();
  ctx.font = '600 18px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = rgba(ink, 0.82);
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(`${num} / ${category.toUpperCase()}`, padX, topY);
  ctx.textAlign = 'right';
  ctx.fillText(cardMetricChip, rightEdge, topY);
  ctx.restore();

  // Headline at bottom-left
  const maxHeadlineW = 540;
  const fontSize = fitText(ctx, headline, maxHeadlineW, 70, 700);
  const lineHeight = Math.round(fontSize * 0.96);
  const footerY = CARD_H - MARGIN - 34;
  const headlineBottom = footerY - 46;
  const startY = headlineBottom - (headline.length - 1) * lineHeight;

  ctx.save();
  ctx.fillStyle = ink;
  ctx.font = `700 ${fontSize}px "Space Grotesk", system-ui, sans-serif`;
  ctx.textBaseline = 'alphabetic';
  headline.forEach((line, i) => {
    ctx.fillText(line, padX, startY + i * lineHeight);
  });

  // Footer with project name + spec
  ctx.font = '700 20px "Space Grotesk", system-ui, sans-serif';
  ctx.fillStyle = ink;
  ctx.fillText(name, padX, footerY - 1);

  ctx.font = '500 15px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = rgba(ink, 0.72);
  ctx.textAlign = 'right';
  ctx.fillText(cardFooterSpec, rightEdge, footerY - 1);
  ctx.restore();
}

function drawVizPanel(ctx, x, y, w, h, ink, darkArt) {
  roundRectPath(ctx, x, y, w, h, 16);
  ctx.fillStyle = darkArt ? 'rgba(6, 10, 18, 0.54)' : rgba(ink, 0.08);
  ctx.fill();
  ctx.strokeStyle = rgba(ink, 0.22);
  ctx.lineWidth = 1.25;
  ctx.stroke();
}

function drawProjectMotif(ctx, project) {
  const { id, ink, darkArt, accent } = project;
  const vx = 556;
  const vy = 120;
  const vw = 406;
  const vh = 376;

  ctx.save();
  drawVizPanel(ctx, vx, vy, vw, vh, ink, darkArt);

  const labelFont = '600 14px "JetBrains Mono", ui-monospace, monospace';
  const subFont = '500 13px "JetBrains Mono", ui-monospace, monospace';
  const strokeMain = ink;
  const strokeSoft = rgba(ink, 0.35);
  const fillSoft = rgba(ink, 0.14);

  if (id === 'nirnay') {
    // Softmax probability bars + <28ms latency marker
    ctx.font = labelFont;
    ctx.fillStyle = rgba(ink, 0.8);
    ctx.fillText('OPTION PROJECTION / LOGITS', vx + 22, vy + 34);

    const probs = [
      { k: 'P(accept)', v: 0.91 },
      { k: 'P(defer)', v: 0.06 },
      { k: 'P(reject)', v: 0.03 },
      { k: 'S1MB_noul', v: 0.78 },
      { k: 'S1MB_choice', v: 0.64 },
    ];
    probs.forEach((row, i) => {
      const ry = vy + 64 + i * 38;
      ctx.font = subFont;
      ctx.fillStyle = rgba(ink, 0.78);
      ctx.fillText(row.k, vx + 22, ry + 14);
      const bx = vx + 132;
      const bw = 248;
      roundRectPath(ctx, bx, ry + 2, bw, 16, 8);
      ctx.fillStyle = fillSoft;
      ctx.fill();
      roundRectPath(ctx, bx, ry + 2, bw * row.v, 16, 8);
      ctx.fillStyle = i === 0 ? ink : rgba(ink, 0.72);
      ctx.fill();
    });

    // Latency spike baseline
    const ly = vy + 278;
    ctx.font = subFont;
    ctx.fillStyle = rgba(ink, 0.75);
    ctx.fillText('LATENCY HISTOGRAM (<28ms)', vx + 22, ly);
    const bars = [10, 22, 48, 76, 88, 62, 28, 16, 10, 7, 5];
    bars.forEach((bh, i) => {
      const bx = vx + 24 + i * 32;
      const barH = bh * 0.68;
      ctx.fillStyle = i === 4 ? ink : rgba(ink, 0.45);
      roundRectPath(ctx, bx, vy + 352 - barH, 22, barH, 4);
      ctx.fill();
    });
    ctx.strokeStyle = ink;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(vx + 24 + 4 * 32 + 11, vy + 286);
    ctx.lineTo(vx + 24 + 4 * 32 + 11, vy + 356);
    ctx.stroke();
    ctx.setLineDash([]);
  } else if (id === 'vak') {
    // 11.67 -> 10.22 validation perplexity curve + checkpoints
    ctx.font = labelFont;
    ctx.fillStyle = rgba(ink, 0.84);
    ctx.fillText('SCALING CURVE / VAL PPL', vx + 22, vy + 34);

    // Axes
    const ax = vx + 46;
    const ay = vy + 68;
    const aw = vw - 76;
    const ah = 216;
    ctx.strokeStyle = strokeSoft;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(ax, ay + ah);
    ctx.lineTo(ax + aw, ay + ah);
    ctx.stroke();

    // 28.3M dashed curve
    ctx.strokeStyle = rgba(ink, 0.45);
    ctx.setLineDash([6, 5]);
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(ax, ay + 18);
    ctx.bezierCurveTo(ax + aw * 0.25, ay + 78, ax + aw * 0.6, ay + 106, ax + aw, ay + 118);
    ctx.stroke();
    ctx.setLineDash([]);

    // 54.9M solid curve
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(ax, ay + 36);
    ctx.bezierCurveTo(ax + aw * 0.25, ay + 118, ax + aw * 0.58, ay + 162, ax + aw, ay + 184);
    ctx.stroke();

    // Checkpoint nodes
    const pt28 = [ax + aw, ay + 118];
    const pt55 = [ax + aw, ay + 184];
    [
      [pt28[0], pt28[1], '28.3M: 11.67'],
      [pt55[0], pt55[1], '54.9M: 10.22'],
    ].forEach(([px, py, lbl]) => {
      ctx.beginPath();
      ctx.arc(px - 6, py, 6, 0, Math.PI * 2);
      ctx.fillStyle = ink;
      ctx.fill();
      ctx.font = subFont;
      ctx.fillStyle = ink;
      ctx.textAlign = 'right';
      ctx.fillText(lbl, px - 18, py - 10);
    });
    ctx.textAlign = 'left';

    // Token matrix block
    ctx.font = subFont;
    ctx.fillStyle = rgba(ink, 0.78);
    ctx.fillText('GQA 4:1, RoPE θ=10k, 1.0B TOK', vx + 22, vy + 324);
    ctx.fillText('MUON LR=0.02 + ADAMW LR=0.002', vx + 22, vy + 348);
  } else if (id === 'linksentry') {
    // ROC-AUC 0.9913 curve + 7-category feature bars
    ctx.font = labelFont;
    ctx.fillStyle = rgba(ink, 0.84);
    ctx.fillText('ROC CURVE / AUC 0.9913', vx + 22, vy + 34);

    const rx = vx + 34;
    const ry = vy + 58;
    const rw = 160;
    const rh = 160;
    ctx.strokeStyle = strokeSoft;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(rx, ry, rw, rh);
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(rx, ry + rh);
    ctx.lineTo(rx + rw, ry);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = ink;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(rx, ry + rh);
    ctx.quadraticCurveTo(rx + 6, ry + 8, rx + rw, ry);
    ctx.stroke();

    // 7-category feature bars on right
    const cats = ['Lexical', 'Domain', 'Path', 'Query', 'Entropy', 'SSL/DNS', 'Host'];
    const vals = [0.92, 0.84, 0.76, 0.68, 0.89, 0.74, 0.62];
    cats.forEach((c, i) => {
      const cy = vy + 64 + i * 24;
      ctx.font = '500 12px "JetBrains Mono", monospace';
      ctx.fillStyle = rgba(ink, 0.8);
      ctx.fillText(c, vx + 214, cy + 10);
      roundRectPath(ctx, vx + 278, cy + 1, 104 * vals[i], 11, 5);
      ctx.fillStyle = i % 2 === 0 ? ink : rgba(ink, 0.68);
      ctx.fill();
    });

    ctx.font = subFont;
    ctx.fillStyle = rgba(ink, 0.82);
    ctx.fillText('57K+ URL CORPUS, 111 FEATURES', vx + 22, vy + 286);
    ctx.fillText('RF + XGBOOST + LIGHTGBM (95.76%)', vx + 22, vy + 312);
    ctx.fillText('SSRF-SAFE WHOIS / SSL PROBE', vx + 22, vy + 338);
  } else if (id === 'knight') {
    // 127.0.0.1 hub + LangGraph, llama.cpp, ONNX 384d, Whistle + NetGuard ring
    ctx.font = labelFont;
    ctx.fillStyle = rgba(ink, 0.84);
    ctx.fillText('LOOPBACK TOPOLOGY / NETGUARD', vx + 22, vy + 34);

    const cx = vx + vw / 2;
    const cy = vy + 206;
    ctx.strokeStyle = strokeSoft;
    ctx.lineWidth = 1.75;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.arc(cx, cy, 134, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    const nodes = [
      [cx - 104, cy - 82, 'LangGraph'],
      [cx + 104, cy - 82, 'llama.cpp'],
      [cx - 104, cy + 82, 'ONNX 384d'],
      [cx + 104, cy + 82, 'Whistle'],
    ];

    ctx.strokeStyle = rgba(ink, 0.55);
    ctx.lineWidth = 2;
    nodes.forEach(([nx, ny]) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(nx, ny);
      ctx.stroke();
    });

    // Center hub
    roundRectPath(ctx, cx - 64, cy - 22, 128, 44, 12);
    ctx.fillStyle = ink;
    ctx.fill();
    ctx.font = '700 15px "JetBrains Mono", monospace';
    ctx.fillStyle = accent;
    ctx.textAlign = 'center';
    ctx.fillText('127.0.0.1', cx, cy + 5);

    nodes.forEach(([nx, ny, lbl]) => {
      roundRectPath(ctx, nx - 52, ny - 18, 104, 36, 10);
      ctx.fillStyle = darkArt ? '#161B26' : rgba(ink, 0.14);
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.font = '600 13px "JetBrains Mono", monospace';
      ctx.fillStyle = ink;
      ctx.fillText(lbl, nx, ny + 4);
    });
    ctx.textAlign = 'left';
  } else if (id === 'malwaredna') {
    // Directed lineage graph + 0-10 risk ring
    ctx.font = labelFont;
    ctx.fillStyle = rgba(ink, 0.86);
    ctx.fillText('ETW-TI LINEAGE / MEMGRAPH', vx + 22, vy + 34);

    const chain = [
      [vx + 86, vy + 102, 'explorer.exe'],
      [vx + 224, vy + 162, 'svchost_inj'],
      [vx + 132, vy + 242, 'crypt32.dll'],
      [vx + 306, vy + 242, 'YARA ALERT'],
    ];
    const edges = [
      [0, 1],
      [1, 2],
      [1, 3],
    ];
    ctx.strokeStyle = rgba(ink, 0.65);
    ctx.lineWidth = 2.2;
    edges.forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(chain[a][0], chain[a][1]);
      ctx.lineTo(chain[b][0], chain[b][1]);
      ctx.stroke();
    });

    chain.forEach(([nx, ny, lbl], i) => {
      const isAlert = i === 3;
      roundRectPath(ctx, nx - 64, ny - 18, 128, 36, 8);
      ctx.fillStyle = isAlert ? accent : 'rgba(15, 23, 42, 0.85)';
      ctx.fill();
      ctx.strokeStyle = isAlert ? ink : rgba(ink, 0.45);
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.font = '600 12.5px "JetBrains Mono", monospace';
      ctx.fillStyle = ink;
      ctx.textAlign = 'center';
      ctx.fillText(lbl, nx, ny + 4);
    });
    ctx.textAlign = 'left';

    // Risk score gauge bottom
    ctx.beginPath();
    ctx.arc(vx + 72, vy + 322, 28, 0, Math.PI * 2);
    ctx.strokeStyle = rgba(ink, 0.25);
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(vx + 72, vy + 322, 28, -Math.PI / 2, Math.PI * 1.18);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.font = '700 14px "JetBrains Mono", monospace';
    ctx.fillStyle = ink;
    ctx.textAlign = 'center';
    ctx.fillText('9.2', vx + 72, vy + 327);
    ctx.textAlign = 'left';
    ctx.font = subFont;
    ctx.fillStyle = rgba(ink, 0.8);
    ctx.fillText('PROCESS HOLLOWING / SIDELOAD', vx + 116, vy + 318);
    ctx.fillText('REDPANDA -> MEMGRAPH WAR ROOM', vx + 116, vy + 340);
  } else if (id === 'gitsafe') {
    // Staged diff + redaction bar + entropy meter
    ctx.font = labelFont;
    ctx.fillStyle = rgba(ink, 0.85);
    ctx.fillText('PRE-COMMIT DIFF AUDIT / 24 RULES', vx + 22, vy + 34);

    const lines = [
      '  const cfg = loadEnv();',
      '- const token = "ghp_9xK2...";',
      '+ const token = env.GH_TOKEN;',
      '  verifySignature(payload);',
    ];
    lines.forEach((line, i) => {
      const ly = vy + 66 + i * 38;
      if (i === 1) {
        roundRectPath(ctx, vx + 18, ly - 6, vw - 36, 30, 6);
        ctx.fillStyle = rgba(ink, 0.16);
        ctx.fill();
      }
      ctx.font = '500 14px "JetBrains Mono", monospace';
      ctx.fillStyle = i === 1 ? ink : rgba(ink, 0.78);
      ctx.fillText(line, vx + 24, ly + 14);
    });

    // Entropy threshold bar
    ctx.font = subFont;
    ctx.fillStyle = rgba(ink, 0.84);
    ctx.fillText('SHANNON ENTROPY > THRESHOLD', vx + 22, vy + 252);
    roundRectPath(ctx, vx + 22, vy + 270, vw - 44, 20, 10);
    ctx.fillStyle = fillSoft;
    ctx.fill();
    roundRectPath(ctx, vx + 22, vy + 270, (vw - 44) * 0.82, 20, 10);
    ctx.fillStyle = ink;
    ctx.fill();
    ctx.fillText('BLOCKED IN <100ms, SARIF / JSON', vx + 22, vy + 326);
    ctx.fillText('AWS, GITHUB, STRIPE, JWT, DB URI', vx + 22, vy + 350);
  } else if (id === 'cryptlock') {
    // Concentric AES-256-GCM / Argon2id block lattice + stego wave
    ctx.font = labelFont;
    ctx.fillStyle = rgba(ink, 0.85);
    ctx.fillText('AES-256-GCM / ARGON2ID LATTICE', vx + 22, vy + 34);

    const gx = vx + 40;
    const gy = vy + 66;
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 6; c++) {
        const active = (r + c) % 2 === 0 || (r === 1 && c === 2);
        roundRectPath(ctx, gx + c * 56, gy + r * 44, 46, 34, 6);
        ctx.fillStyle = active ? rgba(ink, 0.24) : fillSoft;
        ctx.fill();
        ctx.strokeStyle = rgba(ink, 0.45);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // Steganographic carrier wave
    ctx.font = subFont;
    ctx.fillStyle = rgba(ink, 0.82);
    ctx.fillText('IMAGE STEGO CARRIER / V4 METADATA', vx + 22, vy + 274);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let px = 0; px <= vw - 48; px += 4) {
      const yOff = Math.sin(px * 0.055) * 18 * Math.cos(px * 0.015);
      if (px === 0) ctx.moveTo(vx + 24 + px, vy + 320 + yOff);
      else ctx.lineTo(vx + 24 + px, vy + 320 + yOff);
    }
    ctx.stroke();
  } else if (id === 'whisper') {
    // Dual peer browser nodes + WebRTC tunnel + 4-Word BIP39 SAS ring
    ctx.font = labelFont;
    ctx.fillStyle = rgba(ink, 0.88);
    ctx.fillText('WEBRTC P2P / BIP39 SAS VERIFY', vx + 22, vy + 34);

    const p1 = [vx + 84, vy + 132];
    const p2 = [vx + vw - 84, vy + 132];
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(p1[0] + 44, p1[1]);
    ctx.lineTo(p2[0] - 44, p2[1]);
    ctx.stroke();
    ctx.setLineDash([]);

    [
      [p1[0], p1[1], 'PEER A'],
      [p2[0], p2[1], 'PEER B'],
    ].forEach(([px, py, lbl]) => {
      roundRectPath(ctx, px - 46, py - 24, 92, 48, 12);
      ctx.fillStyle = rgba(ink, 0.14);
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.font = '700 13px "JetBrains Mono", monospace';
      ctx.fillStyle = ink;
      ctx.textAlign = 'center';
      ctx.fillText(lbl, px, py + 5);
    });
    ctx.textAlign = 'left';

    // SAS ring
    const rx = vx + vw / 2;
    const ry = vy + 258;
    ctx.beginPath();
    ctx.arc(rx, ry, 54, 0, Math.PI * 2);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillStyle = ink;
    ctx.textAlign = 'center';
    ctx.fillText('4-WORD SAS', rx, ry - 4);
    ctx.font = '500 11.5px "JetBrains Mono", monospace';
    ctx.fillStyle = rgba(ink, 0.8);
    ctx.fillText('DTLS + PBKDF2', rx, ry + 16);
    ctx.textAlign = 'left';

    ctx.font = subFont;
    ctx.fillText('128-BIT ROOM SECRET, 250 KB IN-MEM', vx + 22, vy + 350);
  } else if (id === 'pitch') {
    // Ctrl + Win keycaps + symmetrical speech waveform + ~17 MB tag
    ctx.font = labelFont;
    ctx.fillStyle = rgba(ink, 0.86);
    ctx.fillText('LOW-LEVEL HOOK / PUSH TO TALK', vx + 22, vy + 34);

    const drawKey = (kx, ky, kw, lbl) => {
      roundRectPath(ctx, kx, ky, kw, 56, 12);
      ctx.fillStyle = rgba(ink, 0.14);
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = '700 18px "JetBrains Mono", monospace';
      ctx.fillStyle = ink;
      ctx.textAlign = 'center';
      ctx.fillText(lbl, kx + kw / 2, ky + 34);
    };
    drawKey(vx + 56, vy + 74, 112, 'CTRL');
    ctx.font = '700 22px "Space Grotesk", sans-serif';
    ctx.fillStyle = ink;
    ctx.textAlign = 'center';
    ctx.fillText('+', vx + 196, vy + 109);
    drawKey(vx + 224, vy + 74, 118, 'WIN');
    ctx.textAlign = 'left';

    // Symmetrical speech waveform
    const wy = vy + 226;
    const heights = [12, 22, 36, 58, 42, 74, 92, 68, 46, 84, 62, 38, 24, 14];
    heights.forEach((wh, i) => {
      const bx = vx + 44 + i * 23;
      roundRectPath(ctx, bx, wy - wh / 2, 14, wh, 7);
      ctx.fillStyle = i % 3 === 0 ? ink : rgba(ink, 0.65);
      ctx.fill();
    });

    ctx.font = subFont;
    ctx.fillStyle = rgba(ink, 0.82);
    ctx.fillText('WHISTLE ~17 MB + GROQ WHISPER', vx + 22, vy + 324);
    ctx.fillText('LOCAL S1-MINI GRAMMAR POLISH', vx + 22, vy + 348);
  } else if (id === 'delve') {
    // Modular AST tree nodes + 0-100 codebase health gauge
    ctx.font = labelFont;
    ctx.fillStyle = rgba(ink, 0.86);
    ctx.fillText('TREE-SITTER AST / HEALTH GAUGE', vx + 22, vy + 34);

    // AST tree left
    const ast = [
      [vx + 98, vy + 94, 'Program'],
      [vx + 56, vy + 174, 'Import'],
      [vx + 144, vy + 174, 'FnDecl'],
      [vx + 100, vy + 250, 'Complexity'],
    ];
    ctx.strokeStyle = rgba(ink, 0.5);
    ctx.lineWidth = 1.8;
    [
      [0, 1],
      [0, 2],
      [2, 3],
    ].forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(ast[a][0], ast[a][1]);
      ctx.lineTo(ast[b][0], ast[b][1]);
      ctx.stroke();
    });
    ast.forEach(([nx, ny, lbl]) => {
      roundRectPath(ctx, nx - 44, ny - 15, 88, 30, 8);
      ctx.fillStyle = ink;
      ctx.fill();
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = accent;
      ctx.textAlign = 'center';
      ctx.fillText(lbl, nx, ny + 4);
    });
    ctx.textAlign = 'left';

    // Gauge right
    const gx = vx + 306;
    const gy = vy + 172;
    ctx.beginPath();
    ctx.arc(gx, gy, 62, 0, Math.PI * 2);
    ctx.strokeStyle = rgba(ink, 0.22);
    ctx.lineWidth = 12;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(gx, gy, 62, -Math.PI / 2, Math.PI * 1.15);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 12;
    ctx.stroke();
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.fillStyle = ink;
    ctx.textAlign = 'center';
    ctx.fillText('94', gx, gy + 8);
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.fillText('/100', gx, gy + 26);
    ctx.textAlign = 'left';

    ctx.font = subFont;
    ctx.fillStyle = rgba(ink, 0.82);
    ctx.fillText('DEAD CODE, DUPLICATES, ZERO CFG', vx + 22, vy + 332);
  } else if (id === 're-invoice') {
    // A4 invoice grid silhouette + FTS5 instant search bar
    ctx.font = labelFont;
    ctx.fillStyle = rgba(ink, 0.88);
    ctx.fillText('FTS5 SEARCH / A4 / A5 INVOICE', vx + 22, vy + 34);

    // Search bar wireframe
    roundRectPath(ctx, vx + 22, vy + 58, vw - 44, 38, 10);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fill();
    ctx.strokeStyle = rgba(ink, 0.45);
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillStyle = rgba(ink, 0.86);
    ctx.fillText('FTS5> MCB 32A, Schneider (1.2ms)', vx + 36, vy + 82);

    // A4 sheet silhouette
    const sx = vx + 58;
    const sy = vy + 118;
    const sw = vw - 116;
    const sh = 230;
    roundRectPath(ctx, sx, sy, sw, sh, 10);
    ctx.fillStyle = 'rgba(248, 250, 252, 0.1)';
    ctx.fill();
    ctx.strokeStyle = rgba(ink, 0.35);
    ctx.stroke();

    // Invoice table lines
    ctx.fillStyle = rgba(ink, 0.82);
    ctx.fillRect(sx + 20, sy + 24, 96, 10);
    ctx.fillStyle = rgba(ink, 0.36);
    ctx.fillRect(sx + 20, sy + 44, 152, 6);
    for (let r = 0; r < 4; r++) {
      const ry = sy + 76 + r * 32;
      ctx.fillStyle = rgba(ink, r === 0 ? 0.32 : 0.16);
      ctx.fillRect(sx + 20, ry, sw - 40, 18);
    }
  } else {
    // 30Day: 6x5 (30-day) contribution heatmap matrix + Ctrl+K command pill
    ctx.font = labelFont;
    ctx.fillStyle = rgba(ink, 0.88);
    ctx.fillText('30-DAY MATRIX / CTRL+K PALETTE', vx + 22, vy + 34);

    roundRectPath(ctx, vx + 24, vy + 58, vw - 48, 36, 10);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.fill();
    ctx.strokeStyle = rgba(ink, 0.45);
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillStyle = ink;
    ctx.fillText('> Ctrl+K  Jump to Sprint Day 18', vx + 40, vy + 81);

    // 6 x 5 matrix
    const opacities = [
      0.9, 0.65, 0.95, 0.4, 0.85, 0.9,
      0.7, 0.92, 0.55, 0.88, 0.95, 0.75,
      0.45, 0.8, 0.9, 0.95, 0.6, 0.85,
      0.95, 0.72, 0.88, 0.5, 0.92, 0.8,
      0.62, 0.9, 0.78, 0.95, 0.3, 0.25,
    ];
    const startX = vx + 42;
    const startY = vy + 120;
    const cell = 42;
    const gap = 12;
    opacities.forEach((op, idx) => {
      const col = idx % 6;
      const row = Math.floor(idx / 6);
      roundRectPath(ctx, startX + col * (cell + gap), startY + row * (cell + gap - 4), cell, cell - 6, 8);
      ctx.fillStyle = rgba(ink, op);
      ctx.fill();
    });
  }

  ctx.restore();
}

export function renderCardCanvas(project, existingCanvas = null) {
  const canvas = existingCanvas || document.createElement('canvas');
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext('2d');
  drawSurface(ctx, project);
  drawProjectMotif(ctx, project);
  drawCommonChrome(ctx, project);
  return canvas;
}

export function createAllCardCanvases(projects) {
  return projects.map((project) => renderCardCanvas(project));
}
