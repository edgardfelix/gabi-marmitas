import { useState } from 'react';
import styled from 'styled-components';
import { theme } from '../styles/theme.ts';
import {
  cartLines, cartSubtotal, cartTotal, sizeLabel,
  buildWhatsAppUrl, type CartState,
} from '../cart.ts';
import { DELIVERY_FEE, WHATSAPP_NUMBER } from '../data/menu.ts';
import { IconMinus, IconPlus, IconWhats, IconX } from './icons.tsx';

const Overlay = styled.div<{ $open: boolean }>`
  position: fixed; inset: 0; z-index: 60; background: rgba(43, 26, 18, 0.55);
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  pointer-events: ${({ $open }) => ($open ? 'auto' : 'none')};
  transition: opacity 0.3s ease;
`;
const Drawer = styled.aside<{ $open: boolean }>`
  position: fixed; top: 0; right: 0; bottom: 0; z-index: 61;
  width: min(420px, 94vw); background: ${theme.paper};
  transform: translateX(${({ $open }) => ($open ? '0' : '105%')});
  transition: transform 0.35s ease;
  display: flex; flex-direction: column;
  box-shadow: -16px 0 40px rgba(43, 26, 18, 0.25);
  header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 18px; border-bottom: 1px solid ${theme.line};
  }
  header h2 { font-family: Georgia, 'Times New Roman', serif; font-size: 1.3rem; }
  .close {
    border: 1px solid ${theme.line}; background: transparent; border-radius: ${theme.radiusSm};
    width: 38px; height: 38px; display: grid; place-items: center; color: ${theme.brown};
  }
  .items { flex: 1; overflow-y: auto; padding: 14px 18px; display: flex; flex-direction: column; gap: 14px; }
  .empty { text-align: center; color: ${theme.brownSoft}; padding: 40px 10px; }
  footer { border-top: 1px solid ${theme.line}; padding: 16px 18px 20px; display: flex; flex-direction: column; gap: 10px; }
  .row { display: flex; justify-content: space-between; font-size: 0.95rem; color: ${theme.brownSoft}; }
  .row.total { font-size: 1.15rem; font-weight: 800; color: ${theme.brown}; }
  input, textarea {
    width: 100%; border: 1px solid ${theme.line}; border-radius: ${theme.radiusSm};
    padding: 10px 12px; font: inherit; background: #fff; color: ${theme.brown}; resize: none;
  }
  .checkout {
    border: 0; background: ${theme.leaf}; color: #fff; font-weight: 800; font-size: 1.02rem;
    padding: 15px; border-radius: ${theme.radiusSm};
    display: flex; align-items: center; justify-content: center; gap: 9px; text-decoration: none;
  }
  .checkout[aria-disabled='true'] { opacity: 0.45; pointer-events: none; }
`;
const Line = styled.div`
  display: flex; gap: 12px; align-items: flex-start;
  img { width: 58px; height: 58px; object-fit: cover; border-radius: ${theme.radiusSm}; flex: none; }
  .info { flex: 1; min-width: 0; }
  .info strong { display: block; font-size: 0.95rem; line-height: 1.3; }
  .info small { color: ${theme.brownSoft}; }
  .qty { display: inline-flex; align-items: center; gap: 10px; margin-top: 7px; }
  .qty button {
    width: 28px; height: 28px; border-radius: 7px; border: 1px solid ${theme.line};
    background: #fff; display: grid; place-items: center; color: ${theme.brown};
  }
  .qty span { font-weight: 800; min-width: 16px; text-align: center; }
  .price { font-weight: 800; color: ${theme.red}; white-space: nowrap; }
`;

interface Props {
  open: boolean;
  cart: CartState;
  onClose: () => void;
  onQty: (key: string, qty: number) => void;
}

export function CartDrawer({ open, cart, onClose, onQty }: Props) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const lines = cartLines(cart);
  const url = buildWhatsAppUrl(cart, WHATSAPP_NUMBER, { name, address, note });
  return (
    <>
      <Overlay $open={open} onClick={onClose} aria-hidden="true" />
      <Drawer $open={open} aria-hidden={!open} aria-label="Seu pedido">
        <header>
          <h2>Seu pedido</h2>
          <button className="close" onClick={onClose} aria-label="Fechar pedido"><IconX size={18} /></button>
        </header>
        <div className="items">
          {lines.length === 0 ? (
            <p className="empty">Seu pedido está vazio por enquanto. Que tal uma jantinha caprichada?</p>
          ) : (
            lines.map((line) => (
              <Line key={line.key}>
                {line.item.img && <img src={line.item.img} alt="" loading="lazy" />}
                <div className="info">
                  <strong>{line.item.name}</strong>
                  <small>
                    {sizeLabel(line.item, line.size) && `${sizeLabel(line.item, line.size)} · `}
                    ${line.unitPrice.toFixed(2)} cada
                  </small>
                  <div className="qty">
                    <button onClick={() => onQty(line.key, line.qty - 1)} aria-label={`Diminuir ${line.item.name}`}>
                      <IconMinus size={14} />
                    </button>
                    <span>{line.qty}</span>
                    <button onClick={() => onQty(line.key, line.qty + 1)} aria-label={`Aumentar ${line.item.name}`}>
                      <IconPlus size={14} />
                    </button>
                  </div>
                </div>
                <span className="price">${(line.unitPrice * line.qty).toFixed(2)}</span>
              </Line>
            ))
          )}
        </div>
        <footer>
          <input placeholder="Seu nome" value={name} onChange={(e) => setName(e.target.value)} aria-label="Seu nome" />
          <input placeholder="Endereço de entrega em Bridgeport" value={address} onChange={(e) => setAddress(e.target.value)} aria-label="Endereço de entrega" />
          <textarea placeholder="Observação: sem cebola, ponto da carne..." rows={2} value={note} onChange={(e) => setNote(e.target.value)} aria-label="Observação do pedido" />
          <div className="row"><span>Subtotal</span><span>${cartSubtotal(cart).toFixed(2)}</span></div>
          <div className="row"><span>Taxa de delivery</span><span>${lines.length ? DELIVERY_FEE.toFixed(2) : '0.00'}</span></div>
          <div className="row total"><span>Total</span><span>${cartTotal(cart).toFixed(2)}</span></div>
          <a
            className="checkout" href={url} target="_blank" rel="noreferrer"
            aria-disabled={lines.length === 0}
          >
            <IconWhats size={20} /> Finalizar no WhatsApp
          </a>
        </footer>
      </Drawer>
    </>
  );
}
