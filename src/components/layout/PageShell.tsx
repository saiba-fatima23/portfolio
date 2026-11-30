
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';

interface PageShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
  fullBleed?: boolean;
}

export const PageShell: React.FC<PageShellProps> = ({
  title,
  description,
  children,
  fullBleed = false,
}) => {
  const { reducedMotion } = usePortfolio();

  useEffect(() => {
    document.title = `${title} | SAIBA Portfolio`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [title, description, reducedMotion]);

  return (
    <motion.main
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
      transition={{
        duration: reducedMotion ? 0.05 : 0.36,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={
        fullBleed
          ? 'relative z-10 min-h-[calc(100vh-5rem)] w-full'
          : 'relative z-10 mx-auto min-h-[calc(100vh-5rem)] max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8'
      }
    >
      {children}
    </motion.main>
  );
};
