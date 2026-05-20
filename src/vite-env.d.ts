/// <reference types="vite/client" />

// Pendo agent global — injected by the Pendo install snippet at runtime.
// The `typeof pendo !== 'undefined'` guard in track calls handles the case
// where the snippet has not loaded yet or is absent.
declare const pendo: {
  track(eventName: string, properties?: Record<string, unknown>): void
  initialize(options: Record<string, unknown>): void
  identify(options: Record<string, unknown>): void
  updateOptions(options: Record<string, unknown>): void
}
