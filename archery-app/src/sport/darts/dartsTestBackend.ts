/**
 * Unit test helpers: the real in-browser backend in memory, with calls that
 * can be made to fail (a full or broken IndexedDB), and darts by bed label.
 */
import {
  LocalBackend,
  createMemoryStore,
} from '@shared/localBackend/localBackend';
import { aimPoint, type Bed } from './board';
import type { AimChoice, DartsStore } from './dartsStore';

/** "T20", "D16", "5", "25", "Bull", "Miss" */
function bed(label: string): Bed {
  if (label === 'Bull') return { segment: 25, multiplier: 2 };
  if (label === '25') return { segment: 25, multiplier: 1 };
  if (label === 'Miss') return { segment: 0, multiplier: 0 };
  const m = /^([TD]?)(\d+)$/.exec(label)!;
  return {
    segment: Number(m[2]),
    multiplier: m[1] === 'T' ? 3 : m[1] === 'D' ? 2 : 1,
  };
}

/** Where a dart in that bed lands (board cm) */
function landing(label: string): { x: number; y: number } {
  return label === 'Miss' ? { x: 0, y: -20 } : aimPoint(bed(label));
}

/** Throw darts through the store, one per label */
export function throwDarts(
  store: DartsStore,
  labels: string[],
  aim: AimChoice | null = null
) {
  for (const label of labels) {
    const { x, y } = landing(label);
    store.throwDart(x, y, aim);
  }
}

/**
 * A memory backend whose calls can fail: `fail('addArrow')` fails the next
 * call; `{ skip: 1 }` lets one call through first; `calls` counts each one
 */
export function testBackend() {
  let ids = 0;
  const backend = new LocalBackend({
    store: createMemoryStore(),
    newId: () => `id${++ids}`,
  });
  const plan = new Map<string, { skip: number; times: number }>();
  const calls = new Map<string, number>();
  const proxy = new Proxy(backend, {
    get(target, prop, receiver) {
      const value: unknown = Reflect.get(target, prop, receiver);
      if (typeof value !== 'function') return value;
      const name = String(prop);
      return (...args: unknown[]) => {
        calls.set(name, (calls.get(name) ?? 0) + 1);
        const failure = plan.get(name);
        if (failure && failure.skip > 0) {
          failure.skip -= 1;
        } else if (failure && failure.times > 0) {
          failure.times -= 1;
          return Promise.reject(new Error(`${name} failed`));
        }
        return (value as (...a: unknown[]) => unknown).apply(target, args);
      };
    },
  });
  return {
    backend: proxy,
    calls,
    fail(method: keyof LocalBackend, { skip = 0, times = 1 } = {}) {
      plan.set(method, { skip, times });
    },
  };
}
