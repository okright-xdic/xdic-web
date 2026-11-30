import { registerPlugin } from '@capacitor/core';

let sharedApp: unknown;

export function getXdicAppLifecycle<T>(): T {
  if (sharedApp === undefined) {
    sharedApp = registerPlugin<T>('App');
  }
  return sharedApp as T;
}
