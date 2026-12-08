import React, { useEffect, useRef, useState } from 'react';
import { Aperture, ArrowUpFromLine, Download, RefreshCw, SlidersHorizontal, Sparkles } from 'lucide-react';

const DEFAULTS = { density: 2, size: 0.9, speed: 0.6 };
const MAX_PARTICLES = 36000;
const FORMATION_DURATION = 1300;
const TONE_BINS = 8;
const FORM_BINS = 4;

function makeSamplePortrait() {
  const source = document.createElement('canvas');
  source.width = 900;
  source.height = 620;
  const context = source.getContext('2d');
  const gradient = context.createRadialGradient(450, 310, 70, 450, 310, 570);
  gradient.addColorStop(0, '#d9b8a0');
  gradient.addColorStop(0.62, '#a97e6b');
  gradient.addColorStop(1, '#302321');
  context.fillStyle = gradient;
  context.fillRect(0, 0, source.width, source.height);

  const drawEye = (centerX, eyeY) => {
    const halfWidth = 176;
    context.fillStyle = 'rgba(59, 34, 30, .30)';
    context.beginPath();
    context.ellipse(centerX, eyeY + 9, 190, 86, 0, 0, Math.PI * 2);
    context.fill();

    context.save();
    context.beginPath();
    context.moveTo(centerX - halfWidth, eyeY);
    context.quadraticCurveTo(centerX, eyeY - 127, centerX + halfWidth, eyeY);
    context.quadraticCurveTo(centerX, eyeY + 105, centerX - halfWidth, eyeY);
    context.closePath();
    context.clip();

    const sclera = context.createLinearGradient(0, eyeY - 95, 0, eyeY + 95);
    sclera.addColorStop(0, '#bdb0a4');
    sclera.addColorStop(0.48, '#eee3d7');
    sclera.addColorStop(1, '#c6b2a1');
    context.fillStyle = sclera;
    context.fillRect(centerX - halfWidth, eyeY - 130, halfWidth * 2, 260);

    const irisX = centerX + 5;
    const irisY = eyeY + 2;
    const iris = context.createRadialGradient(irisX - 16, irisY - 18, 8, irisX, irisY, 79);
    iris.addColorStop(0, '#6d4937');
    iris.addColorStop(0.42, '#614333');
    iris.addColorStop(0.78, '#44352e');
    iris.addColorStop(1, '#211d1a');
    context.fillStyle = iris;
    context.beginPath();
    context.arc(irisX, irisY, 79, 0, Math.PI * 2);
    context.fill();

    for (let fiber = 0; fiber < 116; fiber += 1) {
      const angle = (fiber / 116) * Math.PI * 2;
      const inner = 38 + (fiber % 5) * 2;
      const outer = 59 + (fiber % 13) * 1.25;
      context.strokeStyle = fiber % 3 === 0 ? 'rgba(205, 157, 111, .42)' : 'rgba(224, 187, 147, .24)';
      context.lineWidth = fiber % 4 === 0 ? 1.5 : 0.8;
      context.beginPath();
      context.moveTo(irisX + Math.cos(angle) * inner, irisY + Math.sin(angle) * inner);
      context.lineTo(irisX + Math.cos(angle) * outer, irisY + Math.sin(angle) * outer);
      context.stroke();
    }

    context.strokeStyle = 'rgba(24, 21, 20, .8)';
    context.lineWidth = 2;
    context.beginPath();
    context.arc(irisX, irisY, 77, 0, Math.PI * 2);
    context.stroke();
    context.fillStyle = '#090909';
    context.beginPath();
    context.arc(irisX, irisY, 38, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = 'rgba(255,255,255,.94)';
    context.beginPath();
    context.ellipse(irisX - 23, irisY - 29, 11, 7, -0.5, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = 'rgba(255,255,255,.55)';
    context.beginPath();
    context.arc(irisX + 24, irisY + 22, 4, 0, Math.PI * 2);
    context.fill();
    context.restore();

    context.strokeStyle = '#35221e';
    context.lineWidth = 8;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(centerX - halfWidth, eyeY);
    context.quadraticCurveTo(centerX, eyeY - 127, centerX + halfWidth, eyeY);
    context.stroke();
    context.strokeStyle = 'rgba(72, 43, 36, .72)';
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(centerX - halfWidth + 4, eyeY + 13);
    context.quadraticCurveTo(centerX, eyeY + 105, centerX + halfWidth - 4, eyeY + 13);
    context.stroke();

    for (let lash = 0; lash <= 32; lash += 1) {
      const t = 0.035 + (lash / 32) * 0.93;
      const x = centerX - halfWidth + t * halfWidth * 2;
      const curve = Math.sin(t * Math.PI);
      const y = eyeY - 127 * curve;
      const direction = (t - 0.5) * 0.35;
      context.strokeStyle = '#211917';
      context.lineWidth = lash % 4 === 0 ? 2.4 : 1.5;
      context.beginPath();
      context.moveTo(x, y + 2);
      context.quadraticCurveTo(x + direction * 11, y - 10 - curve * 7, x + direction * 24, y - 23 - curve * 14);
      context.stroke();
    }

    context.strokeStyle = 'rgba(91, 55, 45, .28)';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(centerX - 185, eyeY - 25);
    context.quadraticCurveTo(centerX, eyeY - 162, centerX + 185, eyeY - 25);
    context.stroke();

    context.fillStyle = '#38251f';
    context.beginPath();
    context.moveTo(centerX - 178, eyeY - 132);
    context.quadraticCurveTo(centerX - 88, eyeY - 205, centerX + 25, eyeY - 178);
    context.quadraticCurveTo(centerX + 130, eyeY - 159, centerX + 182, eyeY - 114);
    context.quadraticCurveTo(centerX + 120, eyeY - 143, centerX + 20, eyeY - 153);
    context.quadraticCurveTo(centerX - 84, eyeY - 174, centerX - 178, eyeY - 132);
    context.fill();
    for (let hair = 0; hair < 56; hair += 1) {
      const t = hair / 55;
      const x = centerX - 162 + t * 326;
      const y = eyeY - 156 - Math.sin(t * Math.PI) * 28;
      context.strokeStyle = hair % 3 === 0 ? 'rgba(26, 19, 17, .7)' : 'rgba(75, 46, 37, .7)';
      context.lineWidth = hair % 5 === 0 ? 1.6 : 1;
      context.beginPath();
      context.moveTo(x, y + 9);
      context.quadraticCurveTo(x + 3, y - 7, x + 9, y - 20);
      context.stroke();
    }
  };

  drawEye(250, 330);
  drawEye(650, 330);

  for (let pore = 0; pore < 2400; pore += 1) {
    const x = ((pore * 127.1) % source.width);
    const y = ((pore * 311.7) % source.height);
    const distanceToEyes = Math.min(Math.hypot(x - 250, y - 330), Math.hypot(x - 650, y - 330));
    if (distanceToEyes < 142) continue;
    context.fillStyle = pore % 3 === 0 ? 'rgba(67, 42, 34, .12)' : 'rgba(246, 220, 196, .12)';
    context.fillRect(x, y, 1.2, 1.2);
  }
  return source;
}

function buildParticles(image, width, height, density) {
  const scale = Math.min(width / image.width, height / image.height);
  const drawWidth = Math.max(1, Math.round(image.width * scale));
  const drawHeight = Math.max(1, Math.round(image.height * scale));
  const source = document.createElement('canvas');
  source.width = drawWidth;
  source.height = drawHeight;
  const context = source.getContext('2d', { willReadFrequently: true });
  context.drawImage(image, 0, 0, drawWidth, drawHeight);
  const pixels = context.getImageData(0, 0, drawWidth, drawHeight).data;
  const histogram = new Uint32Array(256);
  let sampleCount = 0;
  for (let index = 0; index < pixels.length; index += 4) {
    if (pixels[index + 3] < 20) continue;
    const luminance = (pixels[index] * 0.2126 + pixels[index + 1] * 0.7152 + pixels[index + 2] * 0.0722) / 255;
    histogram[Math.round(luminance * 255)] += 1;
    sampleCount += 1;
  }
  const percentile = (fraction) => {
    const target = sampleCount * fraction;
    let accumulated = 0;
    for (let value = 0; value < histogram.length; value += 1) {
      accumulated += histogram[value];
      if (accumulated >= target) return value / 255;
    }
    return 1;
  };
  const lowTone = percentile(0.04);
  const toneRange = Math.max(0.08, percentile(0.96) - lowTone);
  const spacing = density;
  const estimatedCount = Math.ceil(drawWidth / spacing) * Math.ceil(drawHeight / spacing);
  const step = estimatedCount > MAX_PARTICLES ? spacing * Math.sqrt(estimatedCount / MAX_PARTICLES) : spacing;
  const particles = [];
  const offsetX = (width - drawWidth) / 2;
  const offsetY = (height - drawHeight) / 2;

  for (let y = 0; y < drawHeight; y += step) {
    for (let x = 0; x < drawWidth; x += step) {
      const index = (Math.floor(y) * drawWidth + Math.floor(x)) * 4;
      const red = pixels[index];
      const green = pixels[index + 1];
      const blue = pixels[index + 2];
      const alpha = pixels[index + 3] / 255;
      const luminance = (red * 0.2126 + green * 0.7152 + blue * 0.0722) / 255;
      if (alpha < 0.08 || luminance < 0.008) continue;
      const tone = Math.min(1, Math.max(0, (luminance - lowTone) / toneRange));
      const visibility = Math.min(1, 0.12 + Math.pow(tone, 0.82) * 0.88);
      let sampleKey = (Math.floor(x / spacing) * 374761393 + Math.floor(y / spacing) * 668265263) | 0;
      sampleKey = Math.imul(sampleKey ^ (sampleKey >>> 13), 1274126177);
      const threshold = ((sampleKey ^ (sampleKey >>> 16)) >>> 0) / 4294967295;
      if (threshold > visibility) continue;
      const brightness = Math.round(130 + Math.pow(tone, 0.78) * 125);
      const scatterX = -(width * (0.16 + Math.random() * 0.12));
      const scatterY = (Math.random() - 0.5) * height * 0.24;
      particles.push({
        x: offsetX + x,
        y: offsetY + y,
        currentX: offsetX + x + scatterX,
        currentY: offsetY + y + scatterY,
        baseX: offsetX + x,
        baseY: offsetY + y,
        scatterX,
        scatterY,
        formDelay: (x / drawWidth) * 0.42,
        radius: 0.54 + tone * 0.42,
        toneBin: Math.round(tone * (TONE_BINS - 1)),
        phase: Math.random() * Math.PI * 2,
        drift: 0.35 + Math.random() * 1.4,
        moving: Math.random() < 0.2,
      });
    }
  }
  return particles;
}

function PortraitCanvas({ image, settings, revision, onReady, onProgress }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -1000, y: -1000 });
  const settingsRef = useRef(settings);
  const onReadyRef = useRef(onReady);
  const onProgressRef = useRef(onProgress);
  settingsRef.current = settings;
  onReadyRef.current = onReady;
  onProgressRef.current = onProgress;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !image) return undefined;
    const context = canvas.getContext('2d', { alpha: false });
    let frameId;
    let particles = [];
    let staticLayer;
    let dimensions = { width: 0, height: 0, dpr: 1 };
    let startTime = performance.now();
    let lastBuild = 0;
    let lastProgress = 0;
    let disposed = false;

    const rebuildStaticLayer = () => {
      staticLayer = document.createElement('canvas');
      staticLayer.width = canvas.width;
      staticLayer.height = canvas.height;
      const layerContext = staticLayer.getContext('2d');
      layerContext.setTransform(dimensions.dpr, 0, 0, dimensions.dpr, 0, 0);
      layerContext.fillStyle = '#050606';
      layerContext.fillRect(0, 0, dimensions.width, dimensions.height);
      const paths = Array.from({ length: TONE_BINS }, () => new Path2D());
      for (const particle of particles) {
        if (particle.moving) continue;
        const radius = particle.radius * settingsRef.current.size;
        const path = paths[particle.toneBin];
        path.moveTo(particle.baseX + radius, particle.baseY);
        path.arc(particle.baseX, particle.baseY, radius, 0, Math.PI * 2);
      }
      for (let toneBin = 0; toneBin < TONE_BINS; toneBin += 1) {
        const tone = toneBin / (TONE_BINS - 1);
        const brightness = Math.round(130 + tone * 125);
        layerContext.globalAlpha = 0.22 + tone * 0.78;
        layerContext.fillStyle = `rgb(${brightness},${brightness},${brightness})`;
        layerContext.fill(paths[toneBin]);
      }
      layerContext.globalAlpha = 1;
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(bounds.width));
      const height = Math.max(1, Math.floor(bounds.height));
      dimensions = { width, height, dpr };
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = buildParticles(image, width, height, settingsRef.current.density);
      rebuildStaticLayer();
      lastBuild = performance.now();
      lastProgress = 0;
      onProgressRef.current(0);
      onReadyRef.current(particles.length);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const draw = (time) => {
      if (disposed) return;
      const { width, height } = dimensions;
      const settingsNow = settingsRef.current;
      if (lastBuild === 0 || settingsNow.density !== draw.lastDensity) {
        particles = buildParticles(image, width, height, settingsNow.density);
        rebuildStaticLayer();
        draw.lastDensity = settingsNow.density;
        lastBuild = time;
        lastProgress = 0;
        onProgressRef.current(0);
        onReadyRef.current(particles.length);
      }
      if (settingsNow.size !== draw.lastSize) {
        rebuildStaticLayer();
        draw.lastSize = settingsNow.size;
      }
      const elapsed = (time - startTime) * 0.001 * settingsNow.speed;
      context.fillStyle = '#050606';
      context.fillRect(0, 0, width, height);
      const pointer = pointerRef.current;
      const repelRadius = 92;
      const repelRadiusSquared = repelRadius * repelRadius;
      const formation = Math.min(1, Math.max(0, (time - lastBuild) / FORMATION_DURATION));
      if (formation === 1 && lastProgress < 1) {
        lastProgress = 1;
        onProgressRef.current(1);
      } else if (formation - lastProgress >= 0.08) {
        lastProgress = formation;
        onProgressRef.current(formation);
      }

      context.save();
      context.beginPath();
      context.rect(0, 0, width * formation, height);
      context.clip();
      context.globalAlpha = 0.96 + Math.sin(elapsed * 0.4) * 0.04;
      context.drawImage(staticLayer, 0, 0, width, height);
      context.restore();

      const particlePaths = Array.from({ length: TONE_BINS * FORM_BINS }, () => new Path2D());
      for (const particle of particles) {
        if (!particle.moving) continue;
        const floatX = Math.sin(elapsed * 0.72 + particle.phase) * particle.drift;
        const floatY = Math.cos(elapsed * 0.54 + particle.phase * 1.3) * particle.drift;
        const particleProgress = Math.min(1, Math.max(0, (formation - particle.formDelay) / (1 - particle.formDelay)));
        const ease = particleProgress * particleProgress * (3 - 2 * particleProgress);
        let targetX = particle.baseX + floatX + particle.scatterX * (1 - ease);
        let targetY = particle.baseY + floatY + particle.scatterY * (1 - ease);
        const dx = targetX - pointer.x;
        const dy = targetY - pointer.y;
        const distanceSquared = dx * dx + dy * dy;
        if (distanceSquared < repelRadiusSquared && distanceSquared > 0) {
          const influence = 1 - distanceSquared / repelRadiusSquared;
          const force = influence * influence * 0.28;
          targetX += dx * force;
          targetY += dy * force;
        }
        particle.currentX += (targetX - particle.currentX) * 0.24;
        particle.currentY += (targetY - particle.currentY) * 0.24;
        const formBin = Math.min(FORM_BINS - 1, Math.floor(particleProgress * FORM_BINS));
        const path = particlePaths[formBin * TONE_BINS + particle.toneBin];
        const radius = particle.radius * settingsNow.size;
        path.moveTo(particle.currentX + radius, particle.currentY);
        path.arc(particle.currentX, particle.currentY, radius, 0, Math.PI * 2);
      }
      for (let formBin = 0; formBin < FORM_BINS; formBin += 1) {
        const formAlpha = 0.12 + ((formBin + 0.5) / FORM_BINS) * 0.88;
        for (let toneBin = 0; toneBin < TONE_BINS; toneBin += 1) {
          const bucketIndex = formBin * TONE_BINS + toneBin;
          const tone = toneBin / (TONE_BINS - 1);
          const brightness = Math.round(130 + tone * 125);
          context.globalAlpha = formAlpha * (0.96 + Math.sin(elapsed * 2.8 + bucketIndex * 0.17) * 0.04);
          context.fillStyle = `rgb(${brightness},${brightness},${brightness})`;
          context.fill(particlePaths[bucketIndex]);
        }
      }
      context.globalAlpha = 1;
      frameId = requestAnimationFrame(draw);
    };

    draw.lastDensity = settingsRef.current.density;
    draw.lastSize = settingsRef.current.size;
    frameId = requestAnimationFrame(draw);
    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [image, revision]);

  const handlePointer = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerRef.current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  };

  return (
    <canvas
      ref={canvasRef}
      className="portrait-canvas"
      aria-label="Animated portrait rendered from particles"
      onPointerMove={handlePointer}
      onPointerLeave={() => { pointerRef.current = { x: -1000, y: -1000 }; }}
    />
  );
}

function RangeControl({ label, value, min, max, step, unit, onChange }) {
  const progress = ((Number(value) - min) / (max - min)) * 100;
  return (
    <label className="range-control">
      <span className="range-heading">
        <span>{label}</span>
        <span className="range-value">{value}{unit}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} style={{ background: `linear-gradient(to right, #a9cb80 0%, #a9cb80 ${progress}%, #3b3e39 ${progress}%, #3b3e39 100%)` }} onChange={(event) => onChange(Number(event.target.value))} />
      <span className="range-ends"><span>{label === 'Density' ? 'Fine' : label === 'Particle size' ? 'Soft' : 'Slow'}</span><span>{label === 'Density' ? 'Airy' : label === 'Particle size' ? 'Bold' : 'Fluid'}</span></span>
    </label>
  );
}

export default function App() {
  const [image, setImage] = useState(null);
  const [sourceName, setSourceName] = useState('No photograph selected');
  const [settings, setSettings] = useState(DEFAULTS);
  const [revision, setRevision] = useState(0);
  const [particleCount, setParticleCount] = useState(0);
  const [generationProgress, setGenerationProgress] = useState(1);
  const [controlsOpen, setControlsOpen] = useState(true);
  const [notice, setNotice] = useState('');
  const inputRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => () => {
    if (imageRef.current instanceof HTMLImageElement) URL.revokeObjectURL(imageRef.current.src);
  }, []);

  const updateSetting = (key, value) => {
    if (key === 'density') setGenerationProgress(0);
    setSettings((current) => ({ ...current, [key]: value }));
  };

  const regenerate = () => {
    setGenerationProgress(0);
    setRevision((value) => value + 1);
  };

  const loadFile = (file) => {
    if (!file) return;
    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setNotice('Choose a JPG or PNG image to begin.');
      return;
    }
    if (file.size > 18 * 1024 * 1024) {
      setNotice('That image is a little large. Choose a file under 18 MB.');
      return;
    }
    const url = URL.createObjectURL(file);
    const nextImage = new Image();
    nextImage.onload = () => {
      if (imageRef.current instanceof HTMLImageElement) URL.revokeObjectURL(imageRef.current.src);
      imageRef.current = nextImage;
      setGenerationProgress(0);
      setImage(nextImage);
      setSourceName(file.name);
      setControlsOpen(false);
      setNotice('');
      setRevision((value) => value + 1);
    };
    nextImage.onerror = () => {
      URL.revokeObjectURL(url);
      setNotice('This image could not be opened. Try another JPG or PNG.');
    };
    nextImage.src = url;
  };

  const downloadPortrait = () => {
    const canvas = document.querySelector('.portrait-canvas');
    if (!canvas || !particleCount) return;
    const link = document.createElement('a');
    link.download = `${sourceName.replace(/\.[^.]+$/, '').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase() || 'portrait'}-particles.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <main className={`studio-shell${image ? ' has-image' : ''}`}>
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Styx home"><span className="brand-mark"><Aperture size={17} strokeWidth={1.6} /></span><span>sty<span className="wordmark-accent">x</span></span></a>
        <div className="topbar-note"><span className="status-dot" /> A little light, held forever</div>
        <div className="topbar-actions">
          <button className="controls-toggle" onClick={() => setControlsOpen((open) => !open)} aria-label={controlsOpen ? 'Hide editing controls' : 'Show editing controls'} aria-expanded={controlsOpen} title={controlsOpen ? 'Hide editing controls' : 'Show editing controls'}><SlidersHorizontal size={16} /></button>
          <button className="top-upload" onClick={() => inputRef.current?.click()}><ArrowUpFromLine size={15} /> <span>Choose a photograph</span></button>
        </div>
      </header>

      <section className="intro" id="top">
        <div className="eyebrow"><span /> A portrait, reimagined</div>
        <h1>Your memories,<br className="mobile-break" /> <span>in pixels.</span></h1>
        <p>Turn your photographs into something that feels a little like a dream.</p>
      </section>

      <section className="workspace" aria-label="Particle portrait studio">
        <div className="portrait-stage">
          <div className="stage-topline"><span><span className="live-dot" /> LIVE CANVAS</span><span>01 <i>/</i> 01</span></div>
          <div className="canvas-wrap">
            {image && <PortraitCanvas image={image} settings={settings} revision={revision} onReady={setParticleCount} onProgress={setGenerationProgress} />}
            <div className="canvas-corner corner-tl" /><div className="canvas-corner corner-tr" />
            <div className="canvas-corner corner-bl" /><div className="canvas-corner corner-br" />
            {image && generationProgress < 1 && <div className="generation-overlay" role="status" aria-live="polite">
              <span className="generation-spark"><Sparkles size={17} /></span>
              <span className="generation-title">FORMING YOUR PORTRAIT</span>
              <span className="generation-track"><span style={{ width: `${Math.round(generationProgress * 100)}%` }} /></span>
              <span className="generation-percent">{Math.round(generationProgress * 100)}% formed</span>
            </div>}
            {!image && <button className="empty-state" type="button" onClick={() => inputRef.current?.click()}><Sparkles size={20} /><span>Choose your photo to create its portrait</span></button>}
          </div>
          <div className="stage-caption"><span className="caption-file"><span className="file-indicator" />{sourceName}</span><span>{particleCount ? `${particleCount.toLocaleString()} PARTICLES` : image ? 'PREPARING' : 'WAITING FOR PHOTO'}</span></div>
        </div>

        <aside className={`controls-panel${controlsOpen ? '' : ' is-hidden'}`}>
          <div className="panel-heading"><div className="panel-icon"><SlidersHorizontal size={16} /></div><div><h2>Make it yours</h2><p>Shape the light, find the feeling.</p></div></div>

          <button className="upload-card" onClick={() => inputRef.current?.click()}>
            <span className="upload-card-icon"><ArrowUpFromLine size={17} /></span>
            <span className="upload-copy"><strong>Upload a photograph</strong><small>JPG or PNG · up to 18 MB</small></span>
            <span className="upload-arrow">↗</span>
          </button>

          <div className="control-divider" />
          <div className="control-label">PARTICLE SETTINGS</div>
          <div className="ranges">
            <RangeControl label="Density" value={settings.density} min={2} max={9} step={1} unit="px" onChange={(value) => updateSetting('density', value)} />
            <RangeControl label="Particle size" value={settings.size.toFixed(1)} min={0.6} max={2.8} step={0.1} unit="×" onChange={(value) => updateSetting('size', value)} />
            <RangeControl label="Animation speed" value={settings.speed.toFixed(1)} min={0.1} max={1.8} step={0.1} unit="×" onChange={(value) => updateSetting('speed', value)} />
          </div>
          {notice && <p className="notice" role="alert">{notice}</p>}
          <div className="panel-actions">
            <button className="regenerate-button" onClick={regenerate}><RefreshCw size={15} /> Regenerate</button>
            <button className="download-button" onClick={downloadPortrait} disabled={!particleCount} aria-label="Download particle portrait as PNG" title="Download PNG"><Download size={17} /></button>
          </div>
          <div className="panel-footnote"><span>✳</span> Every pixel has a pulse.</div>
        </aside>
      </section>

      <footer className="footer"><span>AN EXPERIMENT IN REMEMBERING</span><span className="footer-center">Made of light, one particle at a time</span><span>STILL STUDIO <span className="footer-star">✳</span> 2026</span></footer>
      <input ref={inputRef} className="visually-hidden" type="file" accept="image/jpeg,image/png,.jpg,.jpeg,.png" onChange={(event) => { loadFile(event.target.files?.[0]); event.target.value = ''; }} />
    </main>
  );
}