import { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { theme } from '../styles/theme.ts';
import { media } from '../data/media.ts';
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/menu.ts';
import { Reveal } from './Reveal.tsx';
import {
  IconBell, IconBike, IconChat, IconCheck, IconClock, IconHeart, IconPin, IconPot, IconWhats,
} from './icons.tsx';

const Wrap = styled.section`
  max-width: 1120px; margin: 0 auto; padding: 56px 16px;
  h2 {
    font-family: Georgia, 'Times New Roman', serif; text-align: center;
    font-size: clamp(1.7rem, 4.5vw, 2.4rem); margin-bottom: 10px;
  }
  .sub { text-align: center; color: ${theme.brownSoft}; max-width: 640px; margin: 0 auto 32px; }
`;
const Gallery = styled.div`
  display: grid; gap: 14px; grid-template-columns: repeat(2, 1fr);
  @media (min-width: 760px) { grid-template-columns: repeat(4, 1fr); }
  figure { border-radius: ${theme.radius}; overflow: hidden; position: relative; aspect-ratio: 4 / 3; }
  img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
  figure:hover img { transform: scale(1.06); }
  figcaption {
    position: absolute; left: 0; right: 0; bottom: 0; padding: 22px 12px 10px;
    color: #fff; font-weight: 700; font-size: 0.9rem;
    background: linear-gradient(180deg, transparent, rgba(43, 26, 18, 0.85));
  }
`;
const Steps = styled.div`
  display: grid; gap: 16px;
  @media (min-width: 760px) { grid-template-columns: repeat(3, 1fr); }
  article {
    background: ${theme.paper}; border: 1px solid ${theme.line};
    border-radius: ${theme.radius}; padding: 24px; height: 100%;
  }
  .num {
    width: 40px; height: 40px; border-radius: ${theme.radiusSm};
    background: ${theme.red}; color: #fff; font-weight: 800; font-size: 1.1rem;
    display: grid; place-items: center; margin-bottom: 14px;
  }
  h3 { margin-bottom: 8px; }
  p { color: ${theme.brownSoft}; font-size: 0.95rem; }
`;

const blink = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.25; }
`;
const slideIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;
const Automation = styled.div`
  background: ${theme.brown}; color: ${theme.cream};
  border-radius: 18px; padding: clamp(24px, 4vw, 44px);
  display: grid; gap: 28px;
  @media (min-width: 860px) { grid-template-columns: 1.05fr 1fr; align-items: center; }
  .tag {
    display: inline-block; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase;
    font-size: 0.74rem; color: ${theme.turmeric}; border: 1px solid rgba(242, 168, 29, 0.55);
    border-radius: ${theme.radiusSm}; padding: 5px 11px; margin-bottom: 14px;
  }
  h3 { font-family: Georgia, 'Times New Roman', serif; font-size: clamp(1.5rem, 3.6vw, 2.1rem); margin-bottom: 12px; }
  p { color: #F3E2C7; margin-bottom: 16px; }
  ul { list-style: none; display: flex; flex-direction: column; gap: 11px; }
  li { display: flex; gap: 10px; align-items: flex-start; }
  li svg { color: ${theme.turmeric}; flex: none; margin-top: 2px; }
`;
const Panel = styled.div`
  background: #1D110B; border: 1px solid rgba(255, 246, 233, 0.16);
  border-radius: ${theme.radius}; padding: 18px;
  .head {
    display: flex; align-items: center; gap: 9px; font-weight: 800; margin-bottom: 14px;
  }
  .dot { width: 10px; height: 10px; border-radius: 50%; background: #4CAF50; animation: ${blink} 1.6s ease-in-out infinite; }
  .order {
    background: rgba(255, 246, 233, 0.07); border: 1px solid rgba(255, 246, 233, 0.12);
    border-radius: ${theme.radiusSm}; padding: 12px 14px; margin-bottom: 10px;
    animation: ${slideIn} 0.45s ease both;
  }
  .order strong { display: flex; justify-content: space-between; gap: 10px; font-size: 0.95rem; }
  .order small { color: #D9C4A5; }
  .status { color: ${theme.turmeric}; font-weight: 700; font-size: 0.82rem; }
  .chat {
    margin-top: 14px; background: rgba(46, 125, 50, 0.22);
    border: 1px solid rgba(76, 175, 80, 0.45); border-radius: ${theme.radiusSm}; padding: 12px 14px;
    font-size: 0.92rem;
  }
`;

const demoOrders = [
  { id: '#1042', text: '1x Feijoada da casa (Grande) + 1x Coca-Cola lata', total: '$20.00', status: 'Novo pedido' },
  { id: '#1043', text: '2x Carne de panela com batatas (Média)', total: '$30.00', status: 'Na cozinha' },
  { id: '#1044', text: '1x Combo marmita + vitamina de açaí', total: '$20.00', status: 'Saiu para entrega' },
];

function LivePanel() {
  const [shown, setShown] = useState(1);
  useEffect(() => {
    const t = setInterval(() => setShown((s) => (s >= demoOrders.length ? 1 : s + 1)), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <Panel aria-label="Demonstração do painel de pedidos em tempo real">
      <div className="head"><span className="dot" /> Painel da cozinha · pedidos ao vivo</div>
      {demoOrders.slice(0, shown).map((o) => (
        <div className="order" key={o.id}>
          <strong><span>Pedido {o.id}</span><span>{o.total}</span></strong>
          <small>{o.text}</small>
          <div className="status">{o.status}</div>
        </div>
      ))}
      <div className="chat">
        Atendente no WhatsApp: “Olá! Hoje a jantinha é feijoada da casa ou macarrão à
        bolonhesa. Média $15, grande $18. Qual você prefere?”
      </div>
    </Panel>
  );
}

const Hours = styled.div`
  display: grid; gap: 16px;
  @media (min-width: 760px) { grid-template-columns: repeat(3, 1fr); }
  article {
    background: ${theme.paper}; border: 1px solid ${theme.line};
    border-radius: ${theme.radius}; padding: 24px; text-align: center; height: 100%;
  }
  .icon {
    width: 48px; height: 48px; margin: 0 auto 12px; border-radius: ${theme.radiusSm};
    background: ${theme.cream2}; color: ${theme.red}; display: grid; place-items: center;
  }
  h3 { margin-bottom: 6px; }
  p { color: ${theme.brownSoft}; font-size: 0.95rem; }
  a { color: ${theme.red}; font-weight: 800; text-decoration: none; }
`;
const Footer = styled.footer`
  background: ${theme.redDark}; color: ${theme.cream}; margin-top: 20px;
  .inner {
    max-width: 1120px; margin: 0 auto; padding: 44px 16px 30px;
    display: flex; flex-direction: column; gap: 18px; align-items: center; text-align: center;
  }
  .brand { font-family: Georgia, 'Times New Roman', serif; font-size: 1.5rem; }
  .whats {
    display: inline-flex; align-items: center; gap: 9px; text-decoration: none;
    background: ${theme.leaf}; color: #fff; font-weight: 800;
    padding: 13px 22px; border-radius: ${theme.radiusSm};
  }
  small { opacity: 0.8; }
  .credit { font-size: 0.8rem; opacity: 0.65; }
`;

export function Sections() {
  return (
    <>
      <Wrap aria-label="Pratos da Gabi">
        <Reveal>
          <h2>Direto da cozinha da Gabi</h2>
          <p className="sub">Sabor e qualidade em cada marmita, comida caseira feita com muito carinho.</p>
        </Reveal>
        <Gallery>
          {[
            [media.domingo_mesa, 'Almoço de domingo'],
            [media.feijoada, 'Feijoada de sexta'],
            [media.acai_copo, 'Açaí da Gabi'],
            [media.lasanha, 'Lasanha de carne'],
          ].map(([src, label], i) => (
            <Reveal key={label} delay={i * 80}>
              <figure>
                <img src={src} alt={label} loading="lazy" />
                <figcaption>{label}</figcaption>
              </figure>
            </Reveal>
          ))}
        </Gallery>
      </Wrap>

      <Wrap id="como-funciona">
        <Reveal>
          <h2>Como funciona</h2>
          <p className="sub">Sem complicação: você escolhe aqui, confirma no WhatsApp e a comida chega quentinha.</p>
        </Reveal>
        <Steps>
          {[
            ['1', 'Escolha no cardápio', 'Veja os pratos da semana, os tamanhos e os preços. Média $15, grande $18, açaí a partir de $9.'],
            ['2', 'Monte seu pedido', 'Adicione os itens, informe nome e endereço. O pedido vai prontinho para o WhatsApp da Gabi.'],
            ['3', 'Receba em casa', 'Delivery em Bridgeport com taxa de $3. Almoço a partir das 12h e jantinha a partir das 18h30.'],
          ].map(([n, title, text], i) => (
            <Reveal key={n} delay={i * 90}>
              <article>
                <div className="num">{n}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            </Reveal>
          ))}
        </Steps>

        <div style={{ height: 28 }} />
        <Reveal>
          <Automation>
            <div>
              <span className="tag">Próximo passo</span>
              <h3>Um atendente inteligente no WhatsApp, com painel na cozinha</h3>
              <p>
                Imagine a Gabi cozinhando sem parar para responder mensagem: o atendente
                inteligente acolhe o cliente no WhatsApp, mostra o cardápio do dia, fecha o
                pedido e manda o sinal para o painel, igual garçom chamando na cozinha.
              </p>
              <ul>
                <li><IconChat size={19} /> Atende na hora, mesmo no pico da janta, com o cardápio do dia atualizado.</li>
                <li><IconBell size={19} /> Cada pedido fechado apita no painel em tempo real, com itens, total e endereço.</li>
                <li><IconCheck size={19} /> A Gabi só confirma e cozinha. Quem quiser falar com ela, fala: o humano entra quando precisar.</li>
              </ul>
            </div>
            <LivePanel />
          </Automation>
        </Reveal>
      </Wrap>

      <Wrap id="horarios">
        <Reveal>
          <h2>Horários e delivery</h2>
          <p className="sub">Jantinhas fresquinhas todos os dias. Reserve a sua com antecedência para garantir.</p>
        </Reveal>
        <Hours>
          <Reveal>
            <article>
              <div className="icon"><IconClock size={24} /></div>
              <h3>Almoço e jantinha</h3>
              <p>Almoço com delivery a partir das 12h. Jantinha a partir das 18h30, todos os dias.</p>
            </article>
          </Reveal>
          <Reveal delay={90}>
            <article>
              <div className="icon"><IconBike size={24} /></div>
              <h3>Delivery em Bridgeport</h3>
              <p>Taxa de entrega de $3 em Bridgeport, CT. Domingo a marmita ainda ganha uma mini bebida.</p>
            </article>
          </Reveal>
          <Reveal delay={180}>
            <article>
              <div className="icon"><IconPin size={24} /></div>
              <h3>Peça pelo WhatsApp</h3>
              <p>
                Chame a Gabi no <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">{WHATSAPP_DISPLAY}</a> e
                confirme o cardápio do dia.
              </p>
            </article>
          </Reveal>
        </Hours>
      </Wrap>

      <Footer>
        <div className="inner">
          <span className="brand">Gabi Marmitas &amp; Jantinhas</span>
          <p>O verdadeiro sabor da comida caseira, em Bridgeport, CT.</p>
          <a className="whats" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
            <IconWhats size={19} /> Pedir agora: {WHATSAPP_DISPLAY}
          </a>
          <small>
            <IconHeart size={14} /> Comida caseira que abraça, feita com muito carinho.
          </small>
          <small className="credit">Prévia criada por E.F Solutions · efsolutions.com.br</small>
          <span hidden><IconPot size={1} /></span>
        </div>
      </Footer>
    </>
  );
}
