class SoundEngine {
  private audioCtx: AudioContext | null = null;

  private initContext() {
    if (!this.audioCtx) {
      this.audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
  }

  private playTone(freq: number, type: OscillatorType, duration: number, volume: number) {
    this.initContext();
    if (!this.audioCtx) return;

    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
    
    gain.gain.setValueAtTime(volume, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start();
    osc.stop(this.audioCtx.currentTime + duration);
  }

  playSuccessSound() {
    this.playTone(440, "sine", 0.1, 0.3);
    setTimeout(() => this.playTone(880, "sine", 0.2, 0.2), 50);
  }

  playFailSound() {
    this.playTone(220, "sawtooth", 0.3, 0.2);
    setTimeout(() => this.playTone(110, "sawtooth", 0.4, 0.2), 100);
  }

  playComboSound(combo: number) {
    const freq = 440 + (combo * 40);
    this.playTone(freq, "triangle", 0.1, 0.2);
  }

  playClearSound() {
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, "sine", 0.4, 0.2), i * 150);
    });
  }

  playGameOverSound() {
    this.playTone(110, "sawtooth", 0.5, 0.2);
    setTimeout(() => this.playTone(82.41, "sawtooth", 0.8, 0.2), 200);
  }

  playWarningSound() {
    this.playTone(440, "square", 0.1, 0.1);
  }
}

export const soundEngine = new SoundEngine();
