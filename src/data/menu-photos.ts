import shawarmas from "@/assets/hero-shawarma.jpg";
import bowls from "@/assets/bowl-shawarma.jpg";
import bebidas from "@/assets/limonadas.jpg";
import doces from "@/assets/doces.jpg";
import type { MenuCategory } from "@/data/habibi";

interface MenuPhoto {
  src: string;
  alt: string;
  title: string;
  description: string;
}

export const MENU_PHOTOS: Record<MenuCategory, MenuPhoto> = {
  shawarmas: {
    src: shawarmas,
    alt: "Shawarma libanês recheado com carne, vegetais e molhos",
    title: "Shawarmas",
    description: "Pão levinho, recheios generosos e molhos da casa.",
  },
  bowls: {
    src: bowls,
    alt: "Bowl de shawarma com batatas, salada fresca e picles",
    title: "Bowls, Caixas e Saladas",
    description: "Carne à escolha, batatas coradas, salada fresca, picles e molhos.",
  },
  bebidas: {
    src: bebidas,
    alt: "Limonadas artesanais de rosas e za'atar servidas com gelo",
    title: "Limonadas & Drinks",
    description: "Rosas, za'atar e pistache, além da caipirinha de za'atar.",
  },
  doces: {
    src: doces,
    alt: "Wrap doce com chocolate e morangos, ao lado de morangos cobertos com chocolate",
    title: "Doces",
    description: "Shawarma doce e Morango Dubai para fechar a refeição.",
  },
};