import { useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { theme } from '../styles/theme.ts';
import { media } from '../data/media.ts';
import { WHATSAPP_NUMBER } from '../data/menu.ts';
import { IconBike, IconClock, IconPin, IconWhats } from './icons.tsx';

const breathe = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.035); }
`;
const breatheMirror = keyframes`
  0%, 100% { transform: scale(1.035); }
  50% { transform: scale(1); }
`;
const glow = keyframes`
  0%, 100% { opacity: 0.55; }
  50% { opacity: 0.95; }
`;

const Section = styled.section`
  position: relative; overflow: hidden;
  background: ${theme.redDark}; color: ${theme.cream};
`;
const Bg = styled.div`
  position: absolute; inset: -12% 0; will-change: transform;
  img { width: 100%; height: 100%; object-fit: cover; opacity: 0.5; }
  &::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(180deg, rgba(43, 18, 10, 0.55), rgba(43, 18, 10, 0.88));
  }
`;
const Glow = styled.div`
  position: absolute; width: 460px; height: 460px; border-radius: 50%;
  right: -140px; top: -160px; pointer-events: none;
  background: radial-gradient(circle, rgba(242, 168, 29, 0.5), rgba(242, 168, 29, 0) 65%);
  animation: ${glow} 4.5s ease-in-out infinite;
`;
const Inner = styled.div`
  position: relative; max-width: 1120px; margin: 0 auto;
  padding: 56px 16px 64px; text-align: center;
  .kicker {
    display: inline-block; font-weight: 800; letter-spacing: 0.14em;
    text-transform: uppercase; font-size: 0.78rem; color: ${theme.turmeric};
    border: 1px solid rgba(242, 168, 29, 0.55); border-radius: ${theme.radiusSm};
    padding: 6px 12px; margin-bottom: 18px; background: rgba(43, 18, 10, 0.35);
  }
  h1 {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: clamp(2.1rem, 6.4vw, 3.9rem); line-height: 1.08;
    max-width: 820px; margin: 0 auto 16px; text-align: center;
  }
  h1 em { color: ${theme.turmeric}; font-style: italic; }
  p.lead { max-width: 640px; margin: 0 auto 28px; font-size: 1.08rem; color: #FBEED3; }
`;
const Ctas = styled.div`
  display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin-bottom: 36px;
  a {
    text-decoration: none; font-weight: 800; padding: 14px 22px;
    border-radius: ${theme.radiusSm}; display: inline-flex; align-items: center; gap: 9px;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  a:hover { transform: translateY(-2px); }
  .primary { background: ${theme.turmeric}; color: ${theme.brown}; box-shadow: 0 10px 26px rgba(242, 168, 29, 0.35); }
  .ghost { border: 1.5px solid rgba(255, 246, 233, 0.7); color: ${theme.cream}; }
`;
const Chips = styled.ul`
  list-style: none; display: flex; flex-wrap: wrap; gap: 10px; justify-content: center;
  li {
    display: inline-flex; align-items: center; gap: 8px; font-weight: 700; font-size: 0.92rem;
    background: rgba(255, 246, 233, 0.12); border: 1px solid rgba(255, 246, 233, 0.28);
    border-radius: ${theme.radiusSm}; padding: 9px 14px;
  }
  li:nth-child(odd) { animation: ${breathe} 3.6s ease-in-out infinite; }
  li:nth-child(even) { animation: ${breatheMirror} 3.6s ease-in-out infinite; }
  svg { color: ${theme.turmeric}; }
`;

export function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = bgRef.current;
        if (!el) return;
        const y = Math.min(window.scrollY, 700);
        el.style.transform = `translateY(${y * 0.22}px)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <Section id="inicio">
      <Bg ref={bgRef} aria-hidden="true">
        <img src={media.hero_prato} alt="" fetchPriority="high" />
      </Bg>
      <Glow aria-hidden="true" />
      <Inner>
        <span className="kicker">Bridgeport, CT · Delivery todos os dias</span>
        <h1>Comida caseira brasileira, <em>fresquinha</em> na sua porta</h1>
        <p className="lead">
          Almoço e jantinha feitos com carinho pela Gabi: arroz soltinho, feijão bem
          temperado e aquela carne caprichada. Monte seu pedido e finalize no WhatsApp.
        </p>
        <Ctas>
          <a className="primary" href="#cardapio">Ver o cardápio</a>
          <a className="ghost" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
            <IconWhats size={19} /> Pedir no WhatsApp
          </a>
        </Ctas>
        <Chips>
          <li><IconClock size={18} /> Almoço a partir das 12h</li>
          <li><IconClock size={18} /> Jantinha a partir das 18h30</li>
          <li><IconBike size={18} /> Taxa de delivery $3</li>
          <li><IconPin size={18} /> Bridgeport, CT</li>
        </Chips>
      </Inner>
    </Section>
  );
}
