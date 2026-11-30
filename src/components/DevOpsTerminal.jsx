'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { profile } from '../data/portfolioData';

const COMMANDS = {
  whoami: [
    'Siddharth Singh — Junior DevOps Engineer | Cloud & CI/CD',
    'Location : Bhopal, Madhya Pradesh',
    'Degree   : MCA (UIT RGPV, 2025) | BCA (CGPA 7.83)',
    'Status   : Available for Junior DevOps / Cloud / SRE roles',
  ],
  skills: [
    '[Cloud]      AWS (EC2, S3, IAM, VPC), Terraform (fundamentals)',
    '[CI/CD]      GitHub Actions, Git, GitHub, Jenkins (familiarity)',
    '[Containers] Docker, Docker Compose, Kubernetes',
    '[OS/Script]  Linux (Ubuntu), Bash, Python (basics)',
    '[App/DB]     Node.js, React.js, JavaScript, MySQL',
  ],
  experience: [
    'Software Development Trainee (DevOps) @ Hambire Solutions',
    'Duration : June 2026 – September 2026 (3 months)',
    'Focus    : AWS deployment workflows, GitHub Actions CI/CD,',
    '           build/release automation, API & DB integration',
  ],
  projects: [
    '1. AWS CI/CD Pipeline       — GitHub Actions -> AWS environment',
    '2. 3-Tier Web Application   — Presentation / API / DB (Vercel)',
    '3. Hajela Hospital System   — Node.js + MySQL + Responsive UI',
  ],
  contact: [
    `Email    : ${profile.email}`,
    `Phone    : ${profile.phone}`,
    `GitHub   : ${profile.githubHandle}`,
    `LinkedIn : ${profile.linkedinHandle}`,
  ],
  help: [
    'Available commands:',
    '  whoami             Show engineer summary',
    '  skills             Inspect DevOps & Cloud stack',
    '  experience         View Hambire Solutions internship',
    '  projects           List cloud & web deployments',
    '  deploy --simulate  Run live CI/CD pipeline simulation',
    '  contact            Print direct contact channels',
    '  clear              Clear terminal output',
  ],
};

const QUICK_CMDS = ['whoami', 'skills', 'experience', 'deploy --simulate'];

const DevOpsTerminal = () => {
  const [history, setHistory] = useState([
    {
      cmd: 'cat /etc/engineer-profile.conf',
      lines: [
        'NAME="Siddharth Singh"',
        'ROLE="Junior DevOps Engineer | Cloud & CI/CD"',
        'INTERNSHIP="Hambire Solutions (AWS + GitHub Actions)"',
        'DSA_SOLVED="300+ (LeetCode & Coding Studio)"',
        'READY="true"  # Type "help" or click a command below',
      ],
    },
  ]);
  const [input, setInput] = useState('');
  const [simulating, setSimulating] = useState(false);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  const runDeploySimulation = () => {
    if (simulating) return;
    setSimulating(true);

    const steps = [
      '[git]     Pushing commit to main -> triggering GitHub Actions...',
      '[ci]      ubuntu-latest runner initialized (actions/checkout@v4)',
      '[build]   Installing dependencies & running validation checks...',
      '[docker]  Verifying container configuration & env variables...',
      '[aws]     Deploying artifact to target AWS EC2/VPC workflow...',
      '[health]  200 OK — Release live with zero manual steps.',
    ];

    setHistory((prev) => [
      ...prev,
      { cmd: 'deploy --simulate', lines: [steps[0]] },
    ]);

    steps.slice(1).forEach((line, idx) => {
      setTimeout(() => {
        setHistory((prev) => {
          const updated = [...prev];
          const last = updated[updated.length - 1];
          updated[updated.length - 1] = {
            ...last,
            lines: [...last.lines, line],
          };
          return updated;
        });
        if (idx === steps.length - 2) {
          setSimulating(false);
        }
      }, (idx + 1) * 380);
    });
  };

  const executeCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    if (cmd === 'deploy --simulate' || cmd === 'deploy') {
      runDeploySimulation();
      return;
    }

    const lines = COMMANDS[cmd] || [
      `bash: ${cmd}: command not found. Type "help" for available commands.`,
    ];

    setHistory((prev) => [...prev, { cmd: raw.trim(), lines }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  return (
    <motion.div
      className="terminal-card"
      aria-label="Interactive DevOps Terminal"
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="terminal-topbar">
        <div className="terminal-dots" aria-hidden="true">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
        </div>
        <span className="terminal-title">siddharth@aws-devops-lab: ~/portfolio</span>
        <span className="terminal-status">
          <span className="status-pulse" />
          {simulating ? 'DEPLOYING' : 'ONLINE'}
        </span>
      </div>

      <div className="terminal-body" ref={bodyRef}>
        {history.map((entry, i) => (
          <motion.div
            key={i}
            className="terminal-entry"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="terminal-prompt-line">
              <span className="prompt-user">siddharth@cloud</span>
              <span className="prompt-sep">:</span>
              <span className="prompt-path">~</span>
              <span className="prompt-dollar">$</span>
              <span className="prompt-cmd">{entry.cmd}</span>
            </div>
            {entry.lines.map((line, j) => (
              <div
                key={j}
                className={`terminal-output-line ${
                  line.includes('200 OK') || line.includes('READY="true"')
                    ? 'line-success'
                    : line.includes('command not found')
                    ? 'line-error'
                    : ''
                }`}
              >
                {line}
              </div>
            ))}
          </motion.div>
        ))}
      </div>

      <div className="terminal-quickbar">
        {QUICK_CMDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="quick-cmd-chip"
            onClick={() => executeCommand(cmd)}
            disabled={simulating && cmd === 'deploy --simulate'}
          >
            {cmd === 'deploy --simulate' && <Play size={10} />}
            <span>{cmd}</span>
          </button>
        ))}
      </div>

      <form className="terminal-input-row" onSubmit={handleSubmit}>
        <span className="prompt-dollar">$</span>
        <input
          type="text"
          className="terminal-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Type a command (try "help" or "deploy --simulate")...'
          aria-label="Terminal command input"
        />
      </form>
    </motion.div>
  );
};

export default DevOpsTerminal;
