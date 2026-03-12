import { useEffect, useRef } from 'react';

export const ParallaxBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    const onResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    // Mouse tracking
    let mouseX = W / 2;
    let mouseY = H / 2;
    const onMouse = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('mousemove', onMouse);

    // Scroll tracking
    let scrollProgress = 0;
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = docHeight > 0 ? window.scrollY / docHeight : 0;
    };
    window.addEventListener('scroll', onScroll);

    // Stars with depth for 4D effect
    const stars: Array<{ x: number; y: number; r: number; opacity: number; depth: number }> = Array.from({ length: 200 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.8,
      opacity: Math.random() * 0.7 + 0.3,
      depth: Math.random(), // 0 = far, 1 = close
    }));

    // Shooting stars
    interface ShootingStar {
      x: number;
      y: number;
      vx: number;
      vy: number;
      age: number;
      maxAge: number;
      color: string;
    }
    const shootingStars: ShootingStar[] = [];

    const createShootingStar = () => {
      const side = Math.random() > 0.5 ? 'top' : 'side';
      let x, y, vx, vy;

      if (side === 'top') {
        x = Math.random() * W;
        y = -50;
        vx = (Math.random() - 0.5) * 8;
        vy = 6 + Math.random() * 4;
      } else {
        x = -50;
        y = Math.random() * (H * 0.6);
        vx = 6 + Math.random() * 4;
        vy = (Math.random() - 0.5) * 8;
      }

      const colors = ['#00ffff', '#ff00ff', '#0099ff', '#ffff00', '#00ff99'];
      shootingStars.push({
        x,
        y,
        vx,
        vy,
        age: 0,
        maxAge: 120,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    };

    let frame = 0;
    let shootingStarSpawner = 0;

    const animate = () => {
      frame++;
      shootingStarSpawner++;

      // Spawn shooting stars randomly
      if (shootingStarSpawner > 80 && Math.random() > 0.85) {
        createShootingStar();
        shootingStarSpawner = 0;
      }

      // Much darker background gradient (deep space)
      const bgGradient = ctx.createLinearGradient(0, 0, 0, H);
      bgGradient.addColorStop(0, '#0a0a1a');
      bgGradient.addColorStop(0.3, '#0d0d2b');
      bgGradient.addColorStop(0.6, '#1a0a3d');
      bgGradient.addColorStop(1, '#0f0620');
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, W, H);

      // Parallax offsets derived from mouse and scroll for layered depth
      const px = (mouseX - W / 2) / W; // -0.5 .. 0.5
      const py = (mouseY - H / 2) / H;
      const cameraZ = scrollProgress; // 0..1

      // Darker nebula clouds with different colors (lower alpha, parallaxed)
      ctx.save();
      ctx.globalAlpha = 0.035; // subtle to avoid popping

      const n1x = W * 0.22 + frame * 0.12 + px * 120 * (0.6 + cameraZ * 0.6);
      const n1y = H * 0.28 + py * 60 * 0.6;
      const nebulaGradient1 = ctx.createRadialGradient(n1x, n1y, 120, n1x, n1y, 520);
      nebulaGradient1.addColorStop(0, '#2a00ff');
      nebulaGradient1.addColorStop(0.45, '#5e00d8');
      nebulaGradient1.addColorStop(1, 'transparent');
      ctx.fillStyle = nebulaGradient1;
      ctx.fillRect(0, 0, W, H);

      const n2x = W * 0.78 - frame * 0.1 + px * -90 * (0.5 + cameraZ * 0.5);
      const n2y = H * 0.68 + py * 80 * 0.5;
      const nebulaGradient2 = ctx.createRadialGradient(n2x, n2y, 90, n2x, n2y, 520);
      nebulaGradient2.addColorStop(0, '#00eedd');
      nebulaGradient2.addColorStop(0.45, '#0099bb');
      nebulaGradient2.addColorStop(1, 'transparent');
      ctx.fillStyle = nebulaGradient2;
      ctx.fillRect(0, 0, W, H);

      const n3x = W * 0.5 + px * 40 * (0.4 + cameraZ * 0.6) + Math.sin(frame * 0.006) * 8;
      const n3y = H * 0.5 + py * 40 * 0.4 + Math.cos(frame * 0.005) * 12;
      const nebulaGradient3 = ctx.createRadialGradient(n3x, n3y, 140, n3x, n3y, 560);
      nebulaGradient3.addColorStop(0, '#ff0077');
      nebulaGradient3.addColorStop(0.45, '#cc0066');
      nebulaGradient3.addColorStop(1, 'transparent');
      ctx.fillStyle = nebulaGradient3;
      ctx.fillRect(0, 0, W, H);

      ctx.restore();

      // Draw stars with depth-aware parallax (small movement against mouse and scroll)
      stars.forEach((star, idx) => {
        const twinkle = Math.sin(frame * (0.018 + star.depth * 0.002) + star.x * 0.0006 + star.y * 0.0006) * 0.5 + 0.5;
        const pulse = Math.sin(frame * (0.009 + star.depth * 0.001) + idx) * 0.18 + 0.82;
        const depthInfluence = Math.pow(star.depth, 2);
        const finalOpacity = star.opacity * twinkle * pulse * (0.55 + depthInfluence * 0.45);
        const displaySize = star.r * (0.35 + star.depth * 0.8);

        // Parallax offsets
        const sx = star.x + px * (star.depth - 0.5) * 260 + (star.depth - 0.5) * cameraZ * -120;
        const sy = star.y + py * (star.depth - 0.5) * 160 + (star.depth - 0.5) * cameraZ * -80;

        // Color based on depth (far stars are cooler, close are warmer/whiter)
        if (idx % 8 === 0) {
          const hue = 200 + star.depth * 140;
          const sat = 45 + star.depth * 45;
          const light = 45 + star.depth * 35;
          ctx.fillStyle = `hsla(${hue}, ${sat}%, ${light}%, ${finalOpacity})`;
        } else {
          const c = Math.round(200 + star.depth * 55);
          ctx.fillStyle = `rgba(${c}, ${c}, 255, ${finalOpacity})`;
        }

        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(0.3, displaySize), 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw shooting stars (smooth fade in/out)
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.age++;

        if (s.age > s.maxAge || s.x > W + 100 || s.y > H + 100) {
          shootingStars.splice(i, 1);
          continue;
        }

        const progress = s.age / s.maxAge;
        
        // Smooth fade: quick fade-in (first 15%), hold, then fade-out (last 30%)
        let trailAlpha;
        if (progress < 0.15) {
          trailAlpha = progress / 0.15 * 0.5; // Fade in smoothly
        } else if (progress > 0.7) {
          trailAlpha = (1 - progress) / 0.3 * 0.5; // Fade out smoothly
        } else {
          trailAlpha = 0.5; // Hold steady in middle
        }

        // Subtle glow (very faint)
        ctx.save();
        const glowGrad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 25);
        glowGrad.addColorStop(0, `rgba(255, 255, 255, ${trailAlpha * 0.15})`);
        glowGrad.addColorStop(0.5, `rgba(255, 255, 255, ${trailAlpha * 0.05})`);
        glowGrad.addColorStop(1, `rgba(255, 255, 255, 0)`);
        ctx.fillStyle = glowGrad;
        ctx.fillRect(s.x - 25, s.y - 25, 50, 50);
        ctx.restore();

        // Main shooting star line with color (subtle)
        ctx.save();
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = trailAlpha * 0.7;
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 20, s.y - s.vy * 20);
        ctx.stroke();
        ctx.restore();

        // Subtle head of shooting star
        ctx.save();
        ctx.globalAlpha = trailAlpha * 0.8;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Floating space dust particles (subtle depth layers)
      ctx.save();
      for (let i = 0; i < 30; i++) {
        const layer = (i % 3) / 3; // 0..0.66
        const dustX = (frame * (0.2 + layer * 0.6) + i * 92 + px * layer * 200) % (W + 200) - 100;
        const dustY = (frame * (0.15 + layer * 0.4) + i * 68 + py * layer * 120) % (H + 200) - 100;
        const dustSize = 0.4 + layer * 1.6;
        const alpha = 0.02 + layer * 0.06;
        ctx.fillStyle = layer > 0.45 ? `rgba(0, 220, 195, ${alpha})` : `rgba(255,255,255,${alpha})`;
        ctx.beginPath();
        ctx.arc(dustX, dustY, dustSize, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Soft vignette for depth and focus (reduced intensity)
      ctx.save();
      ctx.globalAlpha = 0.5;
      const vignetteGradient = ctx.createRadialGradient(W / 2 + px * 60, H / 2 + py * 30, 0, W / 2 + px * 60, H / 2 + py * 30, Math.max(W, H) * (0.7 + cameraZ * 0.15));
      vignetteGradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vignetteGradient.addColorStop(1, 'rgba(0, 0, 6, 0.85)');
      ctx.fillStyle = vignetteGradient;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        display: 'block',
      }}
    />
  );
};