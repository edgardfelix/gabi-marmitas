import styled from 'styled-components';
import { theme } from '../styles/theme.ts';
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/menu.ts';
import { IconCart, IconPot, IconWhats } from './icons.tsx';

const Bar = styled.header`
  position: sticky; top: 0; z-index: 50;
  background: rgba(255, 246, 233, 0.92);
  backdrop-filter: blur(6px);
  border-bottom: 1px solid ${theme.line};
`;
const Inner = styled.div`
  max-width: 1120px; margin: 0 auto; padding: 10px 16px;
  display: flex; align-items: center; gap: 14px;
  nav { display: none; gap: 20px; margin-left: auto; font-weight: 600; font-size: 0.95rem; }
  nav a { text-decoration: none; }
  nav a:hover { color: ${theme.red}; }
  @media (min-width: 760px) { nav { display: flex; } }
`;
const Brand = styled.a`
  display: flex; align-items: center; gap: 10px; text-decoration: none; color: ${theme.brown};
  .mark {
    width: 42px; height: 42px; border-radius: ${theme.radiusSm};
    background: ${theme.redDark}; color: ${theme.turmeric};
    display: grid; place-items: center; flex: none;
  }
  strong { font-family: Georgia, 'Times New Roman', serif; font-size: 1.12rem; line-height: 1.1; display: block; }
  small { color: ${theme.brownSoft}; font-size: 0.78rem; }
`;
const Actions = styled.div`
  margin-left: auto; display: flex; gap: 8px; align-items: center;
  @media (min-width: 760px) { margin-left: 0; }
`;
const WhatsBtn = styled.a`
  display: none; align-items: center; gap: 7px; text-decoration: none;
  background: ${theme.leaf}; color: #fff; font-weight: 700; font-size: 0.9rem;
  padding: 9px 14px; border-radius: ${theme.radiusSm};
  @media (min-width: 560px) { display: inline-flex; }
`;
const CartBtn = styled.button`
  position: relative; border: 1px solid ${theme.line}; background: ${theme.paper};
  color: ${theme.brown}; border-radius: ${theme.radiusSm};
  padding: 9px 12px; display: inline-flex; align-items: center; gap: 7px; font-weight: 700;
  .count {
    position: absolute; top: -7px; right: -7px; min-width: 20px; height: 20px;
    border-radius: 6px; background: ${theme.red}; color: #fff;
    font-size: 0.75rem; display: grid; place-items: center; padding: 0 5px;
  }
`;

export function Header({ count, onCart }: { count: number; onCart: () => void }) {
  return (
    <Bar>
      <Inner>
        <Brand href="#inicio" aria-label="Gabi Marmitas e Jantinhas, início">
          <span className="mark"><IconPot size={26} /></span>
          <span>
            <strong>Gabi Marmitas &amp; Jantinhas</strong>
            <small>Comida caseira que abraça</small>
          </span>
        </Brand>
        <nav aria-label="Navegação principal">
          <a href="#cardapio">Cardápio</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#horarios">Horários</a>
        </nav>
        <Actions>
          <WhatsBtn href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
            <IconWhats size={18} /> {WHATSAPP_DISPLAY}
          </WhatsBtn>
          <CartBtn onClick={onCart} aria-label={`Abrir pedido, ${count} itens`}>
            <IconCart size={19} /> Pedido
            {count > 0 && <span className="count">{count}</span>}
          </CartBtn>
        </Actions>
      </Inner>
    </Bar>
  );
}
