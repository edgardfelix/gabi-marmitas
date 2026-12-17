import { useCallback, useEffect, useState } from 'react';
import styled from 'styled-components';
import { GlobalStyle } from './styles/GlobalStyle.ts';
import { theme } from './styles/theme.ts';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { Catalog } from './components/Catalog.tsx';
import { Sections } from './components/Sections.tsx';
import { CartDrawer } from './components/CartDrawer.tsx';
import { Skeleton } from './components/Skeleton.tsx';
import { addToCart, cartCount, setQty, type CartState, type Size } from './cart.ts';
import type { MenuItem } from './data/menu.ts';
import { playAddSound, playRemoveSound } from './hooks/sound.ts';
import { IconCart } from './components/icons.tsx';

const FloatingCart = styled.button`
  position: fixed; right: 16px; bottom: 16px; z-index: 55;
  border: 0; background: ${theme.red}; color: #fff; font-weight: 800;
  padding: 14px 20px; border-radius: ${theme.radiusSm};
  display: inline-flex; align-items: center; gap: 9px;
  box-shadow: 0 14px 30px rgba(122, 31, 20, 0.4);
  transition: transform 0.2s ease;
  &:hover { transform: translateY(-2px); }
`;
const Toast = styled.div<{ $show: boolean }>`
  position: fixed; left: 50%; bottom: 22px; z-index: 70;
  transform: translate(-50%, ${({ $show }) => ($show ? '0' : '16px')});
  opacity: ${({ $show }) => ($show ? 1 : 0)};
  transition: opacity 0.3s ease, transform 0.3s ease;
  background: ${theme.brown}; color: ${theme.cream}; font-weight: 700; font-size: 0.92rem;
  padding: 11px 18px; border-radius: ${theme.radiusSm}; pointer-events: none;
  max-width: 92vw; text-align: center;
`;

export default function App() {
  const [loading, setLoading] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [cart, setCart] = useState<CartState>({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const t1 = setTimeout(() => setLeaving(true), 950);
    const t2 = setTimeout(() => setLoading(false), 1450);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const handleAdd = useCallback((item: MenuItem, size: Size) => {
    setCart((c) => addToCart(c, item, size));
    playAddSound();
    setToast(`${item.name} entrou no seu pedido`);
  }, []);

  const handleQty = useCallback((key: string, qty: number) => {
    setCart((c) => {
      const before = c[key]?.qty ?? 0;
      if (qty < before) playRemoveSound();
      else if (qty > before) playAddSound();
      return setQty(c, key, qty);
    });
  }, []);

  const count = cartCount(cart);

  return (
    <>
      <GlobalStyle />
      {loading && <Skeleton leaving={leaving} />}
      <Header count={count} onCart={() => setDrawerOpen(true)} />
      <main>
        <Hero />
        <Catalog onAdd={handleAdd} />
        <Sections />
      </main>
      {count > 0 && !drawerOpen && (
        <FloatingCart onClick={() => setDrawerOpen(true)} aria-label={`Ver pedido com ${count} itens`}>
          <IconCart size={19} /> Ver pedido ({count})
        </FloatingCart>
      )}
      <Toast $show={Boolean(toast)} role="status">{toast}</Toast>
      <CartDrawer
        open={drawerOpen}
        cart={cart}
        onClose={() => setDrawerOpen(false)}
        onQty={handleQty}
      />
    </>
  );
}
