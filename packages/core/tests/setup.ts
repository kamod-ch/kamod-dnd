import { afterAll } from "vitest";

// Preact's effect scheduler assumes requestAnimationFrame and
// cancelAnimationFrame are available as a pair. Some jsdom environments only
// expose requestAnimationFrame, which can leave a delayed effect flush throwing
// after a test has completed.
if (typeof globalThis.requestAnimationFrame !== "function") {
  globalThis.requestAnimationFrame = (callback) => setTimeout(() => callback(performance.now()), 0);
}

if (typeof globalThis.cancelAnimationFrame !== "function") {
  globalThis.cancelAnimationFrame = (handle) => clearTimeout(handle);
}

// Preact schedules a fallback timeout (~100ms) for effect flushes. If it fires
// after vitest tears down the jsdom globals, cancelAnimationFrame is gone and
// the run reports an unhandled error. Let pending flushes settle first.
afterAll(() => new Promise<void>((resolve) => setTimeout(resolve, 150)));
