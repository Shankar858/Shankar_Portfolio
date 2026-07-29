import React, { useEffect, useRef } from 'react';

const PcbCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initNodes();
    };

    window.addEventListener('resize', handleResize);

    // PCB Nodes and Traces
    let nodes = [];
    let binaryData = [];

    const initNodes = () => {
      nodes = [];
      const nodeCount = Math.floor((width * height) / 25000);
      for (let i = 0; i < nodeCount; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() > 0.8 ? 3.5 : 2,
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: 0.02 + Math.random() * 0.03
        });
      }

      binaryData = [];
      const binaryCount = Math.floor(width / 120);
      for (let i = 0; i < binaryCount; i++) {
        binaryData.push({
          x: Math.random() * width,
          y: Math.random() * height,
          text: Math.random() > 0.5 ? '1' : '0',
          speed: 0.3 + Math.random() * 0.5,
          opacity: 0.15 + Math.random() * 0.25
        });
      }
    };

    initNodes();

    // Signal pulses moving along grid lines
    const pulses = Array.from({ length: 14 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      dx: Math.random() > 0.5 ? (Math.random() > 0.5 ? 2 : -2) : 0,
      dy: Math.random() > 0.5 ? 0 : (Math.random() > 0.5 ? 2 : -2),
      length: 20 + Math.random() * 30,
      life: 0,
      maxLife: 150 + Math.random() * 200,
      color: Math.random() > 0.4 ? '#06B6D4' : '#10B981'
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const isDarkMode = document.documentElement.classList.contains('dark');
      const traceColor = isDarkMode ? 'rgba(30, 58, 138, 0.18)' : 'rgba(6, 182, 212, 0.12)';
      const nodeColor = isDarkMode ? '#06B6D4' : '#1E3A8A';

      // Draw Binary Stream Streams in background
      ctx.font = '11px "Fira Code", monospace';
      binaryData.forEach((b) => {
        ctx.fillStyle = isDarkMode ? `rgba(6, 182, 212, ${b.opacity * 0.7})` : `rgba(30, 58, 138, ${b.opacity * 0.5})`;
        ctx.fillText(b.text, b.x, b.y);
        b.y += b.speed;
        if (b.y > height) {
          b.y = -10;
          b.x = Math.random() * width;
          b.text = Math.random() > 0.5 ? '1' : '0';
        }
      });

      // Connect Nodes with Orthogonal PCB Traces (90-degree bend style)
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = Math.abs(nodes[i].x - nodes[j].x);
          const dy = Math.abs(nodes[i].y - nodes[j].y);

          if (dx < 180 && dy < 180) {
            ctx.beginPath();
            ctx.strokeStyle = traceColor;
            ctx.lineWidth = 1;
            // Draw PCB 90-degree right angle bend
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Render Nodes with Solder Pad Glow
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        node.pulse += node.pulseSpeed;
        const glow = Math.sin(node.pulse) * 0.5 + 0.5;

        // Pad outer ring
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + glow * 2, 0, Math.PI * 2);
        ctx.fillStyle = isDarkMode
          ? `rgba(6, 182, 212, ${0.15 + glow * 0.2})`
          : `rgba(30, 58, 138, ${0.1 + glow * 0.15})`;
        ctx.fill();

        // Pad center pin
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();
      });

      // Moving Electrical Signals
      pulses.forEach((pulse) => {
        pulse.life++;
        pulse.x += pulse.dx;
        pulse.y += pulse.dy;

        // Draw flowing pulse beam
        const gradient = ctx.createLinearGradient(
          pulse.x,
          pulse.y,
          pulse.x - pulse.dx * 10,
          pulse.y - pulse.dy * 10
        );
        gradient.addColorStop(0, pulse.color);
        gradient.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = gradient;
        ctx.moveTo(pulse.x, pulse.y);
        ctx.lineTo(pulse.x - pulse.dx * 12, pulse.y - pulse.dy * 12);
        ctx.stroke();

        // Glow head
        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = pulse.color;
        ctx.shadowColor = pulse.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow

        // Reset or turn at intersection
        if (pulse.life > pulse.maxLife || pulse.x < 0 || pulse.x > width || pulse.y < 0 || pulse.y > height) {
          pulse.x = Math.random() * width;
          pulse.y = Math.random() * height;
          pulse.dx = Math.random() > 0.5 ? (Math.random() > 0.5 ? 2 : -2) : 0;
          pulse.dy = pulse.dx === 0 ? (Math.random() > 0.5 ? 2 : -2) : 0;
          pulse.life = 0;
        } else if (Math.random() < 0.02) {
          // 90 degree turn like PCB trace
          const temp = pulse.dx;
          pulse.dx = pulse.dy;
          pulse.dy = temp;
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-500 opacity-80"
    />
  );
};

export default PcbCanvas;
