import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useReportStore } from '../stores/reportStore';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { threshold: 0.1 });
  const { setActiveSection } = useReportStore();

  useEffect(() => {
    if (isInView) {
      setActiveSection(id);
    }
  }, [isInView, id, setActiveSection]);

  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="scroll-mt-24"
    >
      <h2 className="text-2xl font-bold text-slate-900 mb-6">{title}</h2>
      {children}
    </motion.section>
  );
}
