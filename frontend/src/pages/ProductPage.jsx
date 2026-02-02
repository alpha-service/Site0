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

  const category = categories.find(c => c.id === product.category);
  const subcategory = category?.subcategories?.find(s => s.id === product.subcategory);

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant);
    setCartOpen(true);
  };

  const stockConfig = {
    'in-stock': { text: t.inStock, color: 'text-success', bg: 'bg-success' },
    'low-stock': { text: t.lowStock, color: 'text-warning', bg: 'bg-warning' },
    'out-of-stock': { text: t.outOfStock, color: 'text-destructive', bg: 'bg-destructive' },
  }[product.stock];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name[locale],
    "description": product.description[locale],
    "sku": product.sku,
    "brand": { "@type": "Brand", "name": product.brand },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="min-h-screen bg-background">
        {/* Breadcrumb */}
        <div className="bg-secondary/50 border-b border-border">
          <div className="container-wide py-3">
            <nav className="flex items-center gap-2 text-sm flex-wrap">
              <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">Home</Link>
              <ChevronRight className="h-3 w-3 text-muted-foreground" />
              {category && (
                <>
                  <Link to={`/collecties/${category.slug}`} className="text-muted-foreground hover:text-foreground transition-colors">
                    {category.name[locale]}
                  </Link>
                  <ChevronRight className="h-3 w-3 text-muted-foreground" />
                </>
              )}
              <span className="text-foreground font-medium truncate max-w-[200px]">{product.name[locale]}</span>
            </nav>
          </div>
        </div>

        <div className="container-wide py-8 lg:py-12">
          {/* Product Main Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Images */}
            <div className="space-y-4">
              <div className="relative aspect-square overflow-hidden bg-muted group">
                <img
                  src={product.images[activeImage]}
                  alt={product.name[locale]}
                  className="w-full h-full object-cover"
                />
                {product.isOnSale && discountPercent > 0 && (
                  <span className="badge-sale absolute top-4 left-4">-{discountPercent}%</span>
                )}
                {product.isBestSeller && (
                  <span className="badge-bestseller absolute top-4 left-20">TOP</span>
                )}
              </div>

              {product.images.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, index) => (
                    <button
                      key={index}
                      className={cn(
                        "w-20 h-20 overflow-hidden border-2 transition-colors",
                        activeImage === index ? "border-accent" : "border-border hover:border-muted-foreground"
                      )}
                      onClick={() => setActiveImage(index)}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info - Control Panel Style */}
            <div className="space-y-6">
              {/* Header */}
              <div className="accent-line-left">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{product.brand}</span>
                <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight mt-1 tracking-tight">
                  {product.name[locale]}
                </h1>
                <span className="text-sm text-muted-foreground font-mono mt-1 block">
                  SKU: {product.sku}
                </span>
              </div>

              {/* Control Panel */}
              <div className="control-panel">
                {/* Price Section */}
                <div className="control-panel-section">
                  <span className="control-panel-label">{locale === 'nl' ? 'Prijs' : 'Prix'}</span>
                  <div className="price-block">
                    <div className="flex items-baseline flex-wrap gap-2">
                      <span className="price-current text-3xl sm:text-4xl">
                        {formatPrice(displayPrice)}
                      </span>
                      {displayOriginalPrice && (
                        <span className="price-compare text-lg">
                          {formatPrice(displayOriginalPrice)}
                        </span>
                      )}
                      {discountPercent > 0 && (
                        <span className="price-discount">-{discountPercent}%</span>
                      )}
                    </div>
                    <span className="price-vat">
                      {mode === 'b2c' ? t.inclVat : t.exclVat}
                    </span>
                  </div>
                </div>

                {/* Stock Section */}
                <div className="control-panel-section">
                  <span className="control-panel-label">{locale === 'nl' ? 'Beschikbaarheid' : 'Disponibilité'}</span>
                  <div className={cn("flex items-center gap-2", stockConfig.color)}>
                    <span className={cn("w-2.5 h-2.5 rounded-full", stockConfig.bg)} />
                    <span className="font-semibold">{stockConfig.text}</span>
                    {product.stockQuantity && product.stock === 'in-stock' && (
                      <span className="text-muted-foreground text-sm">
                        ({product.stockQuantity} {locale === 'nl' ? 'beschikbaar' : 'disponible'})
                      </span>
                    )}
                  </div>
                </div>

                {/* Delivery Section */}
                <div className="control-panel-section">
                  <span className="control-panel-label">{locale === 'nl' ? 'Levering' : 'Livraison'}</span>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Truck className="h-4 w-4 text-accent flex-shrink-0" />
                      <span>{t.deliveryTime}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <RotateCcw className="h-4 w-4 text-accent flex-shrink-0" />
                      <span>{t.trustStrip.returns}</span>
                    </div>
                  </div>
                </div>

                {/* Variants */}
                {product.variants && product.variants.length > 0 && (
                  <div className="control-panel-section">
                    <span className="control-panel-label">{t.selectVariant}</span>
                    <div className="flex flex-wrap gap-2">
                      {product.variants.map((variant) => (
                        <button
                          key={variant.id}
                          className={cn(
                            "px-4 py-2 text-sm font-semibold border-2 transition-colors",
                            selectedVariant?.id === variant.id
                              ? "border-accent bg-accent text-accent-foreground"
                              : "border-border hover:border-accent"
                          )}
                          onClick={() => setSelectedVariant(variant)}
                        >
                          {typeof variant.name === 'object' ? variant.name[locale] : variant.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity & CTA */}
                <div className="pt-2">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="control-panel-label mb-0">{t.quantity}</span>
                    <div className="flex items-center border-2 border-border">
                      <button
                        className="p-3 hover:bg-muted transition-colors"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="px-5 font-bold font-mono">{quantity}</span>
                      <button
                        className="p-3 hover:bg-muted transition-colors"
                        onClick={() => setQuantity(quantity + 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button
                      className="action-zone-cta flex-1"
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
                      className={cn(isComparing && "text-accent border-accent")}
                    >
                      <Scale className="h-5 w-5" />
                    </Button>
                  </div>

                  {/* Trust */}
                  <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground mt-4">
                    <ShieldCheck className="h-4 w-4" />
                    {t.secureCheckout} • {t.noHiddenCosts}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details Tabs */}
          <div className="mt-12 lg:mt-16">
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="w-full justify-start border-b border-border rounded-none h-auto p-0 bg-transparent">
                <TabsTrigger 
                  value="description" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent px-6 py-3 font-semibold"
                >
                  {t.description}
                </TabsTrigger>
                <TabsTrigger 
                  value="specs" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent px-6 py-3 font-semibold"
                >
                  {t.specs}
                </TabsTrigger>
                <TabsTrigger 
                  value="delivery" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent px-6 py-3 font-semibold"
                >
                  {t.deliveryReturns}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="mt-6">
                <div className="max-w-3xl">
                  <p className="text-muted-foreground leading-relaxed">
                    {product.description[locale]}
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="specs" className="mt-6">
                <div className="border border-border overflow-hidden max-w-2xl">
                  <table className="w-full">
                    <tbody>
                      {product.specs && Object.entries(product.specs).map(([key, value], index) => (
                        <tr key={key} className={cn(index % 2 === 0 && "bg-secondary/30")}>
                          <td className="px-4 py-3 font-semibold capitalize w-1/3 text-sm">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground text-sm font-mono">
                            {typeof value === 'object' ? value[locale] : value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="delivery" className="mt-6">
                <Accordion type="single" collapsible className="w-full max-w-2xl">
                  <AccordionItem value="delivery" className="border-border">
                    <AccordionTrigger className="font-semibold">
                      {locale === 'nl' ? 'Leveringstermijn' : 'Délai de livraison'}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        {locale === 'nl' 
                          ? 'Bestellingen geplaatst voor 16u worden de volgende werkdag geleverd. Standaard levertijd is 1-3 werkdagen.'
                          : 'Commandes passées avant 16h livrées le jour ouvrable suivant. Délai standard: 1-3 jours ouvrables.'
                        }
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="returns" className="border-border">
                    <AccordionTrigger className="font-semibold">
                      {locale === 'nl' ? 'Retourbeleid' : 'Politique de retour'}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        {locale === 'nl'
                          ? '14 dagen bedenktijd. Retourneer ongebruikte producten in originele verpakking voor volledige terugbetaling.'
                          : '14 jours de réflexion. Retournez les produits non utilisés dans leur emballage d\'origine.'
                        }
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="shipping" className="border-border">
                    <AccordionTrigger className="font-semibold">
                      {locale === 'nl' ? 'Verzendkosten' : 'Frais d\'expédition'}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        {locale === 'nl'
                          ? 'Gratis verzending vanaf €100. Onder €100: €7,95 verzendkosten.'
                          : 'Livraison gratuite à partir de 100€. Moins de 100€: 7,95€ de frais de port.'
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
            <div className="mt-16">
              <div className="accent-line-left mb-8">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight">{t.relatedProducts}</h2>
              </div>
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
          <div className="price-block flex-shrink-0">
            <p className="price-current text-xl">{formatPrice(displayPrice)}</p>
            <p className="price-vat">{mode === 'b2c' ? t.inclVat : t.exclVat}</p>
          </div>
          <Button
            className="action-zone-cta flex-1"
            onClick={handleAddToCart}
            disabled={product.stock === 'out-of-stock'}
          >
            {t.addToCart}
          </Button>
        </div>
      </div>

      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
};

export default ProductPage;
