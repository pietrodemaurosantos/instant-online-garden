export type MenuCategory = "shawarmas" | "bowls" | "bebidas" | "doces";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: MenuCategory;
  badge?: string;
}

export interface Review {
  id: string;
  author: string;
  meta: string;
  text: string;
}

export const RESTAURANT = {
  name: "Habibi Beirut",
  subtitle: "Restaurante libanês · Vila Mariana",
  rating: "4,7",
  reviewCount: 141,
  priceRange: "R$ 20–40 por pessoa",
  weeklyHours: [
    { day: "Segunda-feira", opens: "11:30", closes: "22:00" },
    { day: "Terça-feira", opens: "11:30", closes: "22:00" },
    { day: "Quarta-feira", opens: "11:30", closes: "22:00" },
    { day: "Quinta-feira", opens: "11:30", closes: "22:00" },
    { day: "Sexta-feira", opens: "11:30", closes: "22:00" },
    { day: "Sábado", opens: "11:30", closes: "22:00" },
    { day: "Domingo", opens: "11:30", closes: "22:00" },
  ],
  address: "R. Cubatão, 687 - Vila Mariana, São Paulo - SP, 04013-002",
  phoneDisplay: "(11) 98497-7542",
  whatsappUrl: "https://wa.me/5511984977542?text=Ol%C3%A1%2C%20Habibi%20Beirut!%20Gostaria%20de%20falar%20com%20voc%C3%AAs.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Habibi+Beirut+R.+Cubat%C3%A3o+687+Vila+Mariana+S%C3%A3o+Paulo",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Habibi+Beirut+R.+Cubat%C3%A3o+687+Vila+Mariana+S%C3%A3o+Paulo",
  deliveryProvider: "Keeta",
  deliveryUrl:
    "https://fooddelivery-eu.mykeeta.com/mpweb/shop_golden?useShopPoi=1&channel=googlemap&shopId=159408481&cityId=102302389&lch=default%7E*googlemap%7E*BR%7E*159408481&locale=pt-BR&region=BR&utm_source=organic&utm_medium=others&utm_campaign=googlemap",
  instagramUrl: "https://www.instagram.com/habibibeirut.sp/reels/",
} as const;

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: "shawarmas", label: "Shawarmas" },
  { id: "bowls", label: "Bowls & Caixas" },
  { id: "bebidas", label: "Limonadas & Drinks" },
  { id: "doces", label: "Doces" },
];

export const MENU_ITEMS: MenuItem[] = [
  { id: "tradicional", name: "Shawarma Tradicional de Carne", description: "Pão levinho recheado com carne bem temperada, vegetais frescos e molhos da casa.", category: "shawarmas", badge: "Mais pedido" },
  { id: "pistache", name: "Shawarma de Pistache", description: "Combinação autoral com pistache crocante e calda de romã agridoce.", category: "shawarmas", badge: "Mais pedido" },
  { id: "trufada", name: "Carne Trufada com Parmesão", description: "Carne suculenta com toque trufado, parmesão e molhos artesanais.", category: "shawarmas", badge: "Mais pedido" },
  { id: "frango-tropical", name: "Frango Tropical", description: "Frango temperado no estilo libanês servido quentinho com molhos especiais.", category: "shawarmas", badge: "Mais pedido" },
  { id: "falafel", name: "Shawarma de Falafel", description: "Bolinhos crocantes de grão-de-bico temperados com ervas frescas e tahine.", category: "shawarmas", badge: "Veggie" },
  { id: "gyro", name: "Gyro", description: "Clássico mediterrâneo preparado na hora com molhos generosos.", category: "shawarmas" },
  { id: "bowls", name: "Bowls de Shawarma", description: "Refeição completa com carne à escolha, batatas coradas, salada fresca, picles e molhos.", category: "bowls", badge: "Mais pedido" },
  { id: "caixa-familiar", name: "Caixa Familiar", description: "Ideal para compartilhar a comida de rua libanesa em casa ou com amigos.", category: "bowls", badge: "Mais pedido" },
  { id: "limonada-rosas", name: "Limonada de Rosas", description: "Limonada caseira perfumada com água de rosas, leve e refrescante.", category: "bebidas", badge: "Mais pedido" },
  { id: "limonada-zaatar", name: "Limonada de Za'atar", description: "Receita exclusiva da casa com toque aromático de za'atar libanês.", category: "bebidas" },
  { id: "limonada-pistache", name: "Limonada de Pistache", description: "Refrescante e cremosa, preparada artesanalmente no balcão.", category: "bebidas" },
  { id: "caipirinha-zaatar", name: "Caipirinha de Za'atar", description: "O drink assinatura da casa, disponível também em garrafa para levar.", category: "bebidas" },
  { id: "heineken", name: "Heineken", description: "Cerveja gelada para acompanhar seu shawarma ou bowl.", category: "bebidas" },
  { id: "shawarma-doce", name: "Shawarma Doce", description: "Versão doce do nosso clássico para fechar a refeição com chave de ouro.", category: "doces", badge: "Mais pedido" },
  { id: "morango-dubai", name: "Morango Dubai", description: "Morangos frescos cobertos com chocolate da torneira.", category: "doces" },
];

export const REVIEWS: Review[] = [
  {
    id: "babi",
    author: "Babi Salles",
    meta: "Local Guide · 5 estrelas",
    text: "Meu avô era libanês, então cresci com a influência da comida árabe dentro de casa, e ouso dizer que ele mandava muito bem. Assim como o pessoal do Habibi Beirut.",
  },
  {
    id: "rafael",
    author: "Rafael Manzoli",
    meta: "Cliente verificado · 5 estrelas",
    text: "Quando você provar o Shawarma de carne trufada com calda de romã você vai viciar. Eu comi uma vez e voltei 3 vezes na mesma semana.",
  },
  {
    id: "eloisa",
    author: "Eloísa Gerolin",
    meta: "Local Guide · 5 estrelas",
    text: "A melhor shawarma da cidade, com toda certeza. Os funcionários são muito simpáticos e atenciosos. A caipirinha de za'atar é um caso sério, deliciosa.",
  },
  {
    id: "fabio",
    author: "Fabio R. Dantas",
    meta: "Local Guide · 5 estrelas",
    text: "Shawarma mais gostoso que eu já comi. Todas as limonadas são incríveis também. Atendimento super rápido e acolhedor.",
  },
];