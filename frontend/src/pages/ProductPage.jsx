import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ChevronRight, 
  Minus, 
  Plus, 
  Heart, 
  Scale, 
  Truck, 
  RotateCcw, 
  ShieldCheck,
  Package,
  Check,
  ZoomIn
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Separator } from '@/components/ui/separator';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import ProductCard from '@/components/product/ProductCard';
import QuickViewModal from '@/components/product/QuickViewModal';
import { 
  useCartStore, 
  useWishlistStore, 
  useCompareStore, 
  usePricingModeStore,
  useLanguageStore 
} from '@/store';
import { useTranslation } from '@/data/translations';
import { products, getProductBySlug, categories } from '@/data/mockData';
import { formatPrice, calculateExVat, calculateDiscountPercent, cn } from '@/lib/utils';

export const ProductPage = () => {
  const { handle } = useParams();
  const { locale } = useLanguageStore();
  const { mode, vatRate } = usePricingModeStore();
  const { addItem: addToCart, setIsOpen: setCartOpen } = useCartStore();
  const { toggleItem: toggleWishlist, isInWishlist } = useWishlistStore();
  const { toggleItem: toggleCompare, isInCompare, canAddMore } = useCompareStore();
  const t = useTranslation(locale);

  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Get product
  const product = getProductBySlug(handle);

  if (!product) {
    return (
      <div className="container-wide py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Product niet gevonden</h1>
        <Button asChild>
          <Link to="/collecties/bouwmaterialen">{t.continueShopping}</Link>
        </Button>
      </div>
    );
  }

  // Initialize variant
  if (product.variants && !selectedVariant) {
    setSelectedVariant(product.variants[0]);
  }

  const isWishlisted = isInWishlist(product.id);
  const isComparing = isInCompare(product.id);

  const currentPrice = selectedVariant?.price || product.salePrice || product.price;
  const originalPrice = product.salePrice ? product.price : null;
  const displayPrice = mode === 'b2b' ? calculateExVat(currentPrice, vatRate) : currentPrice;
  const displayOriginalPrice = originalPrice && mode === 'b2b' 
    ? calculateExVat(originalPrice, vatRate) 
    : originalPrice;
  const discountPercent = calculateDiscountPercent(originalPrice, product.salePrice);

  // Get category
  const category = categories.find(c => c.id === product.category);
  const subcategory = category?.subcategories?.find(s => s.id === product.subcategory);

  // Related products
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant);
    setCartOpen(true);
  };

  const stockLabel = {
    'in-stock': { text: t.inStock, color: 'text-success', bg: 'bg-success' },
    'low-stock': { text: t.lowStock, color: 'text-warning', bg: 'bg-warning' },
    'out-of-stock': { text: t.outOfStock, color: 'text-destructive', bg: 'bg-destructive' },
  }[product.stock];

  // JSON-LD for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name[locale],
    "description": product.description[locale],
    "sku": product.sku,
    "brand": {
      "@type": "Brand",
      "name": product.brand
    },
    "image": product.images,
    "offers": {
      "@type": "Offer",
      "priceCurrency": "EUR",
      "price": currentPrice,
      "availability": product.stock === 'in-stock' 
        ? "https://schema.org/InStock" 
        : product.stock === 'low-stock'
          ? "https://schema.org/LimitedAvailability"
          : "https://schema.org/OutOfStock"
    }
  };

  return (
    <>
      {/* JSON-LD Script */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="min-h-screen bg-background">
        {/* Breadcrumb */}
        <div className="bg-muted/50 border-b border-border">
          <div className="container-wide py-3">
            <nav className="flex items-center gap-2 text-sm flex-wrap">
              <Link to="/" className="breadcrumb-item">Home</Link>
              <ChevronRight className="h-3 w-3 text-muted-foreground" />
              {category && (
                <>
                  <Link to={`/collecties/${category.slug}`} className="breadcrumb-item">
                    {category.name[locale]}
                  </Link>
                  <ChevronRight className="h-3 w-3 text-muted-foreground" />
                </>
              )}
              {subcategory && (
                <>
                  <Link to={`/collecties/${category.slug}/${subcategory.slug}`} className="breadcrumb-item">
                    {subcategory.name[locale]}
                  </Link>
                  <ChevronRight className="h-3 w-3 text-muted-foreground" />
                </>
              )}
              <span className="text-foreground truncate max-w-[200px]">{product.name[locale]}</span>
            </nav>
          </div>
        </div>

        <div className="container-wide py-6 lg:py-8">
          {/* Product Main Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-square rounded-lg overflow-hidden bg-muted group cursor-zoom-in">
                <img
                  src={product.images[activeImage]}
                  alt={product.name[locale]}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                {product.isOnSale && discountPercent > 0 && (
                  <Badge variant="sale" className="absolute top-4 left-4 text-sm">
                    -{discountPercent}%
                  </Badge>
                )}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Badge variant="secondary" className="gap-1">
                    <ZoomIn className="h-3 w-3" />
                    Zoom
                  </Badge>
                </div>
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, index) => (
                    <button
                      key={index}
                      className={cn(
                        "w-20 h-20 rounded-md overflow-hidden border-2 transition-colors",
                        activeImage === index ? "border-primary" : "border-transparent hover:border-muted-foreground/30"
                      )}
                      onClick={() => setActiveImage(index)}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Brand & Title */}
              <div>
                <p className="text-sm text-muted-foreground mb-1">{product.brand}</p>
                <h1 className="text-2xl sm:text-3xl font-bold leading-tight">
                  {product.name[locale]}
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                  {t.sku}: {product.sku}
                </p>
              </div>

              {/* Price */}
              <div className="space-y-1">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold">
                    {formatPrice(displayPrice)}
                  </span>
                  {displayOriginalPrice && (
                    <span className="text-xl text-muted-foreground line-through">
                      {formatPrice(displayOriginalPrice)}
                    </span>
                  )}
                  {discountPercent > 0 && (
                    <Badge variant="sale" className="text-sm">-{discountPercent}%</Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {mode === 'b2c' ? t.inclVat : t.exclVat}
                </p>
              </div>

              {/* Stock */}
              <div className={cn("flex items-center gap-2", stockLabel.color)}>
                <span className={cn("w-2.5 h-2.5 rounded-full", stockLabel.bg)} />
                <span className="font-medium">{stockLabel.text}</span>
                {product.stockQuantity && product.stock === 'in-stock' && (
                  <span className="text-muted-foreground text-sm">
                    ({product.stockQuantity} {locale === 'nl' ? 'beschikbaar' : 'disponible'})
                  </span>
                )}
              </div>

              {/* Variants */}
              {product.variants && product.variants.length > 0 && (
                <div>
                  <label className="text-sm font-medium mb-2 block">{t.selectVariant}</label>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((variant) => (
                      <button
                        key={variant.id}
                        className={cn(
                          "px-4 py-2 text-sm border rounded-md transition-colors",
                          selectedVariant?.id === variant.id
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border hover:border-primary"
                        )}
                        onClick={() => setSelectedVariant(variant)}
                      >
                        {typeof variant.name === 'object' ? variant.name[locale] : variant.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Trust Indicators */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                  <Truck className="h-5 w-5 text-accent flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">{t.deliveryTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                  <RotateCcw className="h-5 w-5 text-accent flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">{t.trustStrip.returns}</p>
                  </div>
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  {/* Quantity */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">{t.quantity}</label>
                    <div className="flex items-center border rounded-md">
                      <button
                        className="p-3 hover:bg-muted transition-colors"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="px-5 font-medium">{quantity}</span>
                      <button
                        className="p-3 hover:bg-muted transition-colors"
                        onClick={() => setQuantity(quantity + 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button
                    variant="accent"
                    size="xl"
                    className="flex-1"
                    onClick={handleAddToCart}
                    disabled={product.stock === 'out-of-stock'}
                  >
                    <Package className="h-5 w-5 mr-2" />
                    {t.addToCart}
                  </Button>
                  <Button
                    variant="outline"
                    size="icon-lg"
                    onClick={() => toggleWishlist(product)}
                    className={cn(isWishlisted && "text-sale border-sale")}
                  >
                    <Heart className={cn("h-5 w-5", isWishlisted && "fill-current")} />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon-lg"
                    onClick={() => toggleCompare(product)}
                    disabled={!isComparing && !canAddMore()}
                    className={cn(isComparing && "text-primary border-primary")}
                  >
                    <Scale className="h-5 w-5" />
                  </Button>
                </div>

                {/* Secure checkout message */}
                <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <ShieldCheck className="h-4 w-4" />
                  {t.secureCheckout} • {t.noHiddenCosts}
                </p>
              </div>
            </div>
          </div>

          {/* Product Details Tabs */}
          <div className="mt-12 lg:mt-16">
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
                <TabsTrigger 
                  value="description" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
                >
                  {t.description}
                </TabsTrigger>
                <TabsTrigger 
                  value="specs" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
                >
                  {t.specs}
                </TabsTrigger>
                <TabsTrigger 
                  value="delivery" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
                >
                  {t.deliveryReturns}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="mt-6">
                <div className="prose prose-gray max-w-none">
                  <p className="text-muted-foreground leading-relaxed">
                    {product.description[locale]}
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="specs" className="mt-6">
                <div className="rounded-lg border border-border overflow-hidden">
                  <table className="w-full">
                    <tbody>
                      {product.specs && Object.entries(product.specs).map(([key, value], index) => (
                        <tr key={key} className={cn(index % 2 === 0 && "bg-muted/30")}>
                          <td className="px-4 py-3 font-medium capitalize w-1/3">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {typeof value === 'object' ? value[locale] : value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="delivery" className="mt-6">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="delivery">
                    <AccordionTrigger>
                      {locale === 'nl' ? 'Leveringstermijn' : 'Délai de livraison'}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        {locale === 'nl' 
                          ? 'Bestellingen geplaatst voor 16u worden de volgende werkdag geleverd. Standaard levertijd is 1-3 werkdagen.'
                          : 'Commandes passées avant 16h livrées le jour ouvrable suivant. Délai de livraison standard: 1-3 jours ouvrables.'
                        }
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="returns">
                    <AccordionTrigger>
                      {locale === 'nl' ? 'Retourbeleid' : 'Politique de retour'}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        {locale === 'nl'
                          ? '14 dagen bedenktijd. Retourneer ongebruikte producten in originele verpakking voor volledige terugbetaling.'
                          : '14 jours de réflexion. Retournez les produits non utilisés dans leur emballage d\'origine pour un remboursement complet.'
                        }
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="shipping">
                    <AccordionTrigger>
                      {locale === 'nl' ? 'Verzendkosten' : 'Frais d\'expédition'}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        {locale === 'nl'
                          ? 'Gratis verzending vanaf €100. Onder €100: €7,95 verzendkosten. Zware producten kunnen extra kosten met zich meebrengen.'
                          : 'Livraison gratuite à partir de 100€. Moins de 100€: 7,95€ de frais de port. Des frais supplémentaires peuvent s\'appliquer aux produits lourds.'
                        }
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </TabsContent>
            </Tabs>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-12 lg:mt-16">
              <h2 className="text-2xl font-semibold mb-6">{t.relatedProducts}</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
                {relatedProducts.map((prod) => (
                  <ProductCard 
                    key={prod.id}
                    product={prod} 
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Sticky Add to Cart */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border lg:hidden z-40">
        <div className="flex items-center gap-3">
          <div>
            <p className="text-lg font-bold">{formatPrice(displayPrice)}</p>
            <p className="text-xs text-muted-foreground">{mode === 'b2c' ? t.inclVat : t.exclVat}</p>
          </div>
          <Button
            variant="accent"
            size="lg"
            className="flex-1"
            onClick={handleAddToCart}
            disabled={product.stock === 'out-of-stock'}
          >
            {t.addToCart}
          </Button>
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
};

export default ProductPage;
