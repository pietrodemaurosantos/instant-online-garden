export type MenuCategory = "shawarmas" | "bowls" | "bebidas" | "doces";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: MenuCategory;
  badge?: string;
  prices?: { label: string; amount: number }[];
  additions?: { name: string; description: string; amount?: number }[];
  options?: { label: string; choices: string[] }[];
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
  { id: "bowls", label: "Bowls, Caixas e Saladas" },
  { id: "bebidas", label: "Limonadas & Drinks" },
  { id: "doces", label: "Doces" },
];

const BOWL_ADDITIONS: NonNullable<MenuItem["additions"]> = [
  { name: "Adicione um Combo", description: "Salada de repolho + limonada artesanal", amount: 12 },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    "id": "tradicional-frango",
    "name": "Shawarma Tradicional de Frango",
    "description": "Pão recém-assado, alface, tomate, picles, calda de romã e molho de alho tradicional ou picante.",
    "category": "shawarmas",
    "prices": [
      {
        "label": "Regular",
        "amount": 28
      },
      {
        "label": "Lendário",
        "amount": 33
      }
    ]
  },
  {
    "id": "tradicional-falafel",
    "name": "Shawarma Tradicional de Falafel",
    "description": "Pão recém-assado, alface, tomate, picles, calda de romã e molho de alho tradicional ou picante. Falafel com tahine.",
    "category": "shawarmas",
    "prices": [
      {
        "label": "Regular",
        "amount": 28
      },
      {
        "label": "Lendário",
        "amount": 33
      }
    ]
  },
  {
    "id": "tradicional-carne",
    "name": "Shawarma Tradicional de Carne",
    "description": "Pão recém-assado, alface, tomate, picles, calda de romã e molho de alho tradicional ou picante. Carne com cebola ao sumac e tahine.",
    "category": "shawarmas",
    "prices": [
      {
        "label": "Regular",
        "amount": 33
      },
      {
        "label": "Lendário",
        "amount": 38
      }
    ]
  },
  {
    "id": "tradicional-misto",
    "name": "Shawarma Tradicional Misto",
    "description": "Pão recém-assado, alface, tomate, picles, calda de romã e molho de alho tradicional ou picante.",
    "category": "shawarmas",
    "prices": [
      {
        "label": "Regular",
        "amount": 30
      },
      {
        "label": "Lendário",
        "amount": 35
      }
    ]
  },
  {
    "id": "habibi-frango",
    "name": "Habibi Beirut Shawarma de Frango",
    "description": "Pão recém-assado, alface, tomate e picles, finalizado com molho branco e um toque de zaatar.",
    "category": "shawarmas",
    "prices": [
      {
        "label": "Regular",
        "amount": 28
      },
      {
        "label": "Lendário",
        "amount": 33
      }
    ]
  },
  {
    "id": "habibi-falafel",
    "name": "Habibi Beirut Shawarma de Falafel",
    "description": "Pão recém-assado, alface, tomate e picles, finalizado com molho branco e um toque de zaatar.",
    "category": "shawarmas",
    "prices": [
      {
        "label": "Regular",
        "amount": 28
      },
      {
        "label": "Lendário",
        "amount": 33
      }
    ]
  },
  {
    "id": "habibi-carne",
    "name": "Habibi Beirut Shawarma de Carne",
    "description": "Pão recém-assado, alface, tomate e picles, finalizado com molho branco e um toque de zaatar.",
    "category": "shawarmas",
    "prices": [
      {
        "label": "Regular",
        "amount": 33
      },
      {
        "label": "Lendário",
        "amount": 38
      }
    ]
  },
  {
    "id": "habibi-misto",
    "name": "Habibi Beirut Shawarma Misto",
    "description": "Pão recém-assado, alface, tomate e picles, finalizado com molho branco e um toque de zaatar.",
    "category": "shawarmas",
    "prices": [
      {
        "label": "Regular",
        "amount": 30
      },
      {
        "label": "Lendário",
        "amount": 35
      }
    ]
  },
  {
    "id": "trufada",
    "name": "Carne Trufada com Parmesão",
    "description": "Carne, alface, tomate, parmesão, calda de romã e molho trufado.",
    "category": "shawarmas",
    "prices": [
      {
        "label": "Regular",
        "amount": 35
      },
      {
        "label": "Lendário",
        "amount": 40
      }
    ]
  },
  {
    "id": "frango-tropical",
    "name": "Frango Tropical",
    "description": "Frango, alface, batata com coentro, picles, molho branco e molho de manga.",
    "category": "shawarmas",
    "prices": [
      {
        "label": "Regular",
        "amount": 35
      },
      {
        "label": "Lendário",
        "amount": 40
      }
    ]
  },
  {
    "id": "pistache",
    "name": "Shawarma de Pistache",
    "description": "Carne, picles, hortelã, calda de romã, molho de pistache e farofa de pistache.",
    "category": "shawarmas",
    "prices": [
      {
        "label": "Regular",
        "amount": 35
      },
      {
        "label": "Lendário",
        "amount": 40
      }
    ]
  },
  {
    "id": "bowl-frango",
    additions: BOWL_ADDITIONS,
    "name": "Bowl de Frango",
    "description": "Inclui alface, tomate, repolho em conserva, cebola ao sumac, picles, fatia de pão, grão-de-bico crocante e pepino.",
    "category": "bowls",
    "prices": [
      {
        "label": "Regular",
        "amount": 38
      },
      {
        "label": "Lendário (mais proteína)",
        "amount": 45
      }
    ],
    "options": [
      {
        "label": "Escolha a base",
        "choices": [
          "Salada Verde",
          "Arroz",
          "Batata com coentro"
        ]
      },
      {
        "label": "Escolha até 2 molhos",
        "choices": [
          "Tahini",
          "Molho Branco",
          "Calda de Romã",
          "Alho",
          "Alho Picante",
          "Manga",
          "Pistache",
          "Trufado"
        ]
      },
      {
        "label": "Extra",
        "choices": [
          "Picante da Casa (grátis)"
        ]
      }
    ]
  },
  {
    "id": "bowl-falafel",
    additions: BOWL_ADDITIONS,
    "name": "Bowl de Falafel",
    "description": "Inclui alface, tomate, repolho em conserva, cebola ao sumac, picles, fatia de pão, grão-de-bico crocante e pepino.",
    "category": "bowls",
    "prices": [
      {
        "label": "Regular",
        "amount": 38
      },
      {
        "label": "Lendário (mais proteína)",
        "amount": 45
      }
    ],
    "options": [
      {
        "label": "Escolha a base",
        "choices": [
          "Salada Verde",
          "Arroz",
          "Batata com coentro"
        ]
      },
      {
        "label": "Escolha até 2 molhos",
        "choices": [
          "Tahini",
          "Molho Branco",
          "Calda de Romã",
          "Alho",
          "Alho Picante",
          "Manga",
          "Pistache",
          "Trufado"
        ]
      },
      {
        "label": "Extra",
        "choices": [
          "Picante da Casa (grátis)"
        ]
      }
    ]
  },
  {
    "id": "bowl-carne",
    additions: BOWL_ADDITIONS,
    "name": "Bowl de Carne",
    "description": "Inclui alface, tomate, repolho em conserva, cebola ao sumac, picles, fatia de pão, grão-de-bico crocante e pepino.",
    "category": "bowls",
    "prices": [
      {
        "label": "Regular",
        "amount": 42
      },
      {
        "label": "Lendário (mais proteína)",
        "amount": 49
      }
    ],
    "options": [
      {
        "label": "Escolha a base",
        "choices": [
          "Salada Verde",
          "Arroz",
          "Batata com coentro"
        ]
      },
      {
        "label": "Escolha até 2 molhos",
        "choices": [
          "Tahini",
          "Molho Branco",
          "Calda de Romã",
          "Alho",
          "Alho Picante",
          "Manga",
          "Pistache",
          "Trufado"
        ]
      },
      {
        "label": "Extra",
        "choices": [
          "Picante da Casa (grátis)"
        ]
      }
    ]
  },
  {
    "id": "bowl-misto",
    additions: BOWL_ADDITIONS,
    "name": "Bowl Misto",
    "description": "Inclui alface, tomate, repolho em conserva, cebola ao sumac, picles, fatia de pão, grão-de-bico crocante e pepino.",
    "category": "bowls",
    "prices": [
      {
        "label": "Regular",
        "amount": 40
      },
      {
        "label": "Lendário (mais proteína)",
        "amount": 47
      }
    ],
    "options": [
      {
        "label": "Escolha a base",
        "choices": [
          "Salada Verde",
          "Arroz",
          "Batata com coentro"
        ]
      },
      {
        "label": "Escolha até 2 molhos",
        "choices": [
          "Tahini",
          "Molho Branco",
          "Calda de Romã",
          "Alho",
          "Alho Picante",
          "Manga",
          "Pistache",
          "Trufado"
        ]
      },
      {
        "label": "Extra",
        "choices": [
          "Picante da Casa (grátis)"
        ]
      }
    ]
  },
  {
    "id": "mini-sanduiches",
    "name": "Caixa de Mini Sanduíches",
    "description": "6 mini sanduíches, batata com coentro temperada e picles, 1 copo de salada de repolho e 4 molhos à sua escolha.",
    "category": "bowls",
    "prices": [
      {
        "label": "Caixa",
        "amount": 200
      }
    ]
  },
  {
    "id": "caixa-familiar",
    "name": "Caixa Familiar",
    "description": "5 porções de proteína com arroz, homus e ervas, batata com coentro, cebola ao sumac, tomate, calda de romã, alface, repolho em conserva, fatias de pão e 3 molhos à sua escolha.",
    "category": "bowls",
    "prices": [
      {
        "label": "Caixa",
        "amount": 225
      }
    ]
  },
  {
    "id": "melancia-queijo",
    "name": "Salada de Melancia e Queijo",
    "description": "Salada para acompanhar sua refeição.",
    "category": "bowls",
    "prices": [
      {
        "label": "Porção",
        "amount": 25
      }
    ]
  },
  {
    "id": "salada-verde",
    "name": "Salada Verde",
    "description": "Salada para acompanhar sua refeição.",
    "category": "bowls",
    "prices": [
      {
        "label": "Porção",
        "amount": 25
      }
    ]
  },
  {
    "id": "coleslaw",
    "name": "Copo de Coleslaw",
    "description": "Salada para acompanhar sua refeição.",
    "category": "bowls",
    "prices": [
      {
        "label": "Porção",
        "amount": 12
      }
    ]
  },
  {
    "id": "limonada-tradicional",
    "name": "Limonada Tradicional",
    "description": "Limonada artesanal da casa.",
    "category": "bebidas",
    "prices": [
      {
        "label": "Unidade",
        "amount": 12
      }
    ]
  },
  {
    "id": "limonada-rosas",
    "name": "Limonada de Rosas",
    "description": "Limonada artesanal da casa.",
    "category": "bebidas",
    "prices": [
      {
        "label": "Unidade",
        "amount": 12
      }
    ]
  },
  {
    "id": "limonada-pistache",
    "name": "Limonada de Pistache",
    "description": "Limonada artesanal da casa.",
    "category": "bebidas",
    "prices": [
      {
        "label": "Unidade",
        "amount": 12
      }
    ]
  },
  {
    "id": "limonada-zaatar",
    "name": "Limonada de Zaatar",
    "description": "Limonada artesanal da casa.",
    "category": "bebidas",
    "prices": [
      {
        "label": "Unidade",
        "amount": 12
      }
    ]
  },
  {
    "id": "caipirinha-zaatar",
    "name": "Caipirinha de Za'atar",
    "description": "Drink da casa, também em garrafa para levar.",
    "category": "bebidas"
  },
  {
    "id": "heineken",
    "name": "Heineken",
    "description": "Cerveja gelada.",
    "category": "bebidas"
  },
  {
    "id": "morangos-chocolate",
    "name": "Morangos Cobertos com Chocolate",
    "description": "Morangos com cobertura de chocolate.",
    "category": "doces",
    "prices": [
      {
        "label": "Unidade",
        "amount": 20
      }
    ]
  },
  {
    "id": "brownie",
    "name": "Monte seu Brownie",
    "description": "Monte com a fruta, o recheio e a cobertura de sua preferência.",
    "category": "doces",
    "prices": [
      {
        "label": "Unidade",
        "amount": 20
      }
    ],
    "options": [
      {
        "label": "Escolha sua fruta",
        "choices": [
          "Morango",
          "Manga"
        ]
      },
      {
        "label": "Escolha seu recheio",
        "choices": [
          "Caramelo",
          "Chocolate",
          "Chocolate Branco com Cookies",
          "Pistache com Kunafa"
        ]
      },
      {
        "label": "Escolha sua cobertura",
        "choices": [
          "Amêndoas",
          "Avelã",
          "Pistache",
          "Oreo"
        ]
      }
    ]
  },
  {
    "id": "panqueca",
    "name": "Monte sua Panqueca",
    "description": "Monte com a fruta, o recheio e a cobertura de sua preferência.",
    "category": "doces",
    "prices": [
      {
        "label": "Unidade",
        "amount": 20
      }
    ],
    "options": [
      {
        "label": "Escolha sua fruta",
        "choices": [
          "Morango",
          "Manga"
        ]
      },
      {
        "label": "Escolha seu recheio",
        "choices": [
          "Caramelo",
          "Chocolate",
          "Chocolate Branco com Cookies",
          "Pistache com Kunafa"
        ]
      },
      {
        "label": "Escolha sua cobertura",
        "choices": [
          "Amêndoas",
          "Avelã",
          "Pistache",
          "Oreo"
        ]
      }
    ]
  },
  {
    "id": "morango-dubai",
    "name": "Dubai Morango com Chocolate",
    "description": "Morango, pistache com kunafa e chocolate.",
    "category": "doces",
    "prices": [
      {
        "label": "Unidade",
        "amount": 25
      }
    ]
  },
  {
    "id": "shawarma-doce",
    "name": "Shawarma Doce",
    "description": "Versão doce do clássico da casa.",
    "category": "doces"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rafael",
    author: "Rafael Manzoli",
    meta: "13 avaliações · 2 meses atrás",
    text: "Cuidado. Quando você provar o Shawarma de carne trufada com calda de romã você VAI viciar. Eu comi uma vez e voltei 3 vezes na mesma semana. Não consigo passar 5 dias sem um.",
  },
  {
    id: "eloisa",
    author: "Eloísa Gerolin",
    meta: "Local Guide · 61 avaliações · 632 fotos · 2 meses atrás",
    text: "A melhor Shawarma da cidade, com toda certeza. Os funcionários são muito simpáticos e atenciosos. A caipirinha de Zaatar é um caso sério, deliciosa. Eles fazem e vendem em garrafas.",
  },
  {
    id: "fabio",
    author: "Fabio R. Dantas",
    meta: "Local Guide · 20 avaliações · 2 meses atrás",
    text: "Shawarma mais gostoso que eu já comi, fui lá duas vezes e a comida excelente. Todas as limonadas são incríveis também. O sabor das comidas e das bebidas surpreende. Super rápido o atendimento e super bem atendidos. Eu e minha mulher voltaremos novamente.",
  },
  {
    id: "mylena",
    author: "Mylena de Castro",
    meta: "Local Guide · 59 avaliações · 139 fotos · 7 meses atrás",
    text: "Sabor único! Pedi o shawarma tradicional de carne, que por sinal estava muito bem temperada! O pão é bem levinho, a combinação de tudo fica perfeito! Um dos melhores que já provei, vale a pena conhecer, com certeza retornarei!",
  },
  {
    id: "bianca",
    author: "Bianca Coscia",
    meta: "Local Guide · 77 avaliações · 135 fotos · 3 meses atrás",
    text: "Absurdo de tão bom! Pedi pelo delivery e fiquei surpresa com a qualidade dos ingredientes, com o tamanho da porção e com o sabor indescritível. Virou um dos meus lugares favoritos e já quero indicar pra todo mundo e ir umas 300 vezes.",
  },
  {
    id: "ricardo",
    author: "Ricardo C.",
    meta: "Local Guide · 104 avaliações · 442 fotos · 7 meses atrás",
    text: "Um dos melhores shawarmas que já comi!! Eles chamam de \"shawêrma\". O atendimento é super simpático e rápido. O lanche é muito saboroso e dá para sentir a qualidade da carne e dos ingredientes. Já entrou no meu roteiro gastronômico de São Paulo a partir de hoje!!",
  },
];