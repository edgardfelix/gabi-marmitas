import { useMemo, useState } from 'react';
import styled from 'styled-components';
import { theme } from '../styles/theme.ts';
import { categories, menu, type Category, type MenuItem } from '../data/menu.ts';
import type { Size } from '../cart.ts';
import { IconPlus, IconSearch } from './icons.tsx';
import { Reveal } from './Reveal.tsx';

const Section = styled.section`
  max-width: 1120px; margin: 0 auto; padding: 56px 16px 20px;
  h2 {
    font-family: Georgia, 'Times New Roman', serif; text-align: center;
    font-size: clamp(1.7rem, 4.5vw, 2.4rem); margin-bottom: 10px;
  }
  .sub { text-align: center; color: ${theme.brownSoft}; max-width: 620px; margin: 0 auto 28px; }
`;
const Tools = styled.div`
  display: flex; flex-direction: column; gap: 14px; margin-bottom: 26px;
  .search {
    display: flex; align-items: center; gap: 9px; background: ${theme.paper};
    border: 1px solid ${theme.line}; border-radius: ${theme.radiusSm}; padding: 11px 14px;
    max-width: 460px; width: 100%; margin: 0 auto; color: ${theme.brownSoft};
  }
  .search input {
    border: 0; outline: 0; background: transparent; font: inherit; width: 100%; color: ${theme.brown};
  }
  .filters { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
`;
const FilterBtn = styled.button<{ $active: boolean }>`
  border: 1px solid ${({ $active }) => ($active ? theme.red : theme.line)};
  background: ${({ $active }) => ($active ? theme.red : theme.paper)};
  color: ${({ $active }) => ($active ? '#fff' : theme.brown)};
  font-weight: 700; font-size: 0.9rem; padding: 8px 15px; border-radius: ${theme.radiusSm};
  transition: background 0.2s ease, color 0.2s ease;
`;
const Grid = styled.div`
  display: grid; gap: 18px;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
`;
const Card = styled.article`
  background: ${theme.paper}; border: 1px solid ${theme.line};
  border-radius: ${theme.radius}; overflow: hidden; height: 100%;
  display: flex; flex-direction: column;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  &:hover { transform: translateY(-4px); box-shadow: ${theme.shadow}; }
  .photo { position: relative; aspect-ratio: 16 / 8.5; overflow: hidden; background: ${theme.cream2}; }
  .photo img { width: 100%; height: 100%; object-fit: cover; }
  .badge {
    position: absolute; top: 10px; left: 10px; background: ${theme.turmeric}; color: ${theme.brown};
    font-size: 0.74rem; font-weight: 800; padding: 4px 9px; border-radius: 6px;
  }
  .day {
    position: absolute; top: 10px; right: 10px; background: rgba(43, 26, 18, 0.82); color: ${theme.cream};
    font-size: 0.74rem; font-weight: 700; padding: 4px 9px; border-radius: 6px;
  }
  .body { padding: 16px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
  h3 { font-size: 1.05rem; line-height: 1.25; }
  p { color: ${theme.brownSoft}; font-size: 0.92rem; flex: 1; }
  .sizes { display: flex; gap: 8px; }
`;
const SizeBtn = styled.button<{ $active: boolean }>`
  flex: 1; border: 1px solid ${({ $active }) => ($active ? theme.red : theme.line)};
  background: ${({ $active }) => ($active ? '#FBE9E2' : 'transparent')};
  color: ${theme.brown}; border-radius: ${theme.radiusSm}; padding: 7px 6px;
  font-size: 0.85rem; font-weight: 700;
  small { display: block; font-weight: 600; color: ${theme.brownSoft}; }
`;
const AddRow = styled.div`
  display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 4px;
  .price { font-size: 1.25rem; font-weight: 800; color: ${theme.red}; }
  button {
    border: 0; background: ${theme.red}; color: #fff; font-weight: 800;
    padding: 10px 16px; border-radius: ${theme.radiusSm};
    display: inline-flex; align-items: center; gap: 6px;
    transition: background 0.2s ease, transform 0.15s ease;
  }
  button:hover { background: ${theme.redDark}; }
  button:active { transform: scale(0.96); }
`;
const Empty = styled.p`
  text-align: center; color: ${theme.brownSoft}; padding: 36px 0 20px;
`;

function ItemCard({ item, onAdd }: { item: MenuItem; onAdd: (item: MenuItem, size: Size) => void }) {
  const [size, setSize] = useState<Size>('media');
  const price = size === 'grande' && item.priceLarge ? item.priceLarge : item.price;
  const labels = item.sizeLabel ?? ['Média', 'Grande'];
  return (
    <Card>
      {item.img && (
        <div className="photo">
          <img src={item.img} alt={item.name} loading="lazy" />
          {item.badge && <span className="badge">{item.badge}</span>}
          {item.day && <span className="day">{item.day}</span>}
        </div>
      )}
      <div className="body">
        <h3>{item.name}</h3>
        <p>{item.desc}</p>
        {item.priceLarge && (
          <div className="sizes" role="group" aria-label={`Tamanho de ${item.name}`}>
            <SizeBtn $active={size === 'media'} onClick={() => setSize('media')}>
              {labels[0]}<small>${item.price.toFixed(2)}</small>
            </SizeBtn>
            <SizeBtn $active={size === 'grande'} onClick={() => setSize('grande')}>
              {labels[1]}<small>${item.priceLarge.toFixed(2)}</small>
            </SizeBtn>
          </div>
        )}
        <AddRow>
          <span className="price">${price.toFixed(2)}</span>
          <button onClick={() => onAdd(item, size)} aria-label={`Adicionar ${item.name} ao pedido`}>
            <IconPlus size={16} /> Adicionar
          </button>
        </AddRow>
      </div>
    </Card>
  );
}

export function Catalog({ onAdd }: { onAdd: (item: MenuItem, size: Size) => void }) {
  const [cat, setCat] = useState<'Tudo' | Category>('Tudo');
  const [query, setQuery] = useState('');
  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menu.filter((item) => {
      if (cat !== 'Tudo' && item.category !== cat) return false;
      if (!q) return true;
      return `${item.name} ${item.desc} ${item.category}`.toLowerCase().includes(q);
    });
  }, [cat, query]);
  return (
    <Section id="cardapio">
      <Reveal>
        <h2>Cardápio da Gabi</h2>
        <p className="sub">
          O cardápio muda todo dia, do jeitinho caseiro. Estes são os pratos que a Gabi
          prepara na semana. Escolha, monte seu pedido e confirme a opção do dia no WhatsApp.
        </p>
      </Reveal>
      <Tools>
        <label className="search">
          <IconSearch size={18} />
          <input
            type="search" placeholder="Buscar feijoada, açaí, bife..."
            value={query} onChange={(e) => setQuery(e.target.value)}
            aria-label="Buscar no cardápio"
          />
        </label>
        <div className="filters" role="group" aria-label="Filtrar por categoria">
          {categories.map((c) => (
            <FilterBtn key={c} $active={cat === c} onClick={() => setCat(c)}>{c}</FilterBtn>
          ))}
        </div>
      </Tools>
      {items.length === 0 ? (
        <Empty>Nada por aqui com esse nome. Tente outra busca ou chame a Gabi no WhatsApp.</Empty>
      ) : (
        <Grid>
          {items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 4) * 70}>
              <ItemCard item={item} onAdd={onAdd} />
            </Reveal>
          ))}
        </Grid>
      )}
    </Section>
  );
}
