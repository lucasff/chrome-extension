import { useEffect } from 'react';
import type { eventNames, on } from '@wppconnect/wa-js';

export const useWppListener = <T extends ReturnType<typeof eventNames>[0]>(
  type: T,
  fn: Parameters<typeof on<T>>[1],
) => {
  useEffect(() => {
    const listener = ({ data: event }: MessageEvent) => {
      if (event.origin !== 'WPP') {
        return;
      }
      if (event.type === type) {
        fn(event);
      }
    };

    window.addEventListener('message', listener);

    return () => window.removeEventListener('message', listener);
  }, [fn, type]);
};
