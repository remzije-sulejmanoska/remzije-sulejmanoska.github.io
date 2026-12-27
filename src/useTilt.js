import { useEffect } from 'react';

export default function useTilt(selector) {
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    const off = [...document.querySelectorAll(selector)].map((el) => {
      const move = (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `perspective(1100px) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 7}deg) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 7}deg)`;
      };
      const leave = () => { el.style.transform = ''; };
      el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
      return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
    });
    return () => off.forEach((f) => f());
  }, [selector]);
}
