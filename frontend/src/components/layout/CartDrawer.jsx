import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, X, ShoppingBag, Truck, Shield } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useCartStore, usePricingModeStore, useLanguageStore } from '@/store';
import { useTranslation } from '@/data/translations';
import { formatPrice, calculateExVat } from '@/lib/utils';

export const CartDrawer = () => {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, getTotal } = useCartStore();
  const { mode, vatRate } = usePricingModeStore();
  const { locale } = useLanguageStore();
  const t = useTranslation(locale);

  const subtotal = getTotal();
  const displaySubtotal = mode === 'b2b' ? calculateExVat(subtotal, vatRate) : subtotal;

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col p-0">
        <SheetHeader className="p-4 border-b">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            {t.yourCart} ({items.length})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
              <ShoppingBag className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold mb-2">{t.emptyCart}</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {locale === 'nl' 
                ? 'Voeg producten toe aan je winkelwagen'
                : 'Ajoutez des produits à votre panier'
              }
            </p>
            <Button onClick={() => setIsOpen(false)} asChild>
              <Link to="/collecties/bouwmaterialen">
                {t.continueShopping}
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1">
              <div className="p-4 space-y-4">
                {items.map((item) => {
                  const price = item.salePrice || item.price;
                  const displayPrice = mode === 'b2b' ? calculateExVat(price, vatRate) : price;
                  
                  return (
                    <div key={`${item.id}-${item.variant?.id || 'default'}`} className="flex gap-3">
                      <Link 
                        to={`/producten/${item.slug}`}
                        className="flex-shrink-0"
                        onClick={() => setIsOpen(false)}
                      >
                        <img
                          src={item.images[0]}
                          alt={item.name[locale]}
                          className="w-20 h-20 object-cover rounded-md bg-muted"
                        />
                      </Link>
                      
                      <div className="flex-1 min-w-0">
                        <Link 
                          to={`/producten/${item.slug}`}
                          className="font-medium text-sm hover:text-primary line-clamp-2"
                          onClick={() => setIsOpen(false)}
                        >
                          {item.name[locale]}
                        </Link>
                        
                        {item.variant && (
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {typeof item.variant.name === 'object' 
                              ? item.variant.name[locale] 
                              : item.variant.name
                            }
                          </p>
                        )}
                        
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border rounded-md">
                            <button
                              className="p-1.5 hover:bg-muted transition-colors"
                              onClick={() => updateQuantity(item.id, item.quantity - 1, item.variant?.id)}
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 text-sm font-medium">{item.quantity}</span>
                            <button
                              className="p-1.5 hover:bg-muted transition-colors"
                              onClick={() => updateQuantity(item.id, item.quantity + 1, item.variant?.id)}
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          
                          <div className="text-right">
                            <p className="font-semibold text-sm">
                              {formatPrice(displayPrice * item.quantity)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {mode === 'b2c' ? t.inclVat : t.exclVat}
                            </p>
                          </div>
                        </div>
                      </div>

                      <button
                        className="flex-shrink-0 p-1 text-muted-foreground hover:text-foreground transition-colors"
                        onClick={() => removeItem(item.id, item.variant?.id)}
                      >
                        <X className="h-4 w-4" />
                        <span className="sr-only">{t.remove}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            {/* Footer */}
            <div className="border-t p-4 space-y-4 bg-muted/30">
              {/* Trust indicators */}
              <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Truck className="h-3.5 w-3.5" />
                  {t.trustStrip.delivery}
                </span>
                <span className="flex items-center gap-1">
                  <Shield className="h-3.5 w-3.5" />
                  {t.secureCheckout}
                </span>
              </div>

              <Separator />

              {/* Totals */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{t.subtotal}</span>
                  <span className="font-semibold">{formatPrice(displaySubtotal)}</span>
                </div>
                <p className="text-xs text-muted-foreground text-right">
                  {mode === 'b2c' ? t.inclVat : t.exclVat}
                </p>
              </div>

              {/* Checkout button */}
              <Button 
                variant="accent" 
                size="lg" 
                className="w-full"
                onClick={() => {
                  // Would redirect to Shopify checkout
                  alert(locale === 'nl' 
                    ? 'Doorverwijzing naar Shopify checkout...' 
                    : 'Redirection vers le paiement Shopify...'
                  );
                }}
              >
                {t.checkout}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                {t.noHiddenCosts}
              </p>

              <Button 
                variant="ghost" 
                className="w-full text-sm" 
                onClick={() => setIsOpen(false)}
              >
                {t.continueShopping}
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;
