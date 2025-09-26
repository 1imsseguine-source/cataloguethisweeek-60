
import { Article } from './types';
import AldiOffersThisWeek from './articles/AldiOffersThisWeek';
import AsdaOffersThisWeek from './articles/AsdaOffersThisWeek';
import CoOpOffersThisWeek from './articles/CoOpOffersThisWeek';
import CostcoUkOffers from './articles/CostcoUkOffers';
import FarmfoodsOffersThisWeek from './articles/FarmfoodsOffersThisWeek';
import LidlOffersThisWeek from './articles/LidlOffersThisWeek';
import MorrisonSupermarketOffers from './articles/MorrisonSupermarketOffers';
import IcelandOffersThisWeek from './articles/IcelandOffersThisWeek';
import SainsburysOffersThisWeek from './articles/SainsburysOffersThisWeek';
import WaitroseOffersThisWeek from './articles/WaitroseOffersThisWeek';
import MakroSpecialsThisWeek from './articles/MakroSpecialsThisWeek';
import BluffMeatSpecials from './articles/BluffMeatSpecials';
import CheckersCatalogueSpecials from './articles/CheckersCatalogueSpecials';
import FoodLoversMarketSpecial from './articles/FoodLoversMarketSpecial';
import BoxerSpecialForThisWeek from './articles/BoxerSpecialForThisWeek';
import ShopriteSpecialForThisWeek from './articles/ShopriteSpecialForThisWeek';
import PickNPayCatalogueSpecialsThisWeek from './articles/PickNPayCatalogueSpecialsThisWeek';

export const articles: Article[] = [
  {
    slug: 'uk-aldi-offers-this-week',
    title: 'Desvendando as Ofertas Semanais do Aldi no Reino Unido',
    category: 'Reino Unido',
    publishDate: '15 de Julho, 2024',
    intro: 'Mergulhe nas melhores ofertas que o Aldi UK tem para oferecer esta semana. Desde produtos frescos a itens essenciais para a despensa, descubra como poupar nas suas compras com o folheto semanal do Aldi.',
    component: AldiOffersThisWeek,
    metaDescription: 'Descubra as últimas Ofertas desta Semana do Aldi UK em cataloguethisweek.com. Poupe dinheiro com as promoções semanais de supermercado no Reino Unido.',
    keywords: 'Folheto semanal, Ofertas desta semana, Catálogo desta semana, Aldi UK ofertas'
  },
  {
    slug: 'uk-asda-offers-this-week',
    title: 'Navegue pelas Ofertas da Asda: O Seu Guia Semanal',
    category: 'Reino Unido',
    publishDate: '15 de Julho, 2024',
    intro: 'A Asda é conhecida pela sua vasta gama de produtos e preços competitivos. O nosso guia detalha as melhores promoções do folheto semanal da Asda, ajudando-o a planear as suas compras e a maximizar a poupança.',
    component: AsdaOffersThisWeek,
    metaDescription: 'Encontre as melhores ofertas semanais da Asda no Reino Unido. Consulte o folheto mais recente para promoções em mercearia, eletrónicos e muito mais.',
    keywords: 'Folheto semanal, ofertas Asda, promoções desta semana, catálogo Asda'
  },
  {
    slug: 'uk-co-op-offers-this-week',
    title: 'Poupanças na Vizinhança: Ofertas da Semana da Co-op',
    category: 'Reino Unido',
    publishDate: '14 de Julho, 2024',
    intro: 'A sua loja Co-op local está repleta de ofertas fantásticas. Descubra as promoções desta semana em produtos de conveniência, refeições prontas e vinhos, perfeitos para uma compra rápida e económica.',
    component: CoOpOffersThisWeek,
    metaDescription: 'Consulte as ofertas desta semana na sua loja Co-op local. Encontre promoções em produtos frescos, alimentos e bebidas no Reino Unido.',
    keywords: 'ofertas Co-op, promoções de supermercado, folheto semanal UK, catálogo Co-op'
  },
  {
    slug: 'uk-costco-uk-offers',
    title: 'Compras em Grande: As Melhores Ofertas da Costco UK',
    category: 'Reino Unido',
    publishDate: '14 de Julho, 2024',
    intro: 'Prepare-se para poupanças em grande escala com as ofertas exclusivas da Costco UK. Desde eletrónicos a produtos alimentares em embalagens familiares, veja o que está em destaque no catálogo desta semana.',
    component: CostcoUkOffers,
    metaDescription: 'Explore as ofertas exclusivas para membros da Costco UK. Poupe em eletrónicos, eletrodomésticos, mercearia e muito mais com o catálogo desta semana.',
    keywords: 'ofertas Costco UK, catálogo Costco, promoções semanais, compras em volume'
  },
  {
    slug: 'uk-farmfoods-offers-this-week',
    title: 'Congelados e Mais: Ofertas da Semana da Farmfoods',
    category: 'Reino Unido',
    publishDate: '13 de Julho, 2024',
    intro: 'Encha o seu congelador por menos com as promoções imbatíveis da Farmfoods. Este artigo destaca as melhores ofertas em alimentos congelados, produtos de marca e essenciais do dia a dia.',
    component: FarmfoodsOffersThisWeek,
    metaDescription: 'Grandes poupanças em alimentos congelados e produtos de marca com as ofertas semanais da Farmfoods no Reino Unido. Veja o folheto mais recente.',
    keywords: 'ofertas Farmfoods, alimentos congelados, folheto semanal, promoções desta semana'
  },
  {
    slug: 'uk-lidl-offers-this-week',
    title: 'Qualidade e Poupança: Destaques das Ofertas do Lidl',
    category: 'Reino Unido',
    publishDate: '13 de Julho, 2024',
    intro: 'O Lidl oferece uma mistura única de produtos de qualidade a preços baixos. Analisamos o folheto desta semana para lhe trazer as melhores pechinchas, desde a padaria aos famosos corredores do meio.',
    component: LidlOffersThisWeek,
    metaDescription: 'Não perca as "Ofertas da Semana" do Lidl. Encontre as melhores promoções em alimentos, ferramentas e artigos para casa no Reino Unido.',
    keywords: 'folheto semanal, ofertas Lidl, catálogo desta semana, supermercado de desconto'
  },
  {
    slug: 'uk-morrison-supermarket-offers',
    title: 'Frescura e Valor: Guia das Ofertas da Morrison',
    category: 'Reino Unido',
    publishDate: '12 de Julho, 2024',
    intro: 'Conhecida pelos seus balcões de produtos frescos, a Morrison oferece promoções fantásticas todas as semanas. O nosso guia irá orientá-lo pelas melhores ofertas em carne, peixe, produtos de padaria e muito mais.',
    component: MorrisonSupermarketOffers,
    metaDescription: 'Descubra as ofertas semanais do supermercado Morrison. Poupe em produtos frescos, carne, peixe e mercearia com o folheto mais recente.',
    keywords: 'ofertas Morrison, folheto semanal UK, promoções de supermercado, Market Street'
  },
  {
    slug: 'uk-iceland-offers-this-week',
    title: 'O Poder do Congelado: Ofertas Imperdíveis da Iceland',
    category: 'Reino Unido',
    publishDate: '12 de Julho, 2024',
    intro: 'A Iceland é o seu destino para refeições convenientes e económicas. Explore as ofertas desta semana em alimentos congelados, refeições prontas e produtos essenciais para a família.',
    component: IcelandOffersThisWeek,
    metaDescription: 'Poupe com as ofertas semanais da Iceland. Encontre promoções incríveis em alimentos congelados, refeições e essenciais no Reino Unido.',
    keywords: 'ofertas Iceland, promoções em congelados, folheto semanal, catálogo desta semana'
  },
  {
    slug: 'uk-sainsburys-offers-this-week',
    title: 'Viva Bem por Menos: Ofertas da Semana da Sainsbury\'s',
    category: 'Reino Unido',
    publishDate: '11 de Julho, 2024',
    intro: 'Qualidade e valor andam de mãos dadas na Sainsbury\'s. Descubra como pode poupar nas suas compras semanais, desde a gama "Taste the Difference" aos seus produtos essenciais do dia a dia.',
    component: SainsburysOffersThisWeek,
    metaDescription: 'Consulte as últimas ofertas da Sainsbury\'s. Poupe em mercearia, vinhos e produtos para a casa com o folheto semanal do Reino Unido.',
    keywords: 'ofertas Sainsbury\'s, Nectar card, folheto semanal, promoções desta semana'
  },
  {
    slug: 'uk-waitrose-offers-this-week',
    title: 'Qualidade Excecional, Valor Surpreendente: Ofertas da Waitrose',
    category: 'Reino Unido',
    publishDate: '11 de Julho, 2024',
    intro: 'Desfrute de produtos de alta qualidade sem estourar o orçamento com as ofertas semanais da Waitrose. Destacamos as melhores promoções em produtos gourmet, vinhos e essenciais de luxo.',
    component: WaitroseOffersThisWeek,
    metaDescription: 'Encontre ofertas e promoções de qualidade na Waitrose. Explore o folheto semanal para poupanças em comida e bebida premium no Reino Unido.',
    keywords: 'ofertas Waitrose, comida gourmet, promoções de vinho, catálogo Waitrose'
  },
  {
    slug: 'za-makro-specials-this-week',
    title: 'Promoções Makro na África do Sul: O Seu Guia Completo',
    category: 'África do Sul',
    publishDate: '10 de Julho, 2024',
    intro: 'A Makro é o destino único para tudo, desde eletrónicos a mercearia a granel. Este guia completo detalha as melhores promoções da Makro para esta semana na África do Sul, garantindo que não perde nenhuma pechincha.',
    component: MakroSpecialsThisWeek,
    metaDescription: 'Descubra as melhores promoções da Makro esta semana na África do Sul. Poupe em televisões, portáteis, eletrodomésticos e muito mais com o catálogo mais recente.',
    keywords: 'promoções Makro, catálogo Makro, folheto semanal ZA, ofertas desta semana'
  },
  {
    slug: 'za-bluff-meat-specials',
    title: 'Promoções de Carne de Qualidade: Bluff Meat Supply',
    category: 'África do Sul',
    publishDate: '10 de Julho, 2024',
    intro: 'Para os amantes de carne na África do Sul, a Bluff Meat Supply é um nome de confiança. Explore as promoções semanais em carne de vaca, borrego, frango e muito mais, e prepare o seu próximo braai por menos.',
    component: BluffMeatSpecials,
    metaDescription: 'Encontre as melhores promoções em carne na Bluff Meat Supply. Consulte o folheto semanal para ofertas em carne de vaca, frango e borrego na África do Sul.',
    keywords: 'promoções Bluff Meat, talho, ofertas de carne, braai'
  },
  {
    slug: 'za-checkers-catalogue-specials',
    title: 'Promoções Checkers: Melhor e Melhor',
    category: 'África do Sul',
    publishDate: '9 de Julho, 2024',
    intro: 'A Checkers oferece uma experiência de compra premium com ótimas promoções. Mergulhe no catálogo desta semana para encontrar ofertas em produtos gourmet, vinhos e produtos essenciais do dia a dia na África do Sul.',
    component: CheckersCatalogueSpecials,
    metaDescription: 'Navegue pelo catálogo de promoções da Checkers. Encontre as melhores ofertas e descontos em mercearia, vinhos e muito mais na África do Sul.',
    keywords: 'catálogo Checkers, promoções semanais, Xtra Savings, ofertas de supermercado ZA'
  },
  {
    slug: 'za-food-lovers-market-special',
    title: 'A Paixão pela Frescura: Promoções do Food Lover\'s Market',
    category: 'África do Sul',
    publishDate: '9 de Julho, 2024',
    intro: 'Experimente a frescura de um mercado com a conveniência de um supermercado. Descubra as promoções vibrantes do Food Lover\'s Market em frutas, vegetais, carnes e muito mais.',
    component: FoodLoversMarketSpecial,
    metaDescription: 'Obtenha os produtos mais frescos a ótimos preços com as promoções do Food Lover\'s Market na África do Sul. Consulte as ofertas semanais.',
    keywords: 'promoções Food Lover\'s Market, produtos frescos, folheto semanal, ofertas de mercearia'
  },
  {
    slug: 'za-boxer-special-for-this-week',
    title: 'Nunca Pague Mais que o Preço da Boxer: Promoções da Semana',
    category: 'África do Sul',
    publishDate: '8 de Julho, 2024',
    intro: 'A Boxer é campeã em preços baixos em toda a África do Sul. Este artigo detalha as promoções imperdíveis desta semana, ajudando as famílias a esticar o seu orçamento em produtos essenciais.',
    component: BoxerSpecialForThisWeek,
    metaDescription: 'Encontre preços imbatíveis com as promoções da Boxer para esta semana. Poupe em mercearia, carne e produtos essenciais para a casa na África do Sul.',
    keywords: 'promoções Boxer, supermercado de desconto, folheto semanal ZA, catálogo desta semana'
  },
  {
    slug: 'za-shoprite-special-for-this-week',
    title: 'Preços Mais Baixos Garantidos: Promoções da Shoprite',
    category: 'África do Sul',
    publishDate: '8 de Julho, 2024',
    intro: 'A Shoprite está empenhada em oferecer os preços mais baixos. Analisamos o folheto desta semana para o ajudar a encontrar as melhores pechinchas em tudo o que a sua família precisa.',
    component: ShopriteSpecialForThisWeek,
    metaDescription: 'Poupe muito com as promoções da Shoprite para esta semana. Descubra as melhores ofertas em mercearia e produtos para a casa na África do Sul.',
    keywords: 'promoções Shoprite, preços mais baixos, folheto semanal, catálogo Shoprite'
  },
  {
    slug: 'za-pick-n-pay-catalogue-specials-this-week',
    title: 'Inspirado por Si: Catálogo de Promoções da Pick n Pay',
    category: 'África do Sul',
    publishDate: '7 de Julho, 2024',
    intro: 'A Pick n Pay oferece uma vasta gama de produtos e ótimas promoções semanais. O nosso guia do catálogo desta semana irá ajudá-lo a navegar pelas ofertas e a poupar com os pontos Smart Shopper.',
    component: PickNPayCatalogueSpecialsThisWeek,
    metaDescription: 'Consulte as promoções do catálogo da Pick n Pay para esta semana. Encontre grandes poupanças e ofertas Smart Shopper na África do Sul.',
    keywords: 'catálogo Pick n Pay, promoções semanais, Smart Shopper, ofertas de supermercado'
  }
];
