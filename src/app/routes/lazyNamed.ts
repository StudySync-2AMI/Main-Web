import { lazy, ComponentType } from 'react';

export function lazyNamed<T extends Record<string, ComponentType<any>>>(
  factory: () => Promise<T>,
  name: keyof T
) {
  return lazy(() => factory().then((mod) => ({ default: mod[name] })));
}

