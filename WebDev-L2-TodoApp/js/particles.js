/**
 * particles.js — Interactive 60fps Tactical Particle Field & Quest Burst Engine
 */
(function (global) {
    class TacticalParticles {
        constructor(canvasId) {
            this.canvas = document.getElementById(canvasId);
            if (!this.canvas) return;
            this.ctx = this.canvas.getContext('2d');
            this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            this.ambient = [];
            this.bursts = [];
            this.mouse = { x: -9999, y: -9999 };
            this.rafId = null;

            this.resize();
            this.initAmbient();
            this.bindEvents();

            if (!this.reducedMotion) {
                this.loop();
            } else {
                this.drawStatic();
            }
        }

        resize() {
            this.width = window.innerWidth;
            this.height = window.innerHeight;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            this.canvas.width = this.width * dpr;
            this.canvas.height = this.height * dpr;
            this.canvas.style.width = `${this.width}px`;
            this.canvas.style.height = `${this.height}px`;
            this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        initAmbient() {
            const count = Math.min(55, Math.max(24, Math.floor((this.width * this.height) / 28000)));
            this.ambient = Array.from({ length: count }, () => ({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35 - 0.08,
                size: Math.random() * 2 + 1,
                alpha: Math.random() * 0.45 + 0.15,
                hue: Math.random() > 0.35 ? '56, 189, 248' : '168, 85, 247'
            }));
        }

        bindEvents() {
            window.addEventListener('resize', () => {
                this.resize();
                this.initAmbient();
            });

            window.addEventListener('mousemove', (e) => {
                this.mouse.x = e.clientX;
                this.mouse.y = e.clientY;
            }, { passive: true });
        }

        burst(x, y, color = '56, 189, 248', count = 22) {
            if (this.reducedMotion || !this.ctx) return;
            for (let i = 0; i < count; i++) {
                const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
                const speed = Math.random() * 4.5 + 1.8;
                this.bursts.push({
                    x,
                    y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    life: 1,
                    decay: Math.random() * 0.022 + 0.02,
                    size: Math.random() * 3 + 1.5,
                    color
                });
            }
        }

        drawStatic() {
            this.ctx.clearRect(0, 0, this.width, this.height);
            this.ambient.forEach(p => {
                this.ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
                this.ctx.fillRect(p.x, p.y, p.size, p.size);
            });
        }

        loop() {
            this.ctx.clearRect(0, 0, this.width, this.height);

            for (let i = 0; i < this.ambient.length; i++) {
                const p = this.ambient[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0) p.x = this.width;
                if (p.x > this.width) p.x = 0;
                if (p.y < 0) p.y = this.height;
                if (p.y > this.height) p.y = 0;

                const dx = this.mouse.x - p.x;
                const dy = this.mouse.y - p.y;
                const dist = Math.hypot(dx, dy);
                if (dist < 140) {
                    this.ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 140) * 0.22})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(p.x, p.y);
                    this.ctx.lineTo(this.mouse.x, this.mouse.y);
                    this.ctx.stroke();
                }

                this.ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                this.ctx.fill();
            }

            for (let i = this.bursts.length - 1; i >= 0; i--) {
                const b = this.bursts[i];
                b.x += b.vx;
                b.y += b.vy;
                b.vx *= 0.96;
                b.vy *= 0.96;
                b.life -= b.decay;

                if (b.life <= 0) {
                    this.bursts.splice(i, 1);
                    continue;
                }

                this.ctx.fillStyle = `rgba(${b.color}, ${b.life})`;
                this.ctx.beginPath();
                this.ctx.arc(b.x, b.y, b.size * b.life, 0, Math.PI * 2);
                this.ctx.fill();
            }

            this.rafId = requestAnimationFrame(() => this.loop());
        }
    }

    global.QuestParticles = { TacticalParticles };
})(window);
