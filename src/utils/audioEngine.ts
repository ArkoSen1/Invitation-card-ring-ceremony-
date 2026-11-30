// Synthesizes a gentle, romantic Indian sitar/harp & chime ambient melody
// using the Web Audio API with soft fade-in so background music always works
// cleanly out-of-the-box without external network failures, while also supporting
// custom uploaded MP3 files.

class RomanticAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlayingSynth = false;
  private intervalId: number | null = null;
  private customAudio: HTMLAudioElement | null = null;
  private currentCustomUrl = '';

  // Warm Raga Yaman / Desh inspired pentatonic/melodic frequencies (Hz)
  private melodyNotes = [
    261.63, // Sa (C4)
    293.66, // Re (D4)
    329.63, // Ga (E4)
    392.00, // Pa (G4)
    440.00, // Dha (A4)
    493.88, // Ni (B4)
    523.25, // Sa (C5)
    587.33, // Re (D5)
    659.25, // Ga (E5)
  ];

  private chordPads = [
    [130.81, 196.00, 261.63, 329.63], // C Maj
    [146.83, 220.00, 293.66, 369.99], // D
    [196.00, 246.94, 293.66, 392.00], // G Maj
    [130.81, 196.00, 261.63, 329.63], // C Maj
  ];

  private stepIndex = 0;

  public startWithFadeIn(customMp3Url?: string) {
    if (customMp3Url) {
      this.stopSynth();
      if (!this.customAudio || this.currentCustomUrl !== customMp3Url) {
        if (this.customAudio) {
          this.customAudio.pause();
        }
        this.customAudio = new Audio(customMp3Url);
        this.customAudio.loop = true;
        this.currentCustomUrl = customMp3Url;
      }
      this.customAudio.volume = 0.05;
      this.customAudio.play().catch(() => {});
      // Smooth fade-in
      let vol = 0.05;
      const fadeInterval = window.setInterval(() => {
        if (!this.customAudio || this.customAudio.paused) {
          clearInterval(fadeInterval);
          return;
        }
        vol = Math.min(0.65, vol + 0.05);
        this.customAudio.volume = vol;
        if (vol >= 0.65) clearInterval(fadeInterval);
      }, 150);
      return;
    }

    // Otherwise play built-in romantic instrumental synth
    if (this.customAudio) {
      this.customAudio.pause();
    }
    if (this.isPlayingSynth) return;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.isPlayingSynth = true;
    const now = this.ctx.currentTime;
    this.masterGain?.gain.cancelScheduledValues(now);
    this.masterGain?.gain.setValueAtTime(0.01, now);
    this.masterGain?.gain.linearRampToValueAtTime(0.28, now + 2.5);

    this.playStep();
    this.intervalId = window.setInterval(() => {
      if (this.isPlayingSynth) {
        this.playStep();
      }
    }, 850);
  }

  private playStep() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    // Play a plucked sitar/harp note
    const pattern = [0, 2, 3, 4, 6, 4, 3, 2, 1, 3, 5, 6, 7, 6, 4, 3];
    const noteFreq = this.melodyNotes[pattern[this.stepIndex % pattern.length]];

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(noteFreq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(noteFreq * 2, now);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.12, now);
    harmonicGain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);

    noteGain.gain.setValueAtTime(0.001, now);
    noteGain.gain.linearRampToValueAtTime(0.32, now + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.001, now + 2.1);

    osc.connect(noteGain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 2.2);
    harmonic.stop(now + 1.2);

    // Every 4 steps, play a warm drone pad chord
    if (this.stepIndex % 4 === 0) {
      const chord = this.chordPads[Math.floor(this.stepIndex / 4) % this.chordPads.length];
      chord.forEach((freq) => {
        if (!this.ctx || !this.masterGain) return;
        const padOsc = this.ctx.createOscillator();
        const padGain = this.ctx.createGain();
        padOsc.type = 'sine';
        padOsc.frequency.setValueAtTime(freq, now);

        padGain.gain.setValueAtTime(0.001, now);
        padGain.gain.linearRampToValueAtTime(0.045, now + 0.8);
        padGain.gain.exponentialRampToValueAtTime(0.001, now + 3.4);

        padOsc.connect(padGain);
        padGain.connect(this.masterGain);

        padOsc.start(now);
        padOsc.stop(now + 3.5);
      });
    }

    this.stepIndex++;
  }

  public playCelebrationChime() {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.25, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    const now = this.ctx.currentTime;
    const sparkleNotes = [523.25, 659.25, 783.99, 1046.5];
    sparkleNotes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      g.gain.setValueAtTime(0.001, now + idx * 0.08);
      g.gain.linearRampToValueAtTime(0.14, now + idx * 0.08 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 1.2);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 1.3);
    });
  }

  private stopSynth() {
    this.isPlayingSynth = false;
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.3);
    }
  }

  public pause() {
    if (this.customAudio && !this.customAudio.paused) {
      this.customAudio.pause();
    }
    this.stopSynth();
  }
}

export const romanticAudio = new RomanticAudioEngine();
