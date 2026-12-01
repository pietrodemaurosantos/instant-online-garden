import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, ExternalLink, MapPin, Phone, Star } from "lucide-react";
import { RestaurantLink } from "@/components/restaurant-link";
import { Button } from "@/components/ui/button";
import fachada from "@/assets/habibi-fachada.jpg.asset.json";
import { MENU_PHOTOS } from "@/data/menu-photos";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  RESTAURANT,
  REVIEWS,
  type MenuCategory,
} from "@/data/habibi";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Habibi Beirut — Comida de Rua Libanesa na Vila Mariana" },
      {
        name: "description",
        content:
          "Shawarmas artesanais, bowls, falafel e limonadas caseiras de rosas e za'atar na R. Cubatão, 687 — Vila Mariana, São Paulo. Nota 4,7 no Google.",
      },
      { property: "og:title", content: "Habibi Beirut — Comida de Rua Libanesa na Vila Mariana" },
      {
        property: "og:description",
        content:
          "Shawarmas artesanais, bowls, falafel e limonadas caseiras na Vila Mariana, São Paulo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("shawarmas");
  const visibleItems = MENU_ITEMS.filter((item) => item.category === activeCategory);
  const activePhoto = MENU_PHOTOS[activeCategory];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero full-bleed */}
      <header className="relative min-h-[88vh] flex flex-col justify-between overflow-hidden bg-hero-overlay text-hero-foreground">
        <img
          src={fachada.url}
          alt="Fachada azul do Habibi Beirut, com mesas laranjas e cadeiras azuis na Rua Cubatão"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-hero-overlay via-hero-overlay/45 to-hero-overlay/60" />

        <nav className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
          <a href="#" className="font-display text-2xl font-semibold tracking-tight">
            {RESTAURANT.name}
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-hero-muted md:flex">
            <a href="#cardapio" className="transition-colors hover:text-hero-foreground">
              Cardápio
            </a>
            <a href="#sobre" className="transition-colors hover:text-hero-foreground">
              A Casa
            </a>
            <a href="#avaliacoes" className="transition-colors hover:text-hero-foreground">
              Avaliações
            </a>
            <a href="#localizacao" className="transition-colors hover:text-hero-foreground">
              Onde Estamos
            </a>
          </div>
          <RestaurantLink
            href={RESTAURANT.deliveryUrl}
            variant="default"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Pedir on-line
          </RestaurantLink>
        </nav>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-20 md:pb-24">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-hero-muted">
            Vila Mariana · São Paulo · {RESTAURANT.rating} ★ ({RESTAURANT.reviewCount} avaliações)
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Comida de rua de Beirute, feita na hora.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-hero-muted">
            Shawarmas suculentos, bowls completos e limonadas artesanais de rosas e za&apos;atar
            preparados ao vivo no balcão da Rua Cubatão.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#cardapio"
              className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Ver cardápio
            </a>
            <a
              href={RESTAURANT.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-hero-foreground/30 px-7 py-3.5 text-sm font-medium text-hero-foreground transition-colors hover:bg-hero-foreground/10"
            >
              <MapPin className="h-4 w-4" />
              Como chegar
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Cardápio */}
        <section id="cardapio" className="relative isolate overflow-hidden bg-background">
          <img
            src={activePhoto.src}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-15"
            loading="lazy"
          />
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                Cardápio &amp; Destaques
              </h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Shawarmas, bowls, caixas para compartilhar, saladas, limonadas e doces.
                Preços conforme o cardápio fotografado em novembro de 2025; confirme os valores atuais com a casa.
              </p>
            </div>
            <div
              role="tablist"
              aria-label="Categorias do cardápio"
              className="flex flex-wrap gap-2"
            >
              {MENU_CATEGORIES.map((category) => {
                const isActive = category.id === activeCategory;
                return (
                  <Button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="fotos-cardapio"
                    onClick={() => setActiveCategory(category.id)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-accent"
                    }`}
                  >
                    {category.label}
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-lg border border-border bg-card p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-semibold leading-snug text-card-foreground">
                      {item.name}
                    </h3>
                    {item.badge && (
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          item.badge === "Veggie"
                            ? "bg-olive text-olive-foreground"
                            : "bg-secondary text-secondary-foreground"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                  {item.options?.map((option) => (
                    <div key={option.label} className="mt-4 text-sm">
                      <p className="font-medium">{option.label}</p>
                      <p className="mt-1 text-muted-foreground">{option.choices.join(" · ")}</p>
                    </div>
                  ))}
                  {item.additions?.map((addition) => (
                    <div key={addition.name} className="mt-4 border-t border-border pt-4 text-sm">
                      <p className="font-medium">{addition.name}</p>
                      <p className="mt-1 text-muted-foreground">{addition.description}</p>
                      <p className="mt-2 font-semibold text-primary">
                        {addition.amount === undefined
                          ? "Preço a consultar"
                          : `+ ${addition.amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`}
                      </p>
                    </div>
                  ))}
                </div>
                {item.prices ? (
                  <dl className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
                    {item.prices.map((price) => (
                      <div key={price.label} className="flex justify-between gap-3">
                        <dt className="text-muted-foreground">{price.label}</dt>
                        <dd className="shrink-0 font-semibold tabular-nums text-primary">
                          {price.amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : <p className="mt-5 text-sm text-muted-foreground">Preço a consultar</p>}
              </article>
            ))}
          </div>

          <figure id="fotos-cardapio" className="mt-14 overflow-hidden rounded-lg bg-surface-warm">
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="aspect-[4/3] w-full object-cover md:aspect-[16/9]"
              loading="lazy"
            />
            <figcaption className="p-5 text-sm text-muted-foreground">
              <strong className="font-medium text-foreground">{activePhoto.title}</strong> — {activePhoto.description}
              <span className="mt-2 block text-xs">Imagem ilustrativa.</span>
            </figcaption>
          </figure>
          </div>
        </section>

        {/* Sobre a Casa */}
        <section id="sobre" className="relative isolate overflow-hidden bg-surface-warm py-20 md:py-28">
          <img
            src={fachada.url}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-20"
            loading="lazy"
          />
          <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                Sahtein, habibi. A casa é sua.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                No Habibi Beirut, a cozinha é 100% aberta e o Chef Ralph prepara cada shawarma ao
                vivo no balcão, com pão levinho, ingredientes frescos e molhos sem miséria. Do
                almoço rápido ao jantar descontraído com música boa e fitas cassete na decoração,
                trazemos o espírito autêntico da comida de rua libanesa para a Vila Mariana.
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-6 border-t border-border pt-6 md:col-span-5 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              <div>
                <dt className="text-sm text-muted-foreground">Avaliação Google</dt>
                <dd className="mt-1 font-display text-3xl font-semibold text-primary">
                  {RESTAURANT.rating} ★
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Avaliações</dt>
                <dd className="mt-1 font-display text-3xl font-semibold">
                  {RESTAURANT.reviewCount}+
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Faixa de preço</dt>
                <dd className="mt-1 font-display text-2xl font-semibold">R$ 20–40</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Atendimento</dt>
                <dd className="mt-1 font-display text-2xl font-semibold">Salão &amp; Delivery</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Avaliações */}
        <section id="avaliacoes" className="relative isolate overflow-hidden bg-accent/20">
          <img
            src={MENU_PHOTOS.bebidas.src}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-15"
            loading="lazy"
          />
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                O que dizem por aqui
              </h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Avaliações de quem já provou nossos shawarmas, bowls e limonadas.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
              <Star className="h-5 w-5 fill-gold text-gold" />
              <span>
                {RESTAURANT.rating} de 5 · {RESTAURANT.reviewCount} avaliações
              </span>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {REVIEWS.map((review) => (
              <blockquote
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6"
              >
                <p className="text-base leading-relaxed text-card-foreground">
                  &ldquo;{review.text}&rdquo;
                </p>
                <footer className="mt-5 flex items-center justify-between border-t border-border pt-4 text-sm">
                  <span className="font-medium text-foreground">{review.author}</span>
                  <span className="text-muted-foreground">{review.meta}</span>
                </footer>
              </blockquote>
            ))}
          </div>
          </div>
        </section>
      </main>

      {/* Onde Estamos & Rodapé */}
      <footer id="localizacao" className="border-t border-border bg-surface-warm">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-12 md:items-start">
          <div className="md:col-span-6">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Visite o {RESTAURANT.name}
            </h2>
            <ul className="mt-6 space-y-4 text-sm text-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>{RESTAURANT.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div className="w-full max-w-sm">
                  <p className="font-medium">Horários de funcionamento</p>
                  <dl className="mt-3 space-y-2 text-muted-foreground">
                    {RESTAURANT.weeklyHours.map(({ day, opens, closes }) => (
                      <div key={day} className="flex justify-between gap-4">
                        <dt>{day}</dt>
                        <dd className="shrink-0 tabular-nums">
                          <time dateTime={opens}>{opens}</time>–<time dateTime={closes}>{closes}</time>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-primary" />
                <a href={RESTAURANT.whatsappUrl} target="_blank" rel="noreferrer" className="hover:underline">
                  {RESTAURANT.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3 md:col-span-6 md:items-end">
            <p className="text-sm text-muted-foreground">
              Refeição no local ou peça pelo delivery na Keeta.
            </p>
            <div className="flex flex-wrap gap-3">
               <RestaurantLink
                href={RESTAURANT.deliveryUrl}
                 variant="default"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Pedir no Keeta
                <ExternalLink className="h-4 w-4" />
               </RestaurantLink>
               <RestaurantLink
                href={RESTAURANT.whatsappUrl}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                 Conversar no WhatsApp
               </RestaurantLink>
               <RestaurantLink
                href={RESTAURANT.instagramUrl}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                Instagram
               </RestaurantLink>
               <RestaurantLink
                href={RESTAURANT.mapsUrl}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                Abrir no Google Maps
               </RestaurantLink>
            </div>
          </div>
        </div>
        <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {RESTAURANT.name} · Vila Mariana, São Paulo
        </div>
      </footer>
    </div>
  );
}
