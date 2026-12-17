import type { ReactNode } from 'react';
import styled from 'styled-components';
import { useReveal } from '../hooks/useReveal.ts';

const Wrap = styled.div<{ $visible: boolean; $delay: number }>`
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: translateY(${({ $visible }) => ($visible ? 0 : 26)}px);
  transition: opacity 0.7s ease ${({ $delay }) => $delay}ms,
    transform 0.7s ease ${({ $delay }) => $delay}ms;
  will-change: opacity, transform;
`;

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <Wrap ref={ref} $visible={visible} $delay={delay}>
      {children}
    </Wrap>
  );
}
