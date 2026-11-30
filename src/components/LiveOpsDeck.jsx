'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu, Server, Zap, Rocket, CheckCircle2 } from 'lucide-react';
import DevOpsTerminal from './DevOpsTerminal';
import { SpotlightCard } from './MotionPrimitives';

const ROLLOUT_STAGES = [
  'Fetching main @ Siddharthss123ss',
  'Building Docker multi-stage image',
  'Running GitHub Actions CI checks',
  'Deploying to AWS EC2 / VPC target',
  '200 OK — Global Edge Verified',
];

export default function LiveOpsDeck({ onPulseGlobe }) {
  const [samples, setSamples] = useState([28, 36, 33, 45, 41, 52, 48, 60, 54, 49, 57, 62]);
  const [latency, setLatency] = useState(18);
  const [uptimeSeconds, setUptimeSeconds] = useState(86420);
  const [rolloutStep, setRolloutStep] = useState(-1);
  const [rolling, setRolling] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSamples((prev) => {
        const last = prev[prev.length - 1];
        const delta = Math.round((Math.random() - 0.45) * 14);
        const nextVal = Math.max(18, Math.min(88, last + delta));
        return [...prev.slice(1), nextVal];
      });
      setLatency(Math.floor(14 + Math.random() * 10));
      setUptimeSeconds((s) => s + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const triggerRollout = () => {
    if (rolling) return;
    setRolling(true);
    setRolloutStep(0);
    if (onPulseGlobe) onPulseGlobe();

    ROLLOUT_STAGES.slice(1).forEach((_, idx) => {
      setTimeout(() => {
        setRolloutStep(idx + 1);
        if (idx === ROLLOUT_STAGES.length - 2) {
          setRolling(false);
        }
      }, (idx + 1) * 520);
    });
  };

  // Build SVG polyline points from live samples
  const svgW = 320;
  const svgH = 74;
  const pts = samples
    .map((val, idx) => {
      const x = (idx / (samples.length - 1)) * svgW;
      const y = svgH - (val / 100) * svgH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  const areaPts = `0,${svgH} ${pts} ${svgW},${svgH}`;

  const hrs = Math.floor(uptimeSeconds / 3600);
  const mins = Math.floor((uptimeSeconds % 3600) / 60);
  const secs = uptimeSeconds % 60;
  const uptimeFormatted = `${hrs}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;

  return (
    <section id="live-ops" className="section live-ops-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">00 / LIVE TELEMETRY &amp; INTERACTIVE SHELL</span>
          <h2 className="section-title">Live DevOps Control Deck</h2>
          <p className="section-subtitle">
            Real-time cluster telemetry paired with an interactive Linux terminal — run commands
            or trigger a live simulated deployment rollout.
          </p>
        </motion.div>

        <div className="live-ops-grid">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SpotlightCard className="telemetry-card">
              <div className="telemetry-header">
                <div className="telemetry-title-row">
                  <Activity size={16} className="text-emerald" />
                  <span>CLUSTER TELEMETRY // AP-SOUTH-1</span>
                </div>
                <span className="telemetry-live-badge">
                  <span className="status-pulse" />
                  LIVE STREAM
                </span>
              </div>

              <div className="telemetry-kpis">
                <div className="kpi-box">
                  <span className="kpi-label">
                    <Cpu size={13} /> CPU Load
                  </span>
                  <strong className="kpi-val">{samples[samples.length - 1]}%</strong>
                </div>
                <div className="kpi-box">
                  <span className="kpi-label">
                    <Zap size={13} /> Edge Latency
                  </span>
                  <strong className="kpi-val text-cyan">{latency} ms</strong>
                </div>
                <div className="kpi-box">
                  <span className="kpi-label">
                    <Server size={13} /> Pods / Uptime
                  </span>
                  <strong className="kpi-val text-amber">{uptimeFormatted}</strong>
                </div>
              </div>

              <div className="sparkline-box" aria-label="Live cluster CPU sparkline">
                <div className="sparkline-meta">
                  <span>Pipeline Runner Throughput</span>
                  <span>GitHub Actions + Docker</span>
                </div>
                <svg viewBox={`0 0 ${svgW} ${svgH}`} className="sparkline-svg" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34d399" stopOpacity="0.38" />
                      <stop offset="100%" stopColor="#34d399" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <polygon points={areaPts} fill="url(#sparkFill)" />
                  <polyline
                    points={pts}
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="rollout-box">
                <div className="rollout-top">
                  <span>Automated AWS Release Feed</span>
                  <button
                    type="button"
                    className="rollout-trigger-btn"
                    onClick={triggerRollout}
                    disabled={rolling}
                  >
                    <Rocket size={13} />
                    <span>{rolling ? 'Deploying...' : 'Trigger Live Rollout'}</span>
                  </button>
                </div>

                <div className="rollout-steps">
                  {ROLLOUT_STAGES.map((stage, idx) => {
                    const done = rolloutStep > idx || (rolloutStep === ROLLOUT_STAGES.length - 1 && idx === rolloutStep);
                    const active = rolloutStep === idx && rolling;
                    return (
                      <div
                        key={stage}
                        className={`rollout-step-row ${done ? 'done' : ''} ${active ? 'active' : ''}`}
                      >
                        <CheckCircle2 size={14} />
                        <span>{stage}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          <div className="live-ops-terminal-col">
            <div className="terminal-halo-wrap">
              <div className="terminal-conic-glow" aria-hidden="true" />
              <DevOpsTerminal />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
