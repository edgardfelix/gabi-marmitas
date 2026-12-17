import { media } from './media.ts';

export const WHATSAPP_NUMBER = '12032184551';
export const WHATSAPP_DISPLAY = '(203) 218-4551';
export const DELIVERY_FEE = 3;

export type Category =
  | 'Almoço'
  | 'Jantinha'
  | 'Domingo'
  | 'Caldos e Potes'
  | 'Açaí e Vitaminas'
  | 'Bebidas';

export interface MenuItem {
  id: string;
  name: string;
  desc: string;
  category: Category;
  /** Preço base (tamanho médio ou único), em dólares. */
  price: number;
  /** Preço do tamanho grande, quando existe. */
  priceLarge?: number;
  sizeLabel?: [string, string];
  img?: string;
  badge?: string;
  day?: string;
}

const M = 15;
const G = 18;

// Cardápio montado a partir dos flyers reais publicados pela Gabi nos grupos
// do Facebook (set a dez/2026). O cardápio muda todo dia: cada prato aqui já
// apareceu nos cardápios dela, com os acompanhamentos anunciados.
export const menu: MenuItem[] = [
  // Almoço, delivery a partir das 12h
  { id: 'lasanha', name: 'Lasanha de carne', desc: 'Arroz, salada e batata frita acompanhando a lasanha de carne bem recheada.', category: 'Almoço', price: M, priceLarge: G, img: media.lasanha, badge: 'Duelo de gigantes' },
  { id: 'estrogonofe', name: 'Estrogonofe de frango', desc: 'Arroz, salada e batata frita com estrogonofe de frango cremoso.', category: 'Almoço', price: M, priceLarge: G, img: media.lasanha, badge: 'Duelo de gigantes' },
  { id: 'bife-boi-almoco', name: 'Bife de boi', desc: 'Arroz soltinho, feijão carioca temperado, purê de batata cremoso e salada fresca.', category: 'Almoço', price: M, priceLarge: G, img: media.carne_panela },
  { id: 'file-frango-almoco', name: 'Filé de frango grelhado', desc: 'Arroz, feijão carioca, purê de batata e salada fresca.', category: 'Almoço', price: M, priceLarge: G, img: media.domingo_mesa },
  { id: 'rabada', name: 'Rabada com mandioca', desc: 'Arroz, feijão carioca, angu e salada de repolho. Clássico do almoço de sábado.', category: 'Almoço', price: M, priceLarge: G, img: media.sabado, day: 'Sábado' },
  { id: 'costela-assada-sab', name: 'Costela de porco assada com batatas', desc: 'Arroz, feijão carioca, angu e salada de repolho.', category: 'Almoço', price: M, priceLarge: G, img: media.sabado, day: 'Sábado' },
  { id: 'tilapia-sab', name: 'Filé de tilápia frito', desc: 'Arroz branco e temperado, feijão carioca, purê de batata e maionese.', category: 'Almoço', price: M, priceLarge: G, img: media.bife_cavalo, day: 'Sábado' },
  { id: 'bife-acebolado-sab', name: 'Bife acebolado', desc: 'Arroz branco e temperado, feijão carioca, purê de batata e maionese.', category: 'Almoço', price: M, priceLarge: G, img: media.carne_panela, day: 'Sábado' },

  // Jantinha, delivery a partir das 18h30
  { id: 'carne-panela', name: 'Carne de panela com batatas', desc: 'Arroz branco soltinho, feijão de caldo bem temperado, macarronada ao molho, vinagrete e banana frita opcional.', category: 'Jantinha', price: M, priceLarge: G, img: media.hero_prato, badge: 'Mais pedida' },
  { id: 'bife-porco', name: 'Bife de porco acebolado', desc: 'Arroz branco, feijão de caldo, macarronada ao molho, vinagrete e banana frita opcional.', category: 'Jantinha', price: M, priceLarge: G, img: media.hero_prato },
  { id: 'feijoada', name: 'Feijoada da casa', desc: 'Feijoada com calabresa e bacon, arroz, couve, banana da terra frita e farofa temperada.', category: 'Jantinha', price: M, priceLarge: G, img: media.feijoada, day: 'Sexta', badge: 'Sexta é dia' },
  { id: 'bolonhesa', name: 'Macarrão à bolonhesa', desc: 'Macarrão com molho bolonhesa, arroz, feijão e salada.', category: 'Jantinha', price: M, priceLarge: G, img: media.feijoada, day: 'Sexta' },
  { id: 'bife-cavalo', name: 'Bife a cavalo', desc: 'Arroz, feijão carioca, macarrão seco, batata frita e salada, com ovo por cima do bife.', category: 'Jantinha', price: M, priceLarge: G, img: media.bife_cavalo, day: 'Segunda' },
  { id: 'tilapia-empanada', name: 'Filé de tilápia empanado', desc: 'Arroz, feijão carioca, macarrão seco, batata frita e salada.', category: 'Jantinha', price: M, priceLarge: G, img: media.bife_cavalo, day: 'Segunda' },
  { id: 'costela-frita', name: 'Costela de porco frita', desc: 'Arroz, feijão em caldo, angu e couve refogada.', category: 'Jantinha', price: M, priceLarge: G, img: media.sabado, day: 'Terça' },
  { id: 'costela-quiabo', name: 'Costela de porco com quiabo', desc: 'Arroz, feijão em caldo, angu e couve refogada.', category: 'Jantinha', price: M, priceLarge: G, img: media.sabado, day: 'Terça' },
  { id: 'costela-mandioca', name: 'Costela de boi com mandioca', desc: 'Arroz, caldo de feijão, espaguete e farofa pronta.', category: 'Jantinha', price: M, priceLarge: G, img: media.carne_panela, day: 'Quarta' },
  { id: 'creme-milho', name: 'Bife com creme de milho', desc: 'Arroz, feijão de caldo, abobrinha refogada, farofa caseira e creme de milho. Bife de boi ou de porco acebolado.', category: 'Jantinha', price: M, priceLarge: G, img: media.carne_panela, day: 'Quinta', badge: 'Com creme de milho' },
  { id: 'macarrao-chapa', name: 'Macarrão na chapa', desc: 'Macarrão na chapa acompanhado de maionese verde.', category: 'Jantinha', price: M, priceLarge: G, img: media.feijoada },
  { id: 'asinha', name: 'Asinha e coxinha de frango frito', desc: 'Arroz, feijão carioca, mandioquinha frita, macarronada e salada de cenoura e beterraba.', category: 'Jantinha', price: M, priceLarge: G, img: media.domingo_mesa },
  { id: 'iscas-carne', name: 'Iscas de carne aceboladas', desc: 'Arroz, feijão carioca, mandioquinha frita, macarronada e salada de cenoura e beterraba.', category: 'Jantinha', price: M, priceLarge: G, img: media.domingo_mesa },
  { id: 'figado', name: 'Fígado de boi acebolado', desc: 'Arroz, feijão carioca, macarrão alho e óleo e farofa de cenoura com couve.', category: 'Jantinha', price: M, priceLarge: G, img: media.bife_cavalo, day: 'Segunda' },
  { id: 'file-frango-janta', name: 'Filé de peito de frango grelhado', desc: 'Arroz, feijão com calabresa, batata frita, farofa e salada.', category: 'Jantinha', price: M, priceLarge: G, img: media.hero_prato },

  // Domingo, delivery a partir das 12h, com mini bebida de presente
  { id: 'coxa-domingo', name: 'Coxa de frango assada com batatas', desc: 'Arroz branco, feijão tropeiro, salpicão de frango e batatas fritas. Mini bebida de presente na marmita.', category: 'Domingo', price: M, priceLarge: G, img: media.domingo_mesa, badge: 'Mini bebida grátis' },
  { id: 'medalhao-domingo', name: 'Medalhão de frango', desc: 'Arroz branco, feijão tropeiro, salpicão de frango e batatas fritas. Mini bebida de presente na marmita.', category: 'Domingo', price: M, priceLarge: G, img: media.domingo_mesa, badge: 'Mini bebida grátis' },
  { id: 'iscas-domingo', name: 'Iscas de carne acebolado', desc: 'Arroz branco, feijão tropeiro, salpicão de frango e batatas fritas. Mini bebida de presente na marmita.', category: 'Domingo', price: M, priceLarge: G, img: media.domingo_mesa, badge: 'Mini bebida grátis' },
  { id: 'costela-domingo', name: 'Costela de porco assada', desc: 'Arroz, macarronada opcional, feijão tropeiro e salpicão.', category: 'Domingo', price: M, priceLarge: G, img: media.sabado },

  // Caldos e potes
  { id: 'caldo-feijao', name: 'Caldo de feijão com torresmo', desc: 'Caldo de feijão bem temperado, acompanhado de torresmo e cebolinha.', category: 'Caldos e Potes', price: M, priceLarge: G, img: media.bife_cavalo },
  { id: 'canjiquinha', name: 'Canjiquinha com abóbora e carne de porco', desc: 'Acompanha torresmo, couve e cebolinha. Pote pequeno ou grande.', category: 'Caldos e Potes', price: 9, priceLarge: 15, sizeLabel: ['Pote pequeno', 'Pote grande'], img: media.feijoada },
  { id: 'angu-carne-moida', name: 'Angu com carne moída e quiabo', desc: 'Couve refogada, arroz e feijão de caldo acompanhando.', category: 'Caldos e Potes', price: M, priceLarge: G, img: media.sabado },

  // Açaí e vitaminas
  { id: 'acai-pequeno', name: 'Açaí da Gabi pequeno 9 oz', desc: 'Monte do seu jeito: frutas e complementos, com 5 complementos grátis. Adicional a partir do sexto: $1.50.', category: 'Açaí e Vitaminas', price: 9, img: media.acai_copo, badge: 'Monte do seu jeito' },
  { id: 'acai-grande', name: 'Açaí da Gabi grande 16 oz', desc: 'Banana, morango e uva, leite em pó, leite condensado, paçoca, granola e mais. 5 complementos grátis.', category: 'Açaí e Vitaminas', price: 15, img: media.acai_copo },
  { id: 'vitamina-acai', name: 'Vitamina de açaí 16 oz', desc: 'Sabor e energia em um só copo. Frutas e complementos do seu jeito, Nutella opcional por mais $1.50.', category: 'Açaí e Vitaminas', price: 8, img: media.vitamina },
  { id: 'combo-vitamina', name: 'Combo marmita média + vitamina de açaí', desc: 'A marmita do dia no tamanho médio com a vitamina de açaí geladinha para fechar a refeição.', category: 'Açaí e Vitaminas', price: 20, img: media.vitamina, badge: 'Combo da casa' },

  // Bebidas
  { id: 'coca', name: 'Coca-Cola lata', desc: 'Lata gelada para acompanhar sua marmita.', category: 'Bebidas', price: 2 },
  { id: 'coca-diet', name: 'Coca-Cola Diet lata', desc: 'Lata gelada, versão diet.', category: 'Bebidas', price: 2 },
  { id: 'fanta', name: 'Fanta lata', desc: 'Lata gelada de Fanta.', category: 'Bebidas', price: 2 },
];

export const categories: Array<'Tudo' | Category> = [
  'Tudo',
  'Almoço',
  'Jantinha',
  'Domingo',
  'Caldos e Potes',
  'Açaí e Vitaminas',
  'Bebidas',
];
