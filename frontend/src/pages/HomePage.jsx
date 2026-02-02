import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ChevronRight, 
  Search, 
  Truck, 
  ShieldCheck, 
  Clock, 
  Users,
  Building,
  Zap,
  Droplet,
  Snowflake,
  Flame,
  Bath,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import ProductCard from '@/components/product/ProductCard';
import QuickViewModal from '@/components/product/QuickViewModal';
import { useLanguageStore } from '@/store';
import { useTranslation } from '@/data/translations';
import { categories, products, getBestSellers, getProductsOnSale, blogPosts, applications, promotions } from '@/data/mockData';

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
      {/* Hero Section */}
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1672541298906-4aeb3edd3520?w=1920&h=800&fit=crop"
            alt="Construction site"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
        </div>
        
        <div className="container-wide relative py-16 lg:py-24">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight mb-4">
                {t.hero.title}
              </h1>
              <p className="text-lg text-primary-foreground/80 mb-8">
                {t.hero.subtitle}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="hero" size="xl" asChild>
                  <Link to="/collecties/bouwmaterialen">
                    {t.hero.ctaPrimary}
                    <ChevronRight className="h-5 w-5 ml-1" />
                  </Link>
                </Button>
                <Button variant="hero-outline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                  <Link to="/zoeken">
                    <Search className="h-5 w-5 mr-2" />
                    {t.hero.ctaSecondary}
                  </Link>
                </Button>
              </div>
            </motion.div>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-6 mt-10 pt-10 border-t border-primary-foreground/20">
              <div className="text-primary-foreground">
                <p className="text-2xl font-bold">1000+</p>
                <p className="text-sm text-primary-foreground/70">{t.products}</p>
              </div>
              <div className="text-primary-foreground">
                <p className="text-2xl font-bold">24h</p>
                <p className="text-sm text-primary-foreground/70">{t.trustStrip.delivery}</p>
              </div>
              <div className="text-primary-foreground">
                <p className="text-2xl font-bold">B2B</p>
                <p className="text-sm text-primary-foreground/70">{t.whyUsPoints.b2b}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-wide">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-semibold">{t.shopCategories}</h2>
            <Link to="/collecties" className="text-accent font-medium flex items-center gap-1 hover:gap-2 transition-all">
              {t.viewAll}
              <ChevronRight className="h-4 w-4" />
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
                  className="group block relative aspect-square rounded-lg overflow-hidden bg-muted"
                >
                  <img
                    src={category.image}
                    alt={category.name[locale]}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <h3 className="font-semibold text-sm text-white">
                      {category.name[locale]}
                    </h3>
                    <p className="text-xs text-white/70 mt-0.5">
                      {category.subcategories?.length} {locale === 'nl' ? 'subcategorieën' : 'sous-catégories'}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-12 lg:py-16 bg-muted/50">
        <div className="container-wide">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-semibold">{t.bestSellers}</h2>
            <Link to="/collecties?sort=best-sellers" className="text-accent font-medium flex items-center gap-1 hover:gap-2 transition-all">
              {t.viewAll}
              <ChevronRight className="h-4 w-4" />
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
            <CarouselPrevious className="hidden sm:flex -left-4" />
            <CarouselNext className="hidden sm:flex -right-4" />
          </Carousel>
        </div>
      </section>

      {/* Promotions Banner */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {promotions.map((promo) => (
              <Link
                key={promo.id}
                to={promo.link}
                className="group relative rounded-lg overflow-hidden aspect-[2/1]"
              >
                <img
                  src={promo.image}
                  alt={promo.title[locale]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-center">
                  <Badge variant="accent" className="w-fit mb-2">{promo.badge}</Badge>
                  <h3 className="text-xl lg:text-2xl font-bold text-white mb-1">
                    {promo.title[locale]}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {promo.subtitle[locale]}
                  </p>
                  <span className="mt-4 text-white font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                    {t.viewAll}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Alpha&Co */}
      <section className="py-12 lg:py-16 bg-secondary">
        <div className="container-wide">
          <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-8">{t.whyUs}</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                  <Building className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold mb-1">{t.whyUsPoints.belgian}</h3>
                <p className="text-sm text-muted-foreground">
                  {locale === 'nl' ? 'Lokale service' : 'Service local'}
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold mb-1">{t.whyUsPoints.b2b}</h3>
                <p className="text-sm text-muted-foreground">
                  {locale === 'nl' ? 'Excl. btw prijzen' : 'Prix hors TVA'}
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                  <Truck className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold mb-1">{t.whyUsPoints.service}</h3>
                <p className="text-sm text-muted-foreground">
                  {locale === 'nl' ? '1-3 werkdagen' : '1-3 jours ouvrables'}
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                  <ShieldCheck className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold mb-1">{t.whyUsPoints.expertise}</h3>
                <p className="text-sm text-muted-foreground">
                  {locale === 'nl' ? 'Advies op maat' : 'Conseils personnalisés'}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* On Sale Products */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-wide">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl sm:text-3xl font-semibold">{t.promotions}</h2>
              <Badge variant="sale" className="text-sm">Sale</Badge>
            </div>
            <Link to="/collecties?filter=sale" className="text-accent font-medium flex items-center gap-1 hover:gap-2 transition-all">
              {t.viewAll}
              <ChevronRight className="h-4 w-4" />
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

      {/* Shop by Application */}
      <section className="py-12 lg:py-16 bg-muted/50">
        <div className="container-wide">
          <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-8">{t.shopByNeed}</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {applications.map((app) => {
              const IconComponent = iconMap[app.icon] || Building;
              return (
                <Link
                  key={app.id}
                  to={`/toepassingen/${app.slug}`}
                  className="group flex flex-col items-center p-4 rounded-lg bg-background border border-border hover:border-accent hover:shadow-md transition-all"
                >
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-3 group-hover:bg-accent/20 transition-colors">
                    <IconComponent className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-sm font-medium text-center">{app.name[locale]}</h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Blog/Advice Section */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-wide">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-semibold">{t.advice}</h2>
            <Link to="/blog" className="text-accent font-medium flex items-center gap-1 hover:gap-2 transition-all">
              {t.viewAll}
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group block rounded-lg overflow-hidden border border-border hover:border-accent transition-colors"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title[locale]}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <Badge variant="tag" className="mb-2">{post.category}</Badge>
                  <h3 className="font-semibold mb-2 group-hover:text-accent transition-colors">
                    {post.title[locale]}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {post.excerpt[locale]}
                  </p>
                  <span className="mt-3 text-sm font-medium text-accent flex items-center gap-1 group-hover:gap-2 transition-all">
                    {t.readMore}
                    <ArrowRight className="h-3 w-3" />
                  </span>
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
