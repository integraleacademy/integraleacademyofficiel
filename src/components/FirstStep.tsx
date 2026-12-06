'use client';

import { useEffect, useRef } from 'react';
import styles from './FirstStep.module.css';

export function FirstStep() {
  const words = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = words.current;
    if (!node || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    node.dataset.ink = 'waiting';
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.dataset.ink = 'drawn';
      observer.disconnect();
    }, { threshold: .6 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <span ref={words} className={styles.words}>premier pas<svg viewBox="0 0 160 8" preserveAspectRatio="none" focusable="false" aria-hidden="true">
    <path d="M2 5 Q64 .5 111 2.7 T158 3.8" pathLength="1" />
  </svg></span>;
}

export function CourseMotto() {
  return <p className={styles.motto}>Faites le <FirstStep /> vers votre futur métier&nbsp;!</p>;
}
