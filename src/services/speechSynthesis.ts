import { DialogueLine } from '../types';

class NaturalSpeechEngine {
  private voices: SpeechSynthesisVoice[] = [];
  private listeners: Set<(isSpeaking: boolean) => void> = new Set();
  private currentlySpeakingId: string | null = null;
  private activeStopFn: (() => void) | null = null;
  private speakingState: boolean = false;

  constructor() {
    this.initVoices();
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = () => this.initVoices();
    }
  }

  public subscribe(listener: (isSpeaking: boolean) => void): () => void {
    this.listeners.add(listener);
    listener(this.speakingState);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners(isSpeaking: boolean) {
    this.speakingState = isSpeaking;
    if (!isSpeaking) {
      this.currentlySpeakingId = null;
    }
    this.listeners.forEach((fn) => fn(isSpeaking));
  }

  public getIsSpeaking(): boolean {
    return this.speakingState || (typeof window !== 'undefined' && !!window.speechSynthesis?.speaking);
  }

  public getCurrentlySpeakingId(): string | null {
    return this.currentlySpeakingId;
  }

  private initVoices() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      this.voices = window.speechSynthesis.getVoices();
    }
  }

  public getVoiceForGender(gender: 'male' | 'female'): SpeechSynthesisVoice | null {
    if (this.voices.length === 0) {
      this.initVoices();
    }

    const malePrefs = [
      "Microsoft Guy Online (Natural) - English (United States)",
      "Microsoft David",
      "Google UK English Male",
      "Daniel",
      "Alex",
    ];

    const femalePrefs = [
      "Microsoft Aria Online (Natural) - English (United States)",
      "Microsoft Jenny Online (Natural) - English (United States)",
      "Google US English",
      "Microsoft Zira",
      "Samantha",
    ];

    const prefs = gender === 'male' ? malePrefs : femalePrefs;
    for (const name of prefs) {
      const v = this.voices.find((voice) => voice.name.includes(name));
      if (v) return v;
    }

    // Fallback to any English voice
    return (
      this.voices.find((v) => v.lang === 'en-US') ||
      this.voices.find((v) => v.lang.startsWith('en')) ||
      null
    );
  }

  public speakText(text: string, gender: 'male' | 'female' = 'female', onEnd?: () => void, id?: string) {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    // If already playing the same item, toggle stop
    if (id && this.currentlySpeakingId === id && this.getIsSpeaking()) {
      this.stop();
      return;
    }

    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    utterance.pitch = gender === 'male' ? 0.9 : 1.1;

    const voice = this.getVoiceForGender(gender);
    if (voice) {
      utterance.voice = voice;
    }

    this.currentlySpeakingId = id || text;
    this.notifyListeners(true);

    const handleEnd = () => {
      this.notifyListeners(false);
      if (onEnd) onEnd();
    };

    utterance.onend = handleEnd;
    utterance.onerror = handleEnd;

    window.speechSynthesis.speak(utterance);
  }

  public playDialogueSequence(
    sequence: DialogueLine[],
    onLineChange: (index: number) => void,
    onComplete: () => void
  ): { stop: () => void } {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      return { stop: () => {} };
    }

    this.stop();
    let currentIndex = 0;
    let isCancelled = false;

    this.currentlySpeakingId = 'dialogue_sequence';
    this.notifyListeners(true);

    const playNext = () => {
      if (isCancelled || currentIndex >= sequence.length) {
        if (!isCancelled) {
          this.notifyListeners(false);
          onComplete();
        }
        return;
      }

      onLineChange(currentIndex);
      const line = sequence[currentIndex];
      const utterance = new SpeechSynthesisUtterance(line.text);
      utterance.lang = 'en-US';
      utterance.rate = 0.95;
      utterance.pitch = line.gender === 'male' ? 0.9 : 1.1;

      const voice = this.getVoiceForGender(line.gender);
      if (voice) utterance.voice = voice;

      utterance.onend = () => {
        if (isCancelled) return;
        currentIndex++;
        setTimeout(playNext, 400);
      };

      utterance.onerror = () => {
        if (isCancelled) return;
        currentIndex++;
        setTimeout(playNext, 400);
      };

      window.speechSynthesis.speak(utterance);
    };

    playNext();

    const stop = () => {
      isCancelled = true;
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      this.notifyListeners(false);
    };

    this.activeStopFn = stop;

    return { stop };
  }

  public stop() {
    if (this.activeStopFn) {
      this.activeStopFn();
      this.activeStopFn = null;
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    this.notifyListeners(false);
  }
}

export const speechEngine = new NaturalSpeechEngine();
