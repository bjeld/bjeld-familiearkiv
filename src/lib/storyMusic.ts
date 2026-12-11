import type { StoryMood } from './story';

/**
 * Generativ filmmusik med Web Audio API – ingen lydfiler og ingen
 * ophavsretsbeskyttet musik. En blød strygerflade bærer akkorden, et
 * stille klaver spiller arpeggioer over den, og alt sendes gennem en
 * syntetisk rumklang. Akkorden skifter efter scenens stemning.
 */

/** MIDI-toner pr. stemning (i d-mol; slutningen løfter sig til D-dur). */
const CHORDS: Record<StoryMood, number[]> = {
  åbning: [38, 50, 57, 62, 64, 65],    // Dm(add9)
  lys: [41, 53, 60, 64, 69],           // Fmaj7
  varm: [34, 46, 58, 62, 65, 69],      // B♭maj7
  sorg: [43, 55, 58, 62, 65],          // Gm7
  håb: [36, 48, 55, 60, 62, 67],       // Csus2
  afslutning: [38, 50, 57, 62, 66, 69], // D-dur – picardisk slutning
};

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

interface Voice {
  oscs: OscillatorNode[];
  gain: GainNode;
}

export class StoryMusic {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private padBus!: GainNode;
  private pianoBus!: GainNode;
  private voices: Voice[] = [];
  private chord: number[] = CHORDS.åbning;
  private timer: number | null = null;
  private step = 0;
  private muted = false;

  /** Skal kaldes fra et klik (browserens autoplay-regler). */
  start(mood: StoryMood) {
    if (this.ctx) return;
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    this.ctx = ctx;

    const reverb = ctx.createConvolver();
    reverb.buffer = this.impulse(4.2, 2.6);
    const wet = ctx.createGain();
    wet.gain.value = 0.55;
    const dry = ctx.createGain();
    dry.gain.value = 0.6;

    this.master = ctx.createGain();
    this.master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    this.master.connect(comp).connect(ctx.destination);

    const bus = ctx.createGain();
    bus.connect(dry).connect(this.master);
    bus.connect(reverb).connect(wet).connect(this.master);

    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 1100;
    padFilter.Q.value = 0.4;
    // En langsom "åndedræt" i filteret giver liv til fladen.
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 380;
    lfo.connect(lfoGain).connect(padFilter.frequency);
    lfo.start();

    this.padBus = ctx.createGain();
    this.padBus.gain.value = 0.16;
    this.padBus.connect(padFilter).connect(bus);

    this.pianoBus = ctx.createGain();
    this.pianoBus.gain.value = 0.22;
    this.pianoBus.connect(bus);

    this.master.gain.setTargetAtTime(this.muted ? 0 : 0.8, ctx.currentTime, 1.4);
    this.setMood(mood, true);
    this.timer = window.setInterval(() => this.tick(), 620);
  }

  setMood(mood: StoryMood, immediate = false) {
    if (!this.ctx) return;
    const next = CHORDS[mood];
    if (!immediate && next === this.chord && this.voices.length) return;
    this.chord = next;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    for (const v of this.voices) {
      v.gain.gain.cancelScheduledValues(now);
      v.gain.gain.setTargetAtTime(0, now, 1.1);
      v.oscs.forEach((o) => o.stop(now + 6));
    }
    this.voices = next.map((note, i) => {
      const gain = ctx.createGain();
      gain.gain.value = 0;
      gain.gain.setTargetAtTime(i === 0 ? 0.55 : 0.32, now, 1.6);
      const oscs = [-7, 6].map((detune) => {
        const o = ctx.createOscillator();
        o.type = i === 0 ? 'triangle' : 'sawtooth';
        o.frequency.value = hz(note);
        o.detune.value = detune;
        o.connect(gain);
        o.start(now);
        return o;
      });
      gain.connect(this.padBus);
      return { oscs, gain };
    });
    this.step = 0;
  }

  /** Stille klaver: stigende og faldende brudte akkorder med lidt luft. */
  private tick() {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const upper = this.chord.slice(1).map((n) => n + 12);
    const pattern = [0, 1, 2, 3, 2, 1, -1, 4];
    const idx = pattern[this.step % pattern.length];
    this.step++;
    if (idx < 0 || Math.random() < 0.12) return;
    const note = upper[idx % upper.length] + (this.step % 16 >= 12 ? 12 : 0);
    this.pianoNote(hz(note), 0.5 + Math.random() * 0.25);
  }

  private pianoNote(freq: number, velocity: number) {
    const ctx = this.ctx!;
    const t = ctx.currentTime + Math.random() * 0.04;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(velocity, t + 0.012);
    g.gain.exponentialRampToValueAtTime(velocity * 0.35, t + 0.5);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3.4);
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 2600;
    [1, 2, 3].forEach((h, i) => {
      const o = ctx.createOscillator();
      o.type = i === 0 ? 'triangle' : 'sine';
      o.frequency.value = freq * h;
      const og = ctx.createGain();
      og.gain.value = [1, 0.28, 0.1][i];
      o.connect(og).connect(tone);
      o.start(t);
      o.stop(t + 3.6);
    });
    tone.connect(g).connect(this.pianoBus);
  }

  /** Syntetisk rumklang: aftagende støj. */
  private impulse(seconds: number, decay: number) {
    const ctx = this.ctx!;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** decay;
    }
    return buf;
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.8, this.ctx.currentTime, 0.4);
  }

  pause() {
    void this.ctx?.suspend();
  }

  resume() {
    void this.ctx?.resume();
  }

  /** Langsom udtoning og oprydning. */
  stop() {
    const ctx = this.ctx;
    if (!ctx) return;
    if (this.timer) window.clearInterval(this.timer);
    this.timer = null;
    this.master.gain.setTargetAtTime(0, ctx.currentTime, 0.5);
    this.ctx = null;
    this.voices = [];
    window.setTimeout(() => void ctx.close(), 2500);
  }
}
