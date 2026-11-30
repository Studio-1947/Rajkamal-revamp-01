/* Globals set by the static site's scripts that React code calls into (public/kt/mobile-nav.js). */

interface RKStoreApi {
  addToCart(id: string): void;
  toggleWish(id: string): boolean;
  isWished(id: string): boolean;
  openCart(full?: boolean): void;
  toast(message: string): void;
  /** native share sheet where there is one, otherwise copies the link */
  share(data: { title?: string; text?: string; url?: string }): void;
  refresh(): void;
}

/* Web Speech API (Chrome / Safari only), for voice search */
interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
}
interface SpeechRecognitionResultEventLike extends Event {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

interface Window {
  RKStore?: RKStoreApi;
  SpeechRecognition?: new () => SpeechRecognitionLike;
  webkitSpeechRecognition?: new () => SpeechRecognitionLike;
}
