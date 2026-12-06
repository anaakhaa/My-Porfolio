class StudioAudioEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private unlockBound = false;

  constructor() {
    this.bindGestureUnlock();
  }

  private bindGestureUnlock(): void {
    if (typeof window === 'undefined' || this.unlockBound) return;
    this.unlockBound = true;
    const unlock = () => {
      if (!this.enabled) return;
      const ctx = this.getContext();
      if (ctx && ctx.state === 'suspended') {
        void ctx.resume().catch(() => undefined);
      }
      if (ctx && ctx.state === 'running') {
        window.removeEventListener('pointerdown', unlock);
        window.removeEventListener('keydown', unlock);
        window.removeEventListener('touchstart', unlock);
      }
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(val: boolean): void {
    this.enabled = val;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  public playTick(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(580, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.042);
      gain.gain.setValueAtTime(0.032, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.048);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.052);
    } catch {
      // Ignore audio gesture restrictions
    }
  }

  public playPop(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(360, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(680, ctx.currentTime + 0.075);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.085);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    } catch {
      // Ignore audio gesture restrictions
    }
  }

  public playPing(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      harmonic.type = 'sine';
      osc.frequency.setValueAtTime(784, now);
      osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.09);
      harmonic.frequency.setValueAtTime(1174.66, now);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);
      osc.connect(gain);
      harmonic.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      harmonic.start(now);
      osc.stop(now + 0.23);
      harmonic.stop(now + 0.23);
    } catch {
      // Ignore audio gesture restrictions
    }
  }

  public playWhoosh(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const bufferSize = Math.floor(ctx.sampleRate * 0.14);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(420, now);
      filter.frequency.exponentialRampToValueAtTime(1400, now + 0.13);
      filter.Q.value = 1.4;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.145);
    } catch {
      // Ignore audio gesture restrictions
    }
  }

  // Gentle bubble pop / clean chime effect matching the dynamic island audio cue in the reference video
  public playBubbleChime(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.12); // A5
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    } catch {
      // Ignore audio gesture restrictions
    }
  }

  /**
   * Classic cartoon "*Snore* Mimimimimimimi" sleeping sound effect:
   * 1) Low gravelly cartoon inhale snore ("hooonk...")
   * 2) Rapid cute descending vocalized whistle pulses ("mi-mi-mi-mi-mi-mi")
   */
  public playCartoonSnoreMimimi(volumeScale = 1): void {
    const ctx = this.getContext();
    if (!ctx || ctx.state !== 'running') return;
    try {
      const now = ctx.currentTime;

      // --- Part 1: Low Cartoon Inhale Snore ("*Snore*") ---
      const snoreOsc = ctx.createOscillator();
      const snoreLfo = ctx.createOscillator();
      const snoreLfoGain = ctx.createGain();
      const snoreFilter = ctx.createBiquadFilter();
      const snoreGain = ctx.createGain();

      snoreOsc.type = 'sawtooth';
      snoreOsc.frequency.setValueAtTime(108, now);
      snoreOsc.frequency.linearRampToValueAtTime(148, now + 0.26);
      snoreOsc.frequency.linearRampToValueAtTime(124, now + 0.44);

      // Vibrato / flutter for realistic comical snore rattle
      snoreLfo.type = 'sine';
      snoreLfo.frequency.setValueAtTime(24, now);
      snoreLfoGain.gain.setValueAtTime(22, now);
      snoreLfo.connect(snoreLfoGain);
      snoreLfoGain.connect(snoreOsc.frequency);

      snoreFilter.type = 'lowpass';
      snoreFilter.frequency.setValueAtTime(360, now);
      snoreFilter.Q.value = 2.2;

      snoreGain.gain.setValueAtTime(0.0001, now);
      snoreGain.gain.linearRampToValueAtTime(0.042 * volumeScale, now + 0.08);
      snoreGain.gain.setValueAtTime(0.042 * volumeScale, now + 0.30);
      snoreGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.45);

      snoreOsc.connect(snoreFilter);
      snoreFilter.connect(snoreGain);
      snoreGain.connect(ctx.destination);

      snoreOsc.start(now);
      snoreLfo.start(now);
      snoreOsc.stop(now + 0.46);
      snoreLfo.stop(now + 0.46);

      // Soft airy breath noise behind the inhale snore
      const noiseLen = Math.floor(ctx.sampleRate * 0.42);
      const noiseBuffer = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
      const noiseData = noiseBuffer.getChannelData(0);
      for (let i = 0; i < noiseLen; i += 1) {
        noiseData[i] = (Math.random() * 2 - 1) * Math.sin((i / noiseLen) * Math.PI);
      }
      const noiseSrc = ctx.createBufferSource();
      noiseSrc.buffer = noiseBuffer;
      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.setValueAtTime(520, now);
      noiseFilter.Q.value = 1.6;
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.022 * volumeScale, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.42);

      noiseSrc.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noiseSrc.start(now);
      noiseSrc.stop(now + 0.43);

      // --- Part 2: Whimsical "Mi-mi-mi-mi-mi-mi" Exhale Pulses ---
      const syllables = [920, 880, 840, 800, 755, 710];
      const startOffset = 0.50;
      const step = 0.105;

      syllables.forEach((baseFreq, idx) => {
        const t = now + startOffset + idx * step;
        const miOsc = ctx.createOscillator();
        const miHarmonic = ctx.createOscillator();
        const miGain = ctx.createGain();

        miOsc.type = 'sine';
        miHarmonic.type = 'triangle';

        // Cute pitch scoop up then gentle drop for each "mi"
        miOsc.frequency.setValueAtTime(baseFreq * 0.86, t);
        miOsc.frequency.exponentialRampToValueAtTime(baseFreq * 1.06, t + 0.028);
        miOsc.frequency.exponentialRampToValueAtTime(baseFreq * 0.88, t + 0.088);

        miHarmonic.frequency.setValueAtTime(baseFreq * 2 * 0.86, t);
        miHarmonic.frequency.exponentialRampToValueAtTime(baseFreq * 2 * 1.02, t + 0.04);

        const peakVol = (0.042 - idx * 0.003) * volumeScale;
        miGain.gain.setValueAtTime(0.0005, t);
        miGain.gain.linearRampToValueAtTime(peakVol, t + 0.018);
        miGain.gain.exponentialRampToValueAtTime(0.0005, t + 0.092);

        const harmonicGain = ctx.createGain();
        harmonicGain.gain.setValueAtTime(0.18, t);

        miOsc.connect(miGain);
        miHarmonic.connect(harmonicGain);
        harmonicGain.connect(miGain);
        miGain.connect(ctx.destination);

        miOsc.start(t);
        miHarmonic.start(t);
        miOsc.stop(t + 0.096);
        miHarmonic.stop(t + 0.096);
      });
    } catch {
      // Ignore audio gesture restrictions
    }
  }

  // Cartoon "*Snore* Mimimimimimimi" sound when the floating guide eyes nod off to sleep
  public playSleep(): void {
    this.playCartoonSnoreMimimi(1);
  }

  // Cheerful wake-up bubble chime when user moves cursor or scrolls to awaken the guide
  public playWake(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const bell = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      bell.type = 'sine';

      // Ascending wake tones: A4 -> G5 -> C6
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.08);

      bell.frequency.setValueAtTime(659.25, now);
      bell.frequency.exponentialRampToValueAtTime(1046.5, now + 0.14);

      gain.gain.setValueAtTime(0.048, now);
      gain.gain.exponentialRampToValueAtTime(0.0006, now + 0.22);

      osc.connect(gain);
      bell.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      bell.start(now);
      osc.stop(now + 0.24);
      bell.stop(now + 0.24);
    } catch {
      // Ignore audio gesture restrictions
    }
  }

  // Repeating gentle cartoon "*Snore* Mimimimimimimi" loop while asleep
  public playSnooze(): void {
    this.playCartoonSnoreMimimi(0.72);
  }
}

export const studioAudio = new StudioAudioEngine();
