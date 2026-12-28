import { useEffect, useRef } from 'react';

export function useRevelar({ margem = '0px 0px -10% 0px', limiar = 0.12 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const raiz = ref.current;
    if (!raiz) return;

    const alvos = [
      ...(raiz.classList.contains('revelar') ? [raiz] : []),
      ...raiz.querySelectorAll('.revelar'),
    ];

    if (alvos.length === 0) return;

    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (semMovimento || typeof IntersectionObserver === 'undefined') {
      alvos.forEach((alvo) => alvo.classList.add('revelado'));
      return;
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          entrada.target.classList.add('revelado');
          observador.unobserve(entrada.target);
        });
      },
      { rootMargin: margem, threshold: limiar },
    );

    alvos.forEach((alvo) => observador.observe(alvo));

    return () => observador.disconnect();
  }, [margem, limiar]);

  return ref;
}
