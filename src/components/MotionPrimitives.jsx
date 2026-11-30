'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useTransform,
  AnimatePresence,
} from 'framer-motion';

/* ==========================================================================
   1. Interactive Cloud Mesh / Packet Topology Canvas
   ========================================================================== */
export function TopologyCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;

    const pointer = { x: -9999, y: -9999 };
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const nodeCount = Math.min(58, Math.max(28, Math.floor(window.innerWidth / 26)));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1.2,
      hue: Math.random() > 0.5 ? '56, 189, 248' : '16, 185, 129',
    }));

    const packets = [];
    let tick = 0;

    const onMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const onMouseLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);

    const draw = () => {
      tick += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

        const dxP = pointer.x - n.x;
        const dyP = pointer.y - n.y;
        const distP = Math.hypot(dxP, dyP);
        if (distP < 180 && distP > 1) {
          n.x += (dxP / distP) * 0.35;
          n.y += (dyP / distP) * 0.35;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.hue}, 0.72)`;
        ctx.fill();
      }

      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 145) {
            const alpha = (1 - d / 145) * 0.22;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();

            if (tick % 90 === 0 && packets.length < 18 && Math.random() < 0.08) {
              packets.push({ a, b, t: 0, speed: 0.015 + Math.random() * 0.018 });
            }
          }
        }
      }

      for (let p = packets.length - 1; p >= 0; p -= 1) {
        const pkt = packets[p];
        pkt.t += pkt.speed;
        if (pkt.t >= 1) {
          packets.splice(p, 1);
          continue;
        }
        const px = pkt.a.x + (pkt.b.x - pkt.a.x) * pkt.t;
        const py = pkt.a.y + (pkt.b.y - pkt.a.y) * pkt.t;
        ctx.beginPath();
        ctx.arc(px, py, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = '#34d399';
        ctx.shadowColor = '#34d399';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      rafId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="topology-canvas" aria-hidden="true" />;
}

/* ==========================================================================
   2. DevOps Kernel Boot Sequence Preloader
   ========================================================================== */
export function BootLoader() {
  const [visible, setVisible] = useState(true);
  const [stepIndex, setStepIndex] = useState(0);

  const bootLines = [
    '[OK] Initializing AWS VPC & IAM Telemetry...',
    '[OK] Mounting GitHub Actions CI/CD Runners...',
    '[OK] Orchestrating Docker & Kubernetes Cluster...',
    '[READY] Launching Siddharth.DevOps Portfolio v2.0',
  ];

  useEffect(() => {
    const t1 = setTimeout(() => setStepIndex(1), 220);
    const t2 = setTimeout(() => setStepIndex(2), 460);
    const t3 = setTimeout(() => setStepIndex(3), 720);
    const tDone = setTimeout(() => setVisible(false), 1180);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(tDone);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="bootloader-overlay"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="bootloader-card">
            <div className="boot-header">
              <span className="boot-badge">SYSTEM BOOT // DEVOPS KERNEL</span>
              <button
                type="button"
                className="boot-skip"
                onClick={() => setVisible(false)}
              >
                Skip →
              </button>
            </div>
            <div className="boot-logs">
              {bootLines.slice(0, stepIndex + 1).map((line, i) => (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`boot-line ${i === bootLines.length - 1 ? 'boot-ready' : ''}`}
                >
                  {line}
                </motion.div>
              ))}
            </div>
            <div className="boot-progress-track">
              <motion.div
                className="boot-progress-fill"
                initial={{ width: '10%' }}
                animate={{ width: `${((stepIndex + 1) / bootLines.length) * 100}%` }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ==========================================================================
   3. Top Scroll Pipeline & Floating Section HUD
   ========================================================================== */
export function ScrollPipeline({ activeSection, sections }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.div className="scroll-pipeline-bar" style={{ scaleX }} aria-hidden="true" />
      <aside className="hud-rail" aria-label="Section progress HUD">
        {sections.map((sec) => (
          <button
            key={sec.id}
            type="button"
            onClick={() => scrollTo(sec.id)}
            className={`hud-dot-btn ${activeSection === sec.id ? 'active' : ''}`}
            aria-label={`Jump to ${sec.label}`}
            title={sec.label}
          >
            <span className="hud-dot-label">{sec.label}</span>
            <span className="hud-dot" />
          </button>
        ))}
      </aside>
    </>
  );
}

/* ==========================================================================
   4. Spotlight 3D Tilt Card
   ========================================================================== */
export function SpotlightCard({ children, className = '' }) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 200, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 200, damping: 24 });

  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const pctX = (x / rect.width) * 100;
    const pctY = (y / rect.height) * 100;

    mouseX.set(x);
    mouseY.set(y);
    rotateYRaw.set(((x - rect.width / 2) / rect.width) * 7);
    rotateXRaw.set(-((y - rect.height / 2) / rect.height) * 7);
    setGlow({ x: pctX, y: pctY, active: true });
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    setGlow((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      className={`spotlight-card ${className}`}
    >
      <div
        className="spotlight-glow"
        style={{
          opacity: glow.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${glow.x}% ${glow.y}%, rgba(56, 189, 248, 0.16), rgba(16, 185, 129, 0.08) 45%, transparent 75%)`,
        }}
        aria-hidden="true"
      />
      {children}
    </motion.div>
  );
}

/* ==========================================================================
   5. Scramble Kinetic Text Reveal
   ========================================================================== */
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+-/';

export function ScrambleText({ text, className = '' }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    let frame = 0;
    const totalFrames = Math.max(18, text.length * 1.4);
    const interval = setInterval(() => {
      frame += 1;
      const resolvedCount = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < resolvedCount) return text[idx];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');
      setDisplay(next);
      if (frame >= totalFrames) {
        setDisplay(text);
        clearInterval(interval);
      }
    }, 28);

    return () => clearInterval(interval);
  }, [text]);

  return <span className={className}>{display}</span>;
}

/* ==========================================================================
   6. Magnetic Button Wrapper
   ========================================================================== */
export function MagneticWrap({ children, className = '' }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18 });
  const sy = useSpring(y, { stiffness: 260, damping: 18 });
  const scale = useTransform(sx, [-20, 0, 20], [1.03, 1, 1.03]);

  const onMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.22);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.22);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy, scale, display: 'inline-flex' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
