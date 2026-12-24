import React, { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export const TopProgressBar = () => {
  const location = useLocation();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const prevPathRef = useRef(location.pathname);
  const timersRef = useRef([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    if (prevPathRef.current === location.pathname) {
      return;
    }
    prevPathRef.current = location.pathname;
    clearAllTimers();

    setVisible(true);
    setProgress(15);

    const t1 = setTimeout(() => setProgress(65), 80);
    const t2 = setTimeout(() => setProgress(90), 200);
    const t3 = setTimeout(() => setProgress(100), 320);
    const t4 = setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, 550);

    timersRef.current = [t1, t2, t3, t4];
    return () => clearAllTimers();
  }, [location.pathname]);

  if (!visible && progress === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[99999] pointer-events-none overflow-hidden"
    >
      <div
        className="h-full bg-accent-lime transition-all duration-200 ease-out"
        style={{
          width: `${progress}%`,
          opacity: visible ? 1 : 0,
        }}
      />
    </div>
  );
};
