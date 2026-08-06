/* ==========================================================================
   KESTREL PRODUCT SHOWCASE - MULTI-LAYER 3D PARALLAX & INTERACTIVE JS ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. BACKGROUND PARTICLE CANVAS MESH ENGINE
     ========================================================================== */
  const pCanvas = document.getElementById('particle-canvas');
  let pCtx, pWidth, pHeight;
  const particles = [];
  let mouseX = -1000, mouseY = -1000;

  if (pCanvas) {
    pCtx = pCanvas.getContext('2d');
    resizeParticleCanvas();
    window.addEventListener('resize', resizeParticleCanvas);

    for (let i = 0; i < 45; i++) {
      particles.push({
        x: Math.random() * pWidth,
        y: Math.random() * pHeight,
        radius: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        baseAlpha: Math.random() * 0.5 + 0.2
      });
    }

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function drawParticleScene() {
      pCtx.clearRect(0, 0, pWidth, pHeight);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > pWidth) p.vx *= -1;
        if (p.y < 0 || p.y > pHeight) p.vy *= -1;

        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let alpha = p.baseAlpha;
        if (dist < 150) {
          alpha += (1 - dist / 150) * 0.5;
        }

        pCtx.fillStyle = `rgba(0, 240, 255, ${alpha})`;
        pCtx.beginPath();
        pCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        pCtx.fill();
      });

      // Connect close particles with subtle lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            pCtx.strokeStyle = `rgba(0, 240, 255, ${0.15 * (1 - dist / 120)})`;
            pCtx.lineWidth = 0.8;
            pCtx.beginPath();
            pCtx.moveTo(particles[i].x, particles[i].y);
            pCtx.lineTo(particles[j].x, particles[j].y);
            pCtx.stroke();
          }
        }
      }

      requestAnimationFrame(drawParticleScene);
    }
    drawParticleScene();
  }

  function resizeParticleCanvas() {
    if (!pCanvas) return;
    pWidth = window.innerWidth;
    pHeight = window.innerHeight;
    pCanvas.width = pWidth;
    pCanvas.height = pHeight;
  }

  /* ==========================================================================
     2. MULTI-LAYER 3D PARALLAX ROLLING HARDWARE SYSTEM
     ========================================================================== */
  const stage = document.getElementById('parallax-stage');
  const tablet = document.getElementById('tablet-3d');
  const glare = document.getElementById('tablet-glare');
  const card1 = document.getElementById('card-1');
  const card2 = document.getElementById('card-2');
  const card3 = document.getElementById('card-3');
  const stylus = document.getElementById('stylus-3d');

  let currentRotX = 14, currentRotY = -18;
  let targetRotX = 14, targetRotY = -18;
  let isMouseOverHero = false;

  if (stage && tablet) {
    stage.addEventListener('mousemove', (e) => {
      isMouseOverHero = true;
      const rect = stage.getBoundingClientRect();
      const cX = rect.left + rect.width / 2;
      const cY = rect.top + rect.height / 2;

      const mX = e.clientX - cX;
      const mY = e.clientY - cY;

      targetRotY = (mX / (rect.width / 2)) * 28; // max roll 28 deg
      targetRotX = -(mY / (rect.height / 2)) * 22; // max pitch 22 deg
    });

    stage.addEventListener('mouseleave', () => {
      isMouseOverHero = false;
      targetRotX = 10;
      targetRotY = -12;
    });

    window.addEventListener('scroll', () => {
      if (!isMouseOverHero) {
        const sY = window.scrollY;
        const scrollFactor = Math.sin(sY * 0.0025) * 18;
        targetRotY = -12 + scrollFactor;
        targetRotX = 10 + Math.min(sY * 0.02, 25);
      }
    });

    function renderParallax3D() {
      currentRotX += (targetRotX - currentRotX) * 0.07;
      currentRotY += (targetRotY - currentRotY) * 0.07;

      tablet.style.transform = `rotateX(${currentRotX}deg) rotateY(${currentRotY}deg) rotateZ(${currentRotY * 0.12}deg)`;

      // Parallax shifts for depth cards
      if (card1) card1.style.transform = `translateZ(110px) rotateY(${currentRotY * 0.6}deg) translateY(${currentRotX * 1.2}px)`;
      if (card2) card2.style.transform = `translateZ(130px) rotateY(${currentRotY * 0.8}deg) translateY(${-currentRotX * 1.4}px)`;
      if (card3) card3.style.transform = `translateZ(90px) rotateX(${currentRotX * 0.7}deg) translateX(${currentRotY * 1.1}px)`;
      if (stylus) stylus.style.transform = `translateZ(160px) rotate(${-20 + currentRotY * 0.5}deg) translateY(${currentRotX * 1.5}px)`;

      if (glare) {
        glare.style.background = `linear-gradient(${115 + currentRotY}deg, rgba(255, 255, 255, ${0.25 + Math.abs(currentRotY) * 0.008}) 0%, rgba(255, 255, 255, 0) 50%)`;
      }

      requestAnimationFrame(renderParallax3D);
    }
    renderParallax3D();
  }

  /* ==========================================================================
     3. INTERACTIVE E-INK VS LCD COMPARISON SLIDER
     ========================================================================== */
  const compWrapper = document.getElementById('comp-wrapper');
  const compAfter = document.getElementById('comp-after');
  const compHandle = document.getElementById('comp-handle');
  let isDraggingComp = false;

  if (compWrapper && compAfter && compHandle) {
    const updateSliderPos = (clientX) => {
      const rect = compWrapper.getBoundingClientRect();
      let offsetX = clientX - rect.left;
      if (offsetX < 0) offsetX = 0;
      if (offsetX > rect.width) offsetX = rect.width;

      const pct = (offsetX / rect.width) * 100;
      compAfter.style.width = `${pct}%`;
      compHandle.style.left = `${pct}%`;
    };

    compWrapper.addEventListener('mousedown', (e) => {
      isDraggingComp = true;
      updateSliderPos(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
      if (isDraggingComp) updateSliderPos(e.clientX);
    });

    window.addEventListener('mouseup', () => {
      isDraggingComp = false;
    });
  }

  /* ==========================================================================
     4. FEATURE CARD 3D TILT HOVER EFFECT
     ========================================================================== */
  const featureCards = document.querySelectorAll('.feature-card');
  featureCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rx = -(y / (rect.height / 2)) * 12;
      const ry = (x / (rect.width / 2)) * 12;
      card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });

  /* ==========================================================================
     5. THEME SWITCHER (OBSIDIAN DARK <-> PAPERWHITE E-INK)
     ========================================================================== */
  const themeBtn = document.getElementById('theme-switcher');
  const themeIcon = document.getElementById('theme-icon');
  const themeText = document.getElementById('theme-text');
  const htmlRoot = document.documentElement;

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const currentTheme = htmlRoot.getAttribute('data-theme');
      if (currentTheme === 'dark') {
        htmlRoot.setAttribute('data-theme', 'paper');
        themeIcon.className = 'fa-solid fa-moon';
        themeText.textContent = 'Midnight Mode';
      } else {
        htmlRoot.setAttribute('data-theme', 'dark');
        themeIcon.className = 'fa-solid fa-sun';
        themeText.textContent = 'Paper Mode';
      }
    });
  }

  /* ==========================================================================
     6. INTERACTIVE PLAYGROUND TAB SWITCHER
     ========================================================================== */
  const tabBtns = document.querySelectorAll('.demo-tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-tab');
      const panel = document.getElementById(targetId);
      if (panel) panel.classList.add('active');

      if (targetId === 'tab-canvas') initDrawingCanvas();
      if (targetId === 'tab-solver') renderPlotGraph(document.getElementById('solver-input').value);
      if (targetId === 'tab-graph') initKnowledgeGraph();
    });
  });

  /* ==========================================================================
     7. TAB 1: INFINITE VECTOR DRAWING CANVAS
     ========================================================================== */
  let canvas, ctx;
  let isDrawing = false;
  let currentPenColor = '#111111';
  let currentPenSize = 3;
  let activeTool = 'pen';

  function initDrawingCanvas() {
    canvas = document.getElementById('drawing-canvas');
    if (!canvas) return;

    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height || 500;

    ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    drawInitialGrid();

    canvas.onmousedown = startDrawing;
    canvas.onmousemove = draw;
    canvas.onmouseup = stopDrawing;
    canvas.onmouseleave = stopDrawing;
  }

  function drawInitialGrid() {
    if (!ctx || !canvas) return;
    ctx.fillStyle = htmlRoot.getAttribute('data-theme') === 'paper' ? '#f5f5f0' : '#fdfdf9';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    for (let x = 20; x < canvas.width; x += 24) {
      for (let y = 20; y < canvas.height; y += 24) {
        ctx.beginPath();
        ctx.arc(x, y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function startDrawing(e) {
    isDrawing = true;
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  }

  function draw(e) {
    if (!isDrawing) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (activeTool === 'eraser') {
      ctx.strokeStyle = '#fdfdf9';
      ctx.lineWidth = 24;
    } else {
      ctx.strokeStyle = currentPenColor;
      ctx.lineWidth = currentPenSize;
    }

    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function stopDrawing() {
    if (isDrawing) {
      ctx.closePath();
      isDrawing = false;
    }
  }

  const penBtn = document.getElementById('tool-pen');
  const eraserBtn = document.getElementById('tool-eraser');
  const clearBtn = document.getElementById('btn-clear-canvas');
  const stampBtn = document.getElementById('btn-stamp-latex');
  const videoBtn = document.getElementById('btn-trigger-video');
  const closeVideoBtn = document.getElementById('close-video-overlay');
  const overlayVideo = document.getElementById('overlay-video');

  if (penBtn) penBtn.onclick = () => { activeTool = 'pen'; penBtn.classList.add('active'); eraserBtn.classList.remove('active'); };
  if (eraserBtn) eraserBtn.onclick = () => { activeTool = 'eraser'; eraserBtn.classList.add('active'); penBtn.classList.remove('active'); };
  if (clearBtn) clearBtn.onclick = drawInitialGrid;
  
  if (stampBtn) {
    stampBtn.onclick = () => {
      if (!ctx) return;
      ctx.font = '26px Times New Roman';
      ctx.fillStyle = '#111';
      ctx.fillText('∫₀^∞ e^(-x²) dx = √π / 2', 60, 100);
      ctx.font = '16px Inter';
      ctx.fillStyle = '#007791';
      ctx.fillText('[Auto-OCR Formatted LaTeX]', 60, 130);
    };
  }

  if (videoBtn && overlayVideo) {
    videoBtn.onclick = () => { overlayVideo.style.display = 'block'; };
  }
  if (closeVideoBtn && overlayVideo) {
    closeVideoBtn.onclick = () => { overlayVideo.style.display = 'none'; };
  }

  const swatches = document.querySelectorAll('.color-swatch');
  swatches.forEach(s => {
    s.onclick = () => {
      swatches.forEach(c => c.classList.remove('active'));
      s.classList.add('active');
      currentPenColor = s.getAttribute('data-color');
      activeTool = 'pen';
      if (penBtn) penBtn.classList.add('active');
      if (eraserBtn) eraserBtn.classList.remove('active');
    };
  });

  setTimeout(initDrawingCanvas, 200);

  /* ==========================================================================
     8. TAB 2: AGENTIC MANIM PIPELINE SIMULATION
     ========================================================================== */
  const runAgentBtn = document.getElementById('btn-run-agent');
  const terminalLogs = document.getElementById('terminal-logs');
  const nodes = ['node-embed', 'node-story', 'node-codegen', 'node-ci', 'node-render'];

  if (runAgentBtn) {
    runAgentBtn.onclick = async () => {
      runAgentBtn.disabled = true;
      runAgentBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Executing LangGraph...';

      nodes.forEach(id => {
        const node = document.getElementById(id);
        if (node) node.classList.remove('active', 'success');
      });

      appendLog('[START] Dispatching LangGraph user query: "Explain Fourier Series visually"', 'log-warning');

      await activateNode('node-embed', 800, () => {
        appendLog('[EMBED] Chunked PDF physics chapter into 14 vector passages.');
        appendLog('[EMBED] Gemini 768d embeddings written to Qdrant collection "manim-docs-v4".');
      });

      await activateNode('node-story', 1000, () => {
        appendLog('[STORY] Story Agent output 4 scenes: Intro circle rotation -> Sine decomposition -> Integral sum -> Conclusion.');
        appendLog('[VALIDATOR] Storyboard checked: Pedagogical integrity verified 100%.');
      });

      await activateNode('node-codegen', 1100, () => {
        appendLog('[CODEGEN] Generated 142 lines of Python Manim CE code targeting Scene(ThreeDScene).');
      });

      await activateNode('node-ci', 1200, () => {
        appendLog('[CI HARNESS] Executing sandbox build: `manim -ql script.py`');
        appendLog('[CI HARNESS] Caught NameError: "Mobject3D" is deprecated in v0.18 -> Routing stack trace back to CodeGen Agent...', 'log-warning');
        appendLog('[CODEGEN AUTO-REPAIR] Fixed import to `manim.mobject.three_d`. Re-compiling...', 'log-success');
        appendLog('[CI HARNESS] Build exit code 0. Compilation clean!', 'log-success');
      });

      await activateNode('node-render', 1400, () => {
        appendLog('[MODAL GPU] Rendered 60FPS 1080p MP4 on serverless A10G instance in 3.4 seconds!', 'log-success');
        appendLog('[QDRANT CACHE] Indexed prompt fingerprint hash. Video ready for canvas insertion.', 'log-success');
      });

      runAgentBtn.disabled = false;
      runAgentBtn.innerHTML = '<i class="fa-solid fa-play"></i> Run Agentic Video Generation';
    };
  }

  function activateNode(id, delay, callback) {
    return new Promise(resolve => {
      const node = document.getElementById(id);
      if (node) node.classList.add('active');
      setTimeout(() => {
        if (node) {
          node.classList.remove('active');
          node.classList.add('success');
        }
        if (callback) callback();
        resolve();
      }, delay);
    });
  }

  function appendLog(msg, extraClass = '') {
    if (!terminalLogs) return;
    const div = document.createElement('div');
    div.className = `log-line ${extraClass}`;
    div.textContent = msg;
    terminalLogs.appendChild(div);
    terminalLogs.scrollTop = terminalLogs.scrollHeight;
  }

  /* ==========================================================================
     9. TAB 3: STEM MATH SOLVER & FUNCTION CURVE PLOTTER
     ========================================================================== */
  const solveBtn = document.getElementById('btn-solve-math');
  const mathInput = document.getElementById('solver-input');
  const latexResult = document.getElementById('solver-latex-result');
  const presetPills = document.querySelectorAll('.preset-pill');

  const mathSolutions = {
    "d/dx (x^3 - 3*x)": {
      latex: "\\frac{d}{dx}\\left(x^3 - 3x\\right) = 3x^2 - 3",
      fn: (x) => 3 * x * x - 3
    },
    "integral(sin(x))": {
      latex: "\\int \\sin(x)\\,dx = -\\cos(x) + C",
      fn: (x) => -Math.cos(x)
    },
    "solve(x^2 - 4 = 0)": {
      latex: "x^2 - 4 = 0 \\implies x = \\pm 2",
      fn: (x) => x * x - 4
    },
    "plot(x^2 - 2*x - 3)": {
      latex: "f(x) = x^2 - 2x - 3 \\quad \\text{Vertex: } (1, -4)",
      fn: (x) => x * x - 2 * x - 3
    }
  };

  if (solveBtn && mathInput) {
    solveBtn.onclick = () => {
      const query = mathInput.value.trim();
      solveEquation(query);
    };
  }

  presetPills.forEach(pill => {
    pill.onclick = () => {
      const eq = pill.getAttribute('data-eq');
      if (mathInput) mathInput.value = eq;
      solveEquation(eq);
    };
  });

  function solveEquation(query) {
    const data = mathSolutions[query] || {
      latex: `\\text{Result for: } ${query} \\implies f(x) = x^2 - 2`,
      fn: (x) => x * x - 2
    };

    if (latexResult) latexResult.innerHTML = data.latex;
    renderPlotGraph(query, data.fn);
  }

  function renderPlotGraph(query, fn = (x) => 3 * x * x - 3) {
    const solCanvas = document.getElementById('plot-canvas');
    if (!solCanvas) return;

    const solCtx = solCanvas.getContext('2d');
    const rect = solCanvas.parentElement.getBoundingClientRect();
    solCanvas.width = rect.width;
    solCanvas.height = rect.height || 400;

    const w = solCanvas.width;
    const h = solCanvas.height;
    const cX = w / 2;
    const cY = h / 2;
    const scale = 38;

    solCtx.fillStyle = '#0b0e14';
    solCtx.fillRect(0, 0, w, h);

    solCtx.strokeStyle = '#1e293b';
    solCtx.lineWidth = 1;

    for (let x = cX % scale; x < w; x += scale) {
      solCtx.beginPath(); solCtx.moveTo(x, 0); solCtx.lineTo(x, h); solCtx.stroke();
    }
    for (let y = cY % scale; y < h; y += scale) {
      solCtx.beginPath(); solCtx.moveTo(0, y); solCtx.lineTo(w, y); solCtx.stroke();
    }

    solCtx.strokeStyle = '#475569';
    solCtx.lineWidth = 2;
    solCtx.beginPath(); solCtx.moveTo(0, cY); solCtx.lineTo(w, cY); solCtx.stroke();
    solCtx.beginPath(); solCtx.moveTo(cX, 0); solCtx.lineTo(cX, h); solCtx.stroke();

    solCtx.strokeStyle = '#00f0ff';
    solCtx.lineWidth = 3;
    solCtx.beginPath();

    let first = true;
    for (let px = 0; px <= w; px += 2) {
      const xVal = (px - cX) / scale;
      const yVal = fn(xVal);
      const py = cY - (yVal * scale);

      if (first) {
        solCtx.moveTo(px, py);
        first = false;
      } else {
        solCtx.lineTo(px, py);
      }
    }
    solCtx.stroke();
  }

  setTimeout(() => renderPlotGraph("d/dx (x^3 - 3*x)"), 300);

  /* ==========================================================================
     10. TAB 4: OBSIDIAN KNOWLEDGE GRAPH SVG VISUALIZER
     ========================================================================== */
  function initKnowledgeGraph() {
    const svg = document.getElementById('knowledge-graph-svg');
    if (!svg || svg.children.length > 0) return;

    const width = svg.parentElement.clientWidth || 800;
    const height = 500;

    const graphData = {
      nodes: [
        { id: 'tag-calculus', label: '#calculus', color: '#00f0ff', radius: 24, x: width * 0.3, y: height * 0.4 },
        { id: 'tag-physics', label: '#physics', color: '#00f0ff', radius: 22, x: width * 0.65, y: height * 0.35 },
        { id: 'tag-manim', label: '#manim-agent', color: '#8b5cf6', radius: 20, x: width * 0.45, y: height * 0.7 },
        { id: 'note-derivatives', label: 'Derivative Rules', color: '#f59e0b', radius: 14, x: width * 0.2, y: height * 0.6 },
        { id: 'note-fourier', label: 'Fourier Series', color: '#f59e0b', radius: 16, x: width * 0.5, y: height * 0.2 },
        { id: 'pdf-quote', label: 'Physics Ch.4 Quote', color: '#10b981', radius: 12, x: width * 0.75, y: height * 0.6 }
      ],
      edges: [
        { source: 'tag-calculus', target: 'note-derivatives' },
        { source: 'tag-calculus', target: 'note-fourier' },
        { source: 'tag-physics', target: 'note-fourier' },
        { source: 'tag-physics', target: 'pdf-quote' },
        { source: 'tag-manim', target: 'note-fourier' },
        { source: 'tag-manim', target: 'tag-calculus' }
      ]
    };

    graphData.edges.forEach(edge => {
      const srcNode = graphData.nodes.find(n => n.id === edge.source);
      const tgtNode = graphData.nodes.find(n => n.id === edge.target);

      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', srcNode.x);
      line.setAttribute('y1', srcNode.y);
      line.setAttribute('x2', tgtNode.x);
      line.setAttribute('y2', tgtNode.y);
      line.setAttribute('stroke', 'rgba(255, 255, 255, 0.15)');
      line.setAttribute('stroke-width', '2');
      svg.appendChild(line);
    });

    graphData.nodes.forEach(node => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.style.cursor = 'pointer';

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', node.x);
      circle.setAttribute('cy', node.y);
      circle.setAttribute('r', node.radius);
      circle.setAttribute('fill', node.color);
      circle.setAttribute('filter', 'drop-shadow(0 0 10px ' + node.color + ')');

      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', node.x);
      text.setAttribute('y', node.y + node.radius + 16);
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('fill', '#f8fafc');
      text.setAttribute('font-size', '12px');
      text.setAttribute('font-family', 'Inter, sans-serif');
      text.textContent = node.label;

      g.appendChild(circle);
      g.appendChild(text);
      svg.appendChild(g);
    });
  }

  /* ==========================================================================
     11. PRE-ORDER MODAL HANDLER
     ========================================================================== */
  const modal = document.getElementById('preorder-modal');
  const closeModal = document.getElementById('close-modal');
  const modalSubtitle = document.getElementById('modal-tier-subtitle');
  const openModalBtns = document.querySelectorAll('.open-preorder-modal');

  openModalBtns.forEach(btn => {
    btn.onclick = () => {
      const tier = btn.getAttribute('data-tier');
      if (modalSubtitle) modalSubtitle.textContent = `Selected Tier: ${tier}`;
      if (modal) modal.classList.add('active');
    };
  });

  if (closeModal && modal) {
    closeModal.onclick = () => modal.classList.remove('active');
    modal.onclick = (e) => {
      if (e.target === modal) modal.classList.remove('active');
    };
  }

});
