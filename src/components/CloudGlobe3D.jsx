'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCw, Pause, Play, Sparkles } from 'lucide-react';

const GLOBE_SKILLS = [
  { name: 'AWS EC2', category: 'Cloud', color: '#f59e0b', detail: 'Compute instances & deployment target' },
  { name: 'AWS S3', category: 'Cloud', color: '#f59e0b', detail: 'Artifact & static asset object storage' },
  { name: 'IAM & VPC', category: 'Cloud', color: '#fbbf24', detail: 'Access policies & virtual private networks' },
  { name: 'GitHub Actions', category: 'CI/CD', color: '#38bdf8', detail: 'Automated YAML workflows targeting AWS' },
  { name: 'Docker', category: 'Containers', color: '#38bdf8', detail: 'Portable container builds & Compose stacks' },
  { name: 'Kubernetes', category: 'Orchestration', color: '#60a5fa', detail: 'Pods, services & declarative scheduling' },
  { name: 'Terraform', category: 'IaC', color: '#a78bfa', detail: 'Infrastructure as Code fundamentals' },
  { name: 'Linux (Ubuntu)', category: 'OS', color: '#34d399', detail: 'Server administration & shell tooling' },
  { name: 'Bash', category: 'Scripting', color: '#34d399', detail: 'Build & deployment automation scripts' },
  { name: 'Git & GitHub', category: 'VCS', color: '#f472b6', detail: 'Branching, PRs & release coordination' },
  { name: 'Jenkins', category: 'CI/CD', color: '#fb7185', detail: 'Pipeline jobs & build automation familiarity' },
  { name: 'Node.js', category: 'Backend', color: '#4ade80', detail: 'REST APIs & backend services' },
  { name: 'React.js', category: 'Frontend', color: '#38bdf8', detail: 'Component-driven web interfaces' },
  { name: 'MySQL', category: 'Database', color: '#fbbf24', detail: 'Relational schema & data persistence' },
  { name: 'Python', category: 'Scripting', color: '#a78bfa', detail: 'Automation basics & algorithmic coding' },
  { name: 'Vercel', category: 'Hosting', color: '#e2e8f0', detail: '3-tier frontend deployment & edge hosting' },
];

const REGIONS = [
  { label: 'Bhopal HQ', lat: 23.26, lon: 77.41, color: '#34d399' },
  { label: 'ap-south-1', lat: 19.07, lon: 72.87, color: '#38bdf8' },
  { label: 'us-east-1', lat: 38.9, lon: -77.03, color: '#f59e0b' },
  { label: 'eu-west-1', lat: 53.35, lon: -6.26, color: '#a78bfa' },
  { label: 'ap-southeast-1', lat: 1.35, lon: 103.82, color: '#34d399' },
];

// Deterministic landmass-inspired dot clusters on sphere so the globe looks like Earth
function generateGlobeDots() {
  const dots = [];
  const total = 420;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < total; i += 1) {
    const y = 1 - (i / (total - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;

    // Pseudo-continental mask so dots cluster organically like continents
    const lat = Math.asin(y);
    const lon = Math.atan2(z, x);
    const wave =
      Math.sin(lon * 2.3 + 0.6) * Math.cos(lat * 2.1) +
      0.5 * Math.cos(lon * 4.1 - lat * 3.2);
    const isLand = wave > -0.15;

    dots.push({ x, y, z, isLand });
  }
  return dots;
}

// Distribute skills evenly on an outer Fibonacci orbital sphere
function generateSkillPoints(list) {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  return list.map((skill, idx) => {
    const y = 1 - (idx / (list.length - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = goldenAngle * idx;
    return {
      ...skill,
      ox: Math.cos(theta) * r,
      oy: y,
      oz: Math.sin(theta) * r,
    };
  });
}

function latLonToVec(latDeg, lonDeg) {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return {
    x: Math.cos(lat) * Math.cos(lon),
    y: Math.sin(lat),
    z: Math.cos(lat) * Math.sin(lon),
  };
}

function rotatePoint(x, y, z, rx, ry) {
  // Rotate around Y (yaw)
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;

  // Rotate around X (pitch)
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

export default function CloudGlobe3D({ burstTrigger = 0 }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  const [autoSpin, setAutoSpin] = useState(true);
  const [selectedSkill, setSelectedSkill] = useState(GLOBE_SKILLS[0]);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const stateRef = useRef({
    rx: 0.28,
    ry: -0.6,
    vx: 0,
    vy: 0.0042,
    dragging: false,
    lastX: 0,
    lastY: 0,
    pointerX: -9999,
    pointerY: -9999,
    autoSpin: true,
    projectedSkills: [],
    arcBoost: 0,
  });

  useEffect(() => {
    stateRef.current.autoSpin = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    if (burstTrigger > 0) {
      stateRef.current.arcBoost = 90;
      stateRef.current.vy += 0.015;
    }
  }, [burstTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = containerRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext('2d');
    const dots = generateGlobeDots();
    const skillNodes = generateSkillPoints(GLOBE_SKILLS);
    const regionNodes = REGIONS.map((r) => ({
      ...r,
      vec: latLonToVec(r.lat, r.lon),
    }));

    const arcs = [
      { from: 0, to: 1, progress: 0.1, speed: 0.011 },
      { from: 1, to: 2, progress: 0.45, speed: 0.009 },
      { from: 1, to: 3, progress: 0.72, speed: 0.01 },
      { from: 0, to: 4, progress: 0.3, speed: 0.012 },
    ];

    let width = 520;
    let height = 520;
    let dpr = 1;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(300, rect.width);
      height = Math.max(360, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId;
    let time = 0;

    const render = () => {
      time += 1;
      const st = stateRef.current;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const globeR = Math.min(width, height) * 0.29;
      const orbitR = globeR * 1.43;

      if (!st.dragging) {
        if (st.autoSpin) {
          const targetVy = st.hoveredSkill ? 0.0012 : 0.0044;
          st.vy += (targetVy - st.vy) * 0.05;
        } else {
          st.vy *= 0.94;
        }
        st.vx *= 0.92;
        st.rx = Math.max(-1.1, Math.min(1.1, st.rx + st.vx));
        st.ry += st.vy;
      }

      if (st.arcBoost > 0) st.arcBoost -= 1;

      // 1. Outer Atmospheric Halo & Orbital Ring
      const atmosphere = ctx.createRadialGradient(
        cx - globeR * 0.22,
        cy - globeR * 0.22,
        globeR * 0.2,
        cx,
        cy,
        globeR * 1.45
      );
      atmosphere.addColorStop(0, 'rgba(56, 189, 248, 0.20)');
      atmosphere.addColorStop(0.5, 'rgba(16, 185, 129, 0.09)');
      atmosphere.addColorStop(1, 'rgba(5, 8, 17, 0)');
      ctx.fillStyle = atmosphere;
      ctx.beginPath();
      ctx.arc(cx, cy, globeR * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Core Planet Sphere Shading
      const sphereGrad = ctx.createRadialGradient(
        cx - globeR * 0.35,
        cy - globeR * 0.35,
        globeR * 0.1,
        cx,
        cy,
        globeR
      );
      sphereGrad.addColorStop(0, 'rgba(20, 42, 74, 0.9)');
      sphereGrad.addColorStop(0.65, 'rgba(9, 18, 36, 0.94)');
      sphereGrad.addColorStop(1, 'rgba(5, 10, 22, 0.98)');
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, globeR, 0, Math.PI * 2);
      ctx.fill();

      // Crisp Glowing Rim
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.38)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, globeR, 0, Math.PI * 2);
      ctx.stroke();

      // Subtle Tilted Orbital Ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.28);
      ctx.scale(1, 0.32);
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.18)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, orbitR * 1.04, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 2. Wireframe Latitude Rings on the Globe
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.09)';
      ctx.lineWidth = 0.8;
      [-0.5, 0, 0.5].forEach((latY) => {
        const ringR = Math.sqrt(1 - latY * latY) * globeR;
        const projPoints = [];
        for (let a = 0; a <= 36; a += 1) {
          const ang = (a / 36) * Math.PI * 2;
          const pt = rotatePoint(
            Math.cos(ang) * Math.sqrt(1 - latY * latY),
            latY,
            Math.sin(ang) * Math.sqrt(1 - latY * latY),
            st.rx,
            st.ry
          );
          if (pt.z > -0.15) {
            projPoints.push({ x: cx + pt.x * globeR, y: cy + pt.y * globeR, z: pt.z });
          } else {
            projPoints.push(null);
          }
        }
        ctx.beginPath();
        let drawing = false;
        projPoints.forEach((p) => {
          if (!p) {
            drawing = false;
            return;
          }
          if (!drawing) {
            ctx.moveTo(p.x, p.y);
            drawing = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        });
        ctx.stroke();
        void ringR;
      });

      // 3. Globe Dot-Matrix Continents
      dots.forEach((d) => {
        const p = rotatePoint(d.x, d.y, d.z, st.rx, st.ry);
        if (p.z < -0.2) return;
        const depth = (p.z + 1) / 2;
        const sx = cx + p.x * globeR;
        const sy = cy + p.y * globeR;

        if (d.isLand) {
          ctx.fillStyle = `rgba(56, 189, 248, ${0.18 + depth * 0.65})`;
          ctx.beginPath();
          ctx.arc(sx, sy, 1.0 + depth * 1.2, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.z > 0.1) {
          ctx.fillStyle = `rgba(148, 163, 184, ${depth * 0.16})`;
          ctx.beginPath();
          ctx.arc(sx, sy, 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 4. Great-Circle Cloud Deployment Arcs Across Globe
      arcs.forEach((arc) => {
        const speedMult = st.arcBoost > 0 ? 2.4 : 1;
        arc.progress = (arc.progress + arc.speed * speedMult) % 1;

        const aVec = regionNodes[arc.from].vec;
        const bVec = regionNodes[arc.to].vec;

        const arcSteps = 24;
        const pts = [];
        for (let s = 0; s <= arcSteps; s += 1) {
          const t = s / arcSteps;
          const ix = aVec.x * (1 - t) + bVec.x * t;
          const iy = aVec.y * (1 - t) + bVec.y * t;
          const iz = aVec.z * (1 - t) + bVec.z * t;
          const len = Math.hypot(ix, iy, iz) || 1;
          const lift = 1 + Math.sin(t * Math.PI) * 0.24;
          const rp = rotatePoint(
            (ix / len) * lift,
            (iy / len) * lift,
            (iz / len) * lift,
            st.rx,
            st.ry
          );
          pts.push({
            x: cx + rp.x * globeR,
            y: cy + rp.y * globeR,
            z: rp.z,
          });
        }

        ctx.beginPath();
        let started = false;
        pts.forEach((p) => {
          if (p.z < -0.1) {
            started = false;
            return;
          }
          if (!started) {
            ctx.moveTo(p.x, p.y);
            started = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        });
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.42)';
        ctx.lineWidth = 1.3;
        ctx.stroke();

        // Moving packet along arc
        const pIdx = Math.min(arcSteps, Math.floor(arc.progress * arcSteps));
        const pkt = pts[pIdx];
        if (pkt && pkt.z > -0.1) {
          ctx.beginPath();
          ctx.arc(pkt.x, pkt.y, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = '#34d399';
          ctx.shadowColor = '#34d399';
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // 5. Pulsing AWS / HQ Region Beacons
      regionNodes.forEach((reg) => {
        const p = rotatePoint(reg.vec.x, reg.vec.y, reg.vec.z, st.rx, st.ry);
        if (p.z < 0.05) return;
        const sx = cx + p.x * globeR;
        const sy = cy + p.y * globeR;
        const pulse = (Math.sin(time * 0.08) + 1) * 0.5;

        ctx.beginPath();
        ctx.arc(sx, sy, 3.5 + pulse * 4, 0, Math.PI * 2);
        ctx.strokeStyle = reg.color;
        ctx.globalAlpha = 0.55 - pulse * 0.4;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.globalAlpha = 1;

        ctx.beginPath();
        ctx.arc(sx, sy, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = reg.color;
        ctx.fill();
      });

      // 6. 3D Orbiting DevOps Skill Sphere (Sorted Back-to-Front)
      const projected = skillNodes.map((node) => {
        const p = rotatePoint(node.ox, node.oy, node.oz, st.rx, st.ry);
        const sx = cx + p.x * orbitR;
        const sy = cy + p.y * orbitR;
        const depth = (p.z + 1) / 2; // 0 (back) -> 1 (front)
        return {
          ...node,
          sx,
          sy,
          pz: p.z,
          depth,
        };
      });

      projected.sort((a, b) => a.pz - b.pz);
      st.projectedSkills = projected;

      let closestHover = null;
      let minHoverDist = 42;

      projected.forEach((item) => {
        const distPointer = Math.hypot(st.pointerX - item.sx, st.pointerY - item.sy);
        if (item.pz > -0.15 && distPointer < minHoverDist) {
          minHoverDist = distPointer;
          closestHover = item;
        }
      });

      st.hoveredSkill = closestHover;

      projected.forEach((item) => {
        const isHot =
          (closestHover && closestHover.name === item.name) ||
          (selectedSkill && selectedSkill.name === item.name && item.pz > 0.25);

        const alpha = Math.max(0.22, 0.25 + item.depth * 0.75);
        const fontSize = Math.round(10.5 + item.depth * 3.5);

        // Faint tether line connecting front-ish skill nodes to globe surface
        if (item.pz > 0.25) {
          const gx = cx + (item.sx - cx) * (globeR / orbitR);
          const gy = cy + (item.sy - cy) * (globeR / orbitR);
          ctx.beginPath();
          ctx.moveTo(gx, gy);
          ctx.lineTo(item.sx, item.sy);
          ctx.strokeStyle = isHot
            ? 'rgba(52, 211, 153, 0.45)'
            : 'rgba(148, 163, 184, 0.12)';
          ctx.lineWidth = isHot ? 1.2 : 0.7;
          ctx.stroke();
        }

        ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
        const textWidth = ctx.measureText(item.name).width;
        const pillW = textWidth + 16;
        const pillH = fontSize + 10;

        ctx.save();
        ctx.globalAlpha = isHot ? 1 : alpha;

        // Pill background
        ctx.fillStyle = isHot
          ? 'rgba(16, 185, 129, 0.25)'
          : 'rgba(11, 18, 32, 0.85)';
        ctx.strokeStyle = isHot ? '#34d399' : item.color;
        ctx.lineWidth = isHot ? 1.6 : 0.9;

        const rx = item.sx - pillW / 2;
        const ry = item.sy - pillH / 2;
        const r = 7;

        ctx.beginPath();
        ctx.moveTo(rx + r, ry);
        ctx.lineTo(rx + pillW - r, ry);
        ctx.quadraticCurveTo(rx + pillW, ry, rx + pillW, ry + r);
        ctx.lineTo(rx + pillW, ry + pillH - r);
        ctx.quadraticCurveTo(rx + pillW, ry + pillH, rx + pillW - r, ry + pillH);
        ctx.lineTo(rx + r, ry + pillH);
        ctx.quadraticCurveTo(rx, ry + pillH, rx, ry + pillH - r);
        ctx.lineTo(rx, ry + r);
        ctx.quadraticCurveTo(rx, ry, rx + r, ry);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Skill Label
        ctx.fillStyle = isHot ? '#ffffff' : '#e2e8f0';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.name, item.sx, item.sy + 0.5);
        ctx.restore();
      });

      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [selectedSkill]);

  const getPointerPos = (clientX, clientY) => {
    if (!canvasRef.current) return { x: -9999, y: -9999 };
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const handlePointerDown = (e) => {
    const st = stateRef.current;
    st.dragging = true;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
  };

  const handlePointerMove = (e) => {
    const st = stateRef.current;
    const pos = getPointerPos(e.clientX, e.clientY);
    st.pointerX = pos.x;
    st.pointerY = pos.y;

    if (st.hoveredSkill && (!hoveredSkill || hoveredSkill.name !== st.hoveredSkill.name)) {
      setHoveredSkill(st.hoveredSkill);
    } else if (!st.hoveredSkill && hoveredSkill) {
      setHoveredSkill(null);
    }

    if (!st.dragging) return;
    const dx = e.clientX - st.lastX;
    const dy = e.clientY - st.lastY;
    st.lastX = e.clientX;
    st.lastY = e.clientY;

    st.vy = -dx * 0.0045;
    st.vx = dy * 0.0045;
    st.ry += st.vy;
    st.rx = Math.max(-1.1, Math.min(1.1, st.rx + st.vx));
  };

  const handlePointerUp = () => {
    const st = stateRef.current;
    st.dragging = false;
    if (st.hoveredSkill) {
      setSelectedSkill(st.hoveredSkill);
    }
  };

  const handlePointerLeave = () => {
    const st = stateRef.current;
    st.dragging = false;
    st.pointerX = -9999;
    st.pointerY = -9999;
    setHoveredSkill(null);
  };

  const activeInfo = hoveredSkill || selectedSkill;

  return (
    <motion.div
      className="globe-stage-card"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="globe-topbar">
        <div className="globe-title-group">
          <span className="status-pulse" />
          <span className="globe-title-text">3D SKILL SPHERE // GLOBAL CLOUD MESH</span>
        </div>
        <div className="globe-controls">
          <button
            type="button"
            className="globe-ctrl-btn"
            onClick={() => setAutoSpin((p) => !p)}
            title={autoSpin ? 'Pause Rotation' : 'Resume Rotation'}
          >
            {autoSpin ? <Pause size={13} /> : <Play size={13} />}
            <span>{autoSpin ? 'Spinning' : 'Paused'}</span>
          </button>
          <button
            type="button"
            className="globe-ctrl-btn"
            onClick={() => {
              stateRef.current.arcBoost = 90;
              stateRef.current.vy = 0.025;
            }}
            title="Boost Deployment Arcs"
          >
            <RotateCw size={13} />
            <span>Pulse</span>
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        className="globe-canvas-wrap"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
      >
        <canvas ref={canvasRef} className="globe-canvas" />
        <span className="globe-drag-hint">Drag to rotate 360° • Click any orbiting skill</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeInfo.name}
          className="globe-skill-readout"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
        >
          <div className="readout-left">
            <span className="readout-badge" style={{ borderColor: activeInfo.color, color: activeInfo.color }}>
              <Sparkles size={11} />
              {activeInfo.category}
            </span>
            <strong className="readout-name">{activeInfo.name}</strong>
          </div>
          <p className="readout-detail">{activeInfo.detail}</p>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
