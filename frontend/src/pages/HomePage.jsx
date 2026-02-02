import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ChevronRight, 
  Search, 
  Truck, 
  ShieldCheck, 
  Users,
  Building,
  Zap,
  Droplet,
  Snowflake,
  Flame,
  Bath,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import ProductCard from '@/components/product/ProductCard';
import QuickViewModal from '@/components/product/QuickViewModal';
import { useLanguageStore } from '@/store';
import { useTranslation } from '@/data/translations';
import { categories, getBestSellers, getProductsOnSale, blogPosts, applications, promotions } from '@/data/mockData';

const iconMap = {
  Bath: Bath,
  Flame: Flame,
  Zap: Zap,
  Building: Building,
  Droplet: Droplet,
  Snowflake: Snowflake,
};

export const HomePage = () => {
  const { locale } = useLanguageStore();
  const t = useTranslation(locale);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const bestSellers = getBestSellers(8);
  const onSaleProducts = getProductsOnSale(8);

  return (
    <div className="min-h-screen">
      {/* ========================================
          HERO SECTION - Architectural Depth
          ======================================== */}
      <section className="hero-section">
        <div className="container-wide relative py-20 lg:py-28">
          <div className="hero-content max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Eyebrow */}
              <div className="flex items-center gap-3 mb-6">
                <span className="h-px w-8 bg-accent" />
                <span className="text-sm font-semibold text-white/70 uppercase tracking-wider">
                  {locale === 'nl' ? 'Belgische leverancier sinds 1985' : 'Fournisseur belge depuis 1985'}
                </span>
              </div>

              {/* Main Heading - Dominant */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-none tracking-tighter mb-6">
                {locale === 'nl' ? (
                  <>
                    Alles voor<br />
                    <span className="text-accent">bouw</span>, sanitair<br />
                    en elektriciteit
                  </>
                ) : (
                  <>
                    Tout pour la<br />
                    <span className="text-accent">construction</span>,<br />
                    sanitaire et électricité
                  </>
                )}
              </h1>

              {/* Subtext */}
              <p className="text-lg text-white/70 mb-10 max-w-xl">
                {t.hero.subtitle}
              </p>

              {/* CTAs - Clear hierarchy */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="hero-primary" size="xl" asChild>
                  <Link to="/collecties/bouwmaterialen">
                    {t.hero.ctaPrimary}
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Link>
                </Button>
                <Button variant="hero-secondary" size="xl" asChild>
                  <Link to="/zoeken">
                    <Search className="h-5 w-5 mr-2" />
                    {t.hero.ctaSecondary}
                  </Link>
                </Button>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-white/10">
                <div>
                  <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">1000+</p>
                  <p className="text-sm text-white/60 mt-1 font-medium">{t.products}</p>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">24u</p>
                  <p className="text-sm text-white/60 mt-1 font-medium">{locale === 'nl' ? 'Levering' : 'Livraison'}</p>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-extrabold text-accent tracking-tight">B2B</p>
                  <p className="text-sm text-white/60 mt-1 font-medium">{locale === 'nl' ? 'Prijzen' : 'Prix'}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================
          CATEGORIES - Clean Grid
          ======================================== */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="container-wide">
          <div className="flex items-end justify-between mb-10">
            <div className="accent-line-left">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t.shopCategories}</h2>
              <p className="text-muted-foreground mt-1">
                {locale === 'nl' ? 'Bekijk ons complete assortiment' : 'Découvrez notre gamme complète'}
              </p>
            </div>
            <Link 
              to="/collecties" 
              className="hidden sm:flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark transition-colors"
            >
              {t.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Link
                  to={`/collecties/${category.slug}`}
                  className="group block relative aspect-[4/5] overflow-hidden bg-muted"
                >
                  <img
                    src={category.image}
                    alt={category.name[locale]}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
                  
                  {/* Accent line on hover */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-bold text-sm text-white tracking-tight">
                      {category.name[locale]}
                    </h3>
                    <p className="text-xs text-white/60 mt-0.5 font-medium">
                      {category.subcategories?.length} {locale === 'nl' ? 'subcategorieën' : 'sous-catégories'}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          BEST SELLERS - Carousel
          ======================================== */}
      <section className="py-16 lg:py-20 bg-secondary/30">
        <div className="container-wide">
          <div className="flex items-end justify-between mb-10">
            <div className="accent-line-left">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t.bestSellers}</h2>
              <p className="text-muted-foreground mt-1">
                {locale === 'nl' ? 'Meest populaire producten' : 'Produits les plus populaires'}
              </p>
            </div>
            <Link 
              to="/collecties?sort=best-sellers" 
              className="hidden sm:flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark transition-colors"
            >
              {t.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent className="-ml-4">
              {bestSellers.map((product) => (
                <CarouselItem key={product.id} className="pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                  <ProductCard 
                    product={product} 
                    onQuickView={setQuickViewProduct}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex -left-4 bg-background border-border hover:border-accent hover:text-accent" />
            <CarouselNext className="hidden sm:flex -right-4 bg-background border-border hover:border-accent hover:text-accent" />
          </Carousel>
        </div>
      </section>

      {/* ========================================
          WHY ALPHA&CO - Trust Section
          ======================================== */}
      <section className="py-16 lg:py-20 bg-primary text-primary-foreground">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                {locale === 'nl' ? 'Waarom kiezen voor' : 'Pourquoi choisir'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 tracking-tight">
                Alpha&Co Bouwmaterialen
              </h2>
              <p className="text-white/70 mt-4 text-lg">
                {locale === 'nl'
                  ? 'Al meer dan 35 jaar uw betrouwbare partner voor bouwmaterialen, elektriciteit en sanitair in België.'
                  : 'Votre partenaire fiable depuis plus de 35 ans pour les matériaux de construction en Belgique.'
                }
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Building, label: t.whyUsPoints.belgian, desc: locale === 'nl' ? 'Lokale expertise' : 'Expertise locale' },
                { icon: Users, label: t.whyUsPoints.b2b, desc: locale === 'nl' ? 'Excl. btw prijzen' : 'Prix hors TVA' },
                { icon: Truck, label: t.whyUsPoints.service, desc: locale === 'nl' ? '1-3 werkdagen' : '1-3 jours' },
                { icon: ShieldCheck, label: t.whyUsPoints.expertise, desc: locale === 'nl' ? 'Technisch advies' : 'Conseils techniques' },
              ].map((item, i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-5">
                  <item.icon className="h-8 w-8 text-accent mb-3" />
                  <h3 className="font-bold text-white">{item.label}</h3>
                  <p className="text-sm text-white/60 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          PROMOTIONS
          ======================================== */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="container-wide">
          <div className="flex items-end justify-between mb-10">
            <div className="accent-line-left">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t.promotions}</h2>
                <span className="badge-sale">Sale</span>
              </div>
              <p className="text-muted-foreground mt-1">
                {locale === 'nl' ? 'Actuele aanbiedingen' : 'Offres actuelles'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {promotions.map((promo) => (
              <Link
                key={promo.id}
                to={promo.link}
                className="group relative aspect-[2.5/1] overflow-hidden bg-muted"
              >
                <img
                  src={promo.image}
                  alt={promo.title[locale]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-transparent" />
                
                {/* Accent line */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent" />
                
                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-center">
                  <span className="badge-sale w-fit mb-3">{promo.badge}</span>
                  <h3 className="text-xl lg:text-2xl font-bold text-white tracking-tight">
                    {promo.title[locale]}
                  </h3>
                  <p className="text-white/70 text-sm mt-1">
                    {promo.subtitle[locale]}
                  </p>
                  <span className="mt-4 text-accent font-semibold text-sm uppercase tracking-wider flex items-center gap-2 group-hover:gap-3 transition-all">
                    {t.viewAll}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          SALE PRODUCTS
          ======================================== */}
      <section className="py-16 lg:py-20 bg-secondary/30">
        <div className="container-wide">
          <div className="flex items-end justify-between mb-10">
            <div className="accent-line-left">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t.onSale}</h2>
              <p className="text-muted-foreground mt-1">
                {locale === 'nl' ? 'Scherpe prijzen' : 'Prix compétitifs'}
              </p>
            </div>
            <Link 
              to="/collecties?filter=sale" 
              className="hidden sm:flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark transition-colors"
            >
              {t.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {onSaleProducts.slice(0, 4).map((product) => (
              <ProductCard 
                key={product.id}
                product={product} 
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          SHOP BY APPLICATION
          ======================================== */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="container-wide">
          <div className="text-center mb-12">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              {locale === 'nl' ? 'Projecten' : 'Projets'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-2">{t.shopByNeed}</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {applications.map((app) => {
              const IconComponent = iconMap[app.icon] || Building;
              return (
                <Link
                  key={app.id}
                  to={`/toepassingen/${app.slug}`}
                  className="group flex flex-col items-center p-5 bg-card border border-border hover:border-accent transition-colors"
                >
                  <div className="w-12 h-12 flex items-center justify-center text-muted-foreground group-hover:text-accent transition-colors">
                    <IconComponent className="h-8 w-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-center mt-3 tracking-tight">{app.name[locale]}</h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================
          BLOG / ADVICE
          ======================================== */}
      <section className="py-16 lg:py-20 bg-secondary/30">
        <div className="container-wide">
          <div className="flex items-end justify-between mb-10">
            <div className="accent-line-left">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t.advice}</h2>
              <p className="text-muted-foreground mt-1">
                {locale === 'nl' ? 'Tips van onze experts' : 'Conseils de nos experts'}
              </p>
            </div>
            <Link 
              to="/blog" 
              className="hidden sm:flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark transition-colors"
            >
              {t.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group block bg-card border border-border overflow-hidden hover:border-accent transition-colors"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title[locale]}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                    {post.category}
                  </span>
                  <h3 className="font-bold mt-2 group-hover:text-accent transition-colors tracking-tight">
                    {post.title[locale]}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                    {post.excerpt[locale]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};

export default HomePage;
