/**
 * sfx.js — Modern AAA Sci-Fi UI Sound Synthesizer (Web Audio API)
 */
(function (global) {
    class TacticalSfx {
        constructor(enabled = true) {
            this.enabled = enabled;
            this.ctx = null;
        }

        setEnabled(val) {
            this.enabled = Boolean(val);
        }

        play(effect) {
            if (!this.enabled) return;
            try {
                if (!this.ctx) {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    if (!AudioCtx) return;
                    this.ctx = new AudioCtx();
                }
                if (this.ctx.state === 'suspended') {
                    this.ctx.resume();
                }

                const now = this.ctx.currentTime;
                const tone = (freq, delay, dur, type = 'sine', vol = 0.06, slideTo = null) => {
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = type;
                    osc.frequency.setValueAtTime(freq, now + delay);
                    if (slideTo) {
                        osc.frequency.exponentialRampToValueAtTime(slideTo, now + delay + dur);
                    }
                    gain.gain.setValueAtTime(0.001, now + delay);
                    gain.gain.linearRampToValueAtTime(vol, now + delay + 0.015);
                    gain.gain.exponentialRampToValueAtTime(0.0008, now + delay + dur);
                    osc.connect(gain);
                    gain.connect(this.ctx.destination);
                    osc.start(now + delay);
                    osc.stop(now + delay + dur + 0.02);
                };

                switch (effect) {
                    case 'add':
                        tone(520, 0, 0.08, 'triangle', 0.05, 780);
                        tone(987.77, 0.05, 0.14, 'sine', 0.055);
                        break;
                    case 'complete':
                        tone(523.25, 0, 0.22, 'sine', 0.065);
                        tone(659.25, 0.05, 0.24, 'sine', 0.055);
                        tone(783.99, 0.1, 0.28, 'triangle', 0.05);
                        tone(1046.5, 0.15, 0.35, 'sine', 0.06);
                        break;
                    case 'levelup':
                        tone(130.81, 0, 0.35, 'triangle', 0.09);
                        [523.25, 659.25, 783.99, 987.77, 1318.51].forEach((f, idx) => {
                            tone(f, idx * 0.065, 0.35, 'sine', 0.06);
                        });
                        break;
                    case 'achievement':
                        tone(659.25, 0, 0.2, 'triangle', 0.06);
                        tone(880, 0.07, 0.24, 'sine', 0.065);
                        tone(1318.51, 0.14, 0.35, 'sine', 0.06);
                        break;
                    case 'delete':
                        tone(320, 0, 0.12, 'triangle', 0.06, 150);
                        break;
                    case 'click':
                    default:
                        tone(760, 0, 0.045, 'sine', 0.035, 580);
                        break;
                }
            } catch {
                // Audio context unavailable
            }
        }
    }

    global.QuestSfx = { TacticalSfx };
})(window);
