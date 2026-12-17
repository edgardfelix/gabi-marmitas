import styled, { keyframes } from 'styled-components';
import { theme } from '../styles/theme.ts';
import { IconPot } from './icons.tsx';

const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 0.85; }
  50% { transform: scale(1.08); opacity: 1; }
`;
const steam = keyframes`
  0% { transform: translateY(4px); opacity: 0; }
  40% { opacity: 0.9; }
  100% { transform: translateY(-8px); opacity: 0; }
`;
const Screen = styled.div<{ $leaving: boolean }>`
  position: fixed; inset: 0; z-index: 100;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px;
  background: ${theme.redDark};
  color: ${theme.cream};
  opacity: ${({ $leaving }) => ($leaving ? 0 : 1)};
  transition: opacity 0.45s ease;
  pointer-events: ${({ $leaving }) => ($leaving ? 'none' : 'auto')};
  .pot { animation: ${pulse} 1s ease-in-out infinite; color: ${theme.turmeric}; }
  .steam { display: flex; gap: 8px; }
  .steam span {
    width: 4px; height: 18px; border-radius: 4px; background: ${theme.cream};
    animation: ${steam} 1s ease-in-out infinite;
  }
  .steam span:nth-child(2) { animation-delay: 0.18s; }
  .steam span:nth-child(3) { animation-delay: 0.36s; }
  strong { font-family: Georgia, 'Times New Roman', serif; font-size: 1.5rem; letter-spacing: 0.01em; }
  small { opacity: 0.85; }
`;

export function Skeleton({ leaving }: { leaving: boolean }) {
  return (
    <Screen $leaving={leaving} aria-hidden={leaving}>
      <div className="steam"><span /><span /><span /></div>
      <div className="pot"><IconPot size={54} /></div>
      <strong>Gabi Marmitas &amp; Jantinhas</strong>
      <small>Comida caseira que abraça</small>
    </Screen>
  );
}
