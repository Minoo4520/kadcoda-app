import { lazy } from 'react';

import NProgress from 'nprogress';

export function lazyWithProgress(importFn) {
  return lazy(() => {
    NProgress.start();

    return importFn().finally(() => {
      NProgress.done();
    });
  });
}
