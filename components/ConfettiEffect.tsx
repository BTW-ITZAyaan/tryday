'use client';

import React, { useEffect } from 'react';

export default function ConfettiEffect({ trigger }: { trigger: boolean }): React.ReactElement | null {
  useEffect(() => {
    if (!trigger) return;

    // Create confetti particles
    const colors = ['#2dd4bf', '#d4a843', '#38bdf8', '#f43f5e', '#a855f7'];
    const container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.inset = '0';
    container.style.pointerEvents = 'none';
    container.style.zIndex = '9999';
    document.body.appendChild(container);

    for (let i = 0; i < 75; i++) {
      const p = document.createElement('div');
      const size = Math.random() * 8 + 6;
      p.style.position = 'absolute';
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      p.style.borderRadius = Math.random() > 0.5 ? '50% 50%' : '2px';
      p.style.left = '50%';
      p.style.top = '40%';

      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 400 + 200;
      const destX = Math.cos(angle) * speed;
      const destY = Math.sin(angle) * speed - 150;

      p.style.transition = 'all 1.2s cubic-bezier(0.1, 1, 0.1, 1)';
      container.appendChild(p);

      requestAnimationFrame(() => {
        p.style.transform = 'translate(' + destX + 'px, ' + destY + 'px) rotate(' + (Math.random() * 720) + 'deg)';
        p.style.opacity = '0';
      });
    }

    const timer = setTimeout(() => {
      container.remove();
    }, 1500);

    return () => clearTimeout(timer);
  }, [trigger]);

  return null;
}
