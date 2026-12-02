import { Suspense } from 'react';

import { AnimatePresence, motion } from 'framer-motion';
import { Outlet, useLocation } from 'react-router';

import ScrollToTop from '../common/ScrollToTop';
import TopProgress from '../ui/TopProgress';

export default function RootLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <TopProgress />

      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="min-h-screen"
        >
          <ScrollToTop />
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
