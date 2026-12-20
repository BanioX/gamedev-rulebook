export {};
declare global {
  interface Window {
    __GAME_ID__: { fast(seconds: number): void };
  }
}
