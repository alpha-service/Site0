import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, X, Trash2, ArrowRight, ShoppingBag, Truck, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCartStore, usePricingModeStore, useLanguageStore } from '@/store';
import { useTranslation } from '@/data/translations';
import { formatPrice, calculateExVat, cn } from '@/lib/utils';
import ProductCard from '@/components/product/ProductCard';
import { products } from '@/data/mockData';

export const CartPage = () => {
  const { items, updateQuantity, removeItem, clearCart, getTotal } = useCartStore();
  const { mode, vatRate } = usePricingModeStore();
  const { locale } = useLanguageStore();
  const t = useTranslation(locale);

  const subtotal = getTotal();
  const displaySubtotal = mode === 'b2b' ? calculateExVat(subtotal, vatRate) : subtotal;
  const shipping = subtotal >= 100 ? 0 : 7.95;
  const displayShipping = mode === 'b2b' ? calculateExVat(shipping, vatRate) : shipping;
  const total = displaySubtotal + displayShipping;

  // Cross-sell products
  const crossSellProducts = products.filter(p => p.isBestSeller).slice(0, 4);

  const handleCheckout = () => {
    // Would redirect to Shopify checkout
    alert(locale === 'nl' 
      ? 'Doorverwijzing naar Shopify checkout...' 
      : 'Redirection vers le paiement Shopify...'
    );
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container-wide py-6 lg:py-8">
        <h1 className="text-2xl sm:text-3xl font-bold mb-6">{t.yourCart}</h1>

        {items.length === 0 ? (
          <div className="text-center py-16 bg-background rounded-lg border">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">{t.emptyCart}</h2>
            <p className="text-muted-foreground mb-6">
              {locale === 'nl'
                ? 'Voeg producten toe aan je winkelwagen'
                : 'Ajoutez des produits à votre panier'
              }
            </p>
            <Button asChild>
              <Link to="/collecties/bouwmaterialen">{t.continueShopping}</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle>{items.length} {locale === 'nl' ? 'artikelen' : 'articles'}</CardTitle>
                    <Button variant="ghost" size="sm" onClick={clearCart}>
                      <Trash2 className="h-4 w-4 mr-2" />
                      {locale === 'nl' ? 'Leeg winkelwagen' : 'Vider le panier'}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {items.map((item) => {
                    const price = item.salePrice || item.price;
                    const displayPrice = mode === 'b2b' ? calculateExVat(price, vatRate) : price;
                    
                    return (
                      <div 
                        key={`${item.id}-${item.variant?.id || 'default'}`}
                        className="flex gap-4 pb-4 border-b last:border-0 last:pb-0"
                      >
                        <Link to={`/producten/${item.slug}`} className="flex-shrink-0">
                          <img
                            src={item.images[0]}
                            alt={item.name[locale]}
                            className="w-24 h-24 object-cover rounded-md bg-muted"
                          />
                        </Link>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between gap-2">
                            <div>
                              <p className="text-sm text-muted-foreground">{item.brand}</p>
                              <Link 
                                to={`/producten/${item.slug}`}
                                className="font-medium hover:text-primary transition-colors line-clamp-2"
                              >
                                {item.name[locale]}
                              </Link>
                              {item.variant && (
                                <p className="text-sm text-muted-foreground">
                                  {typeof item.variant.name === 'object' 
                                    ? item.variant.name[locale] 
                                    : item.variant.name
                                  }
                                </p>
                              )}
                            </div>
                            <button
                              className="text-muted-foreground hover:text-destructive transition-colors"
                              onClick={() => removeItem(item.id, item.variant?.id)}
                            >
                              <X className="h-5 w-5" />
                            </button>
                          </div>
                          
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border rounded-md">
                              <button
                                className="p-2 hover:bg-muted transition-colors"
                                onClick={() => updateQuantity(item.id, item.quantity - 1, item.variant?.id)}
                              >
                                <Minus className="h-4 w-4" />
                              </button>
                              <span className="px-4 font-medium">{item.quantity}</span>
                              <button
                                className="p-2 hover:bg-muted transition-colors"
                                onClick={() => updateQuantity(item.id, item.quantity + 1, item.variant?.id)}
                              >
                                <Plus className="h-4 w-4" />
                              </button>
                            </div>
                            
                            <div className="text-right">
                              <p className="font-semibold">{formatPrice(displayPrice * item.quantity)}</p>
                              <p className="text-xs text-muted-foreground">
                                {formatPrice(displayPrice)} {locale === 'nl' ? 'per stuk' : 'par unité'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              {/* Continue shopping */}
              <Button variant="ghost" asChild className="w-full sm:w-auto">
                <Link to="/collecties/bouwmaterialen">
                  ← {t.continueShopping}
                </Link>
              </Button>
            </div>

            {/* Order Summary */}
            <div className="space-y-4">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>{locale === 'nl' ? 'Overzicht' : 'Résumé'}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t.subtotal}</span>
                      <span>{formatPrice(displaySubtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {locale === 'nl' ? 'Verzending' : 'Livraison'}
                      </span>
                      <span>
                        {shipping === 0 ? (
                          <Badge variant="success">
                            {locale === 'nl' ? 'Gratis' : 'Gratuit'}
                          </Badge>
                        ) : (
                          formatPrice(displayShipping)
                        )}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {mode === 'b2c' ? t.inclVat : t.exclVat}
                    </p>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-semibold">
                    <span>{t.total}</span>
                    <span>{formatPrice(total)}</span>
                  </div>

                  {shipping > 0 && (
                    <p className="text-sm text-muted-foreground">
                      {locale === 'nl' 
                        ? `Nog ${formatPrice(100 - subtotal)} voor gratis verzending`
                        : `Encore ${formatPrice(100 - subtotal)} pour la livraison gratuite`
                      }
                    </p>
                  )}

                  <Button 
                    variant="accent" 
                    size="lg" 
                    className="w-full"
                    onClick={handleCheckout}
                  >
                    {t.checkout}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>

                  <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground pt-2">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {t.secureCheckout}
                    </span>
                    <span className="flex items-center gap-1">
                      <Truck className="h-3.5 w-3.5" />
                      {t.deliveryTime}
                    </span>
                  </div>

                  <p className="text-xs text-center text-muted-foreground">
                    {t.noHiddenCosts}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Cross-sell */}
        {items.length > 0 && crossSellProducts.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-semibold mb-4">{t.frequentlyBought}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {crossSellProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
