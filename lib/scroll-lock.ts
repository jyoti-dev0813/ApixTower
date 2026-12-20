type Listener = (locked: boolean) => void;

const listeners = new Set<Listener>();

export function setScrollLocked(locked: boolean) {
  listeners.forEach((listener) => listener(locked));
}

export function subscribeScrollLock(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
