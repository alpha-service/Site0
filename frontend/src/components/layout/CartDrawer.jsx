import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, X, ShoppingBag, Truck, ShieldCheck, ArrowRight } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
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
        <SheetHeader className="p-5 border-b border-border">
          <SheetTitle className="flex items-center gap-2 font-bold tracking-tight">
            <ShoppingBag className="h-5 w-5" />
            {t.yourCart}
            <span className="text-muted-foreground font-normal">({items.length})</span>
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-16 h-16 bg-muted flex items-center justify-center mb-4">
              <ShoppingBag className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-bold mb-2">{t.emptyCart}</h3>
            <p className="text-sm text-muted-foreground mb-6">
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
              <div className="p-5 space-y-4">
                {items.map((item) => {
                  const price = item.salePrice || item.price;
                  const displayPrice = mode === 'b2b' ? calculateExVat(price, vatRate) : price;
                  
                  return (
                    <div key={`${item.id}-${item.variant?.id || 'default'}`} className="flex gap-4 pb-4 border-b border-border last:border-0">
                      <Link 
                        to={`/producten/${item.slug}`}
                        className="flex-shrink-0"
                        onClick={() => setIsOpen(false)}
                      >
                        <img
                          src={item.images[0]}
                          alt={item.name[locale]}
                          className="w-20 h-20 object-cover bg-muted"
                        />
                      </Link>
                      
                      <div className="flex-1 min-w-0">
                        <Link 
                          to={`/producten/${item.slug}`}
                          className="font-semibold text-sm hover:text-accent transition-colors line-clamp-2"
                          onClick={() => setIsOpen(false)}
                        >
                          {item.name[locale]}
                        </Link>
                        
                        <p className="text-xs text-muted-foreground font-mono mt-0.5">{item.sku}</p>
                        
                        {item.variant && (
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {typeof item.variant.name === 'object' 
                              ? item.variant.name[locale] 
                              : item.variant.name
                            }
                          </p>
                        )}
                        
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border-2 border-border">
                            <button
                              className="p-1.5 hover:bg-muted transition-colors"
                              onClick={() => updateQuantity(item.id, item.quantity - 1, item.variant?.id)}
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 text-sm font-bold font-mono">{item.quantity}</span>
                            <button
                              className="p-1.5 hover:bg-muted transition-colors"
                              onClick={() => updateQuantity(item.id, item.quantity + 1, item.variant?.id)}
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          
                          <div className="text-right">
                            <p className="font-bold text-sm">
                              {formatPrice(displayPrice * item.quantity)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {mode === 'b2c' ? t.inclVat : t.exclVat}
                            </p>
                          </div>
                        </div>
                      </div>

                      <button
                        className="flex-shrink-0 p-1 text-muted-foreground hover:text-destructive transition-colors"
                        onClick={() => removeItem(item.id, item.variant?.id)}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            {/* Footer - Action Zone */}
            <div className="action-zone">
              {/* Trust indicators */}
              <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground mb-4">
                <span className="flex items-center gap-1.5">
                  <Truck className="h-4 w-4" />
                  {locale === 'nl' ? '1-3 werkdagen' : '1-3 jours'}
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4" />
                  {t.secureCheckout}
                </span>
              </div>

              {/* Totals */}
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
                <span className="font-semibold">{t.subtotal}</span>
                <div className="text-right">
                  <span className="text-xl font-bold">{formatPrice(displaySubtotal)}</span>
                  <p className="text-xs text-muted-foreground">{mode === 'b2c' ? t.inclVat : t.exclVat}</p>
                </div>
              </div>

              {/* Checkout button */}
              <Button 
                className="action-zone-cta" 
                onClick={() => {
                  alert(locale === 'nl' 
                    ? 'Doorverwijzing naar Shopify checkout...' 
                    : 'Redirection vers le paiement Shopify...'
                  );
                }}
              >
                {t.checkout}
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>

              <p className="text-xs text-center text-muted-foreground mt-3">
                {t.noHiddenCosts}
              </p>

              <Button 
                variant="ghost" 
                className="w-full mt-2" 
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
