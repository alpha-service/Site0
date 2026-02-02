import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Trash2, ShoppingCart, Package, ArrowRight } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useCompareStore, useCartStore, usePricingModeStore, useLanguageStore } from '@/store';
import { useTranslation } from '@/data/translations';
import { formatPrice, calculateExVat, cn } from '@/lib/utils';

export const CompareDrawer = () => {
  const navigate = useNavigate();
  const { items, isOpen, setIsOpen, removeItem, clearCompare, maxItems } = useCompareStore();
  const { addItem: addToCart, setIsOpen: setCartOpen } = useCartStore();
  const { mode, vatRate } = usePricingModeStore();
  const { locale } = useLanguageStore();
  const t = useTranslation(locale);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    setCartOpen(true);
  };

  const handleGoToComparePage = () => {
    setIsOpen(false);
    navigate('/vergelijken');
  };

  // Get all unique spec keys from compared products
  const allSpecKeys = items.reduce((keys, product) => {
    if (product.specs) {
      Object.keys(product.specs).forEach(key => {
        if (!keys.includes(key)) keys.push(key);
      });
    }
    return keys;
  }, []);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-2xl flex flex-col p-0">
        <SheetHeader className="p-4 border-b">
          <SheetTitle className="flex items-center justify-between">
            <span>{t.compareProducts} ({items.length}/{maxItems})</span>
            {items.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clearCompare}>
                <Trash2 className="h-4 w-4 mr-1" />
                {t.clearCompare}
              </Button>
            )}
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
              <Package className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold mb-2">
              {locale === 'nl' ? 'Geen producten om te vergelijken' : 'Aucun produit à comparer'}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {locale === 'nl'
                ? 'Voeg producten toe aan je vergelijking'
                : 'Ajoutez des produits à votre comparaison'
              }
            </p>
            <Button onClick={() => setIsOpen(false)}>
              {t.continueShopping}
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1">
              <div className="p-4">
                {/* Product cards row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  {items.map((product) => {
                    const price = product.salePrice || product.price;
                    const displayPrice = mode === 'b2b' ? calculateExVat(price, vatRate) : price;
                    
                    return (
                      <div key={product.id} className="relative border rounded-lg p-3">
                        <button
                          className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-muted flex items-center justify-center hover:bg-destructive hover:text-destructive-foreground transition-colors"
                          onClick={() => removeItem(product.id)}
                        >
                          <X className="h-3 w-3" />
                        </button>
                        
                        <Link 
                          to={`/producten/${product.slug}`}
                          className="block"
                          onClick={() => setIsOpen(false)}
                        >
                          <img
                            src={product.images[0]}
                            alt={product.name[locale]}
                            className="w-full aspect-square object-cover rounded-md mb-2"
                          />
                          <p className="text-xs text-muted-foreground">{product.brand}</p>
                          <h4 className="text-sm font-medium line-clamp-2 mb-1">
                            {product.name[locale]}
                          </h4>
                          <p className="font-semibold text-sm">
                            {formatPrice(displayPrice)}
                          </p>
                        </Link>
                        
                        <Button
                          variant="accent"
                          size="sm"
                          className="w-full mt-2"
                          onClick={() => handleAddToCart(product)}
                        >
                          <ShoppingCart className="h-3 w-3 mr-1" />
                          {t.chooseProduct}
                        </Button>
                      </div>
                    );
                  })}
                </div>

                {/* Comparison table */}
                {items.length > 1 && (
                  <div className="border rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-32">{t.specifications}</TableHead>
                          {items.map((product) => (
                            <TableHead key={product.id} className="text-center">
                              {product.name[locale].substring(0, 20)}...
                            </TableHead>
                          ))}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {/* Price row */}
                        <TableRow>
                          <TableCell className="font-medium">{t.price}</TableCell>
                          {items.map((product) => {
                            const price = product.salePrice || product.price;
                            const displayPrice = mode === 'b2b' ? calculateExVat(price, vatRate) : price;
                            return (
                              <TableCell key={product.id} className="text-center font-semibold">
                                {formatPrice(displayPrice)}
                              </TableCell>
                            );
                          })}
                        </TableRow>
                        
                        {/* Stock row */}
                        <TableRow>
                          <TableCell className="font-medium">{t.stock}</TableCell>
                          {items.map((product) => {
                            const stockBadge = {
                              'in-stock': { text: t.inStock, variant: 'in-stock' },
                              'low-stock': { text: t.lowStock, variant: 'low-stock' },
                              'out-of-stock': { text: t.outOfStock, variant: 'out-of-stock' },
                            }[product.stock];
                            return (
                              <TableCell key={product.id} className="text-center">
                                <Badge variant={stockBadge.variant}>{stockBadge.text}</Badge>
                              </TableCell>
                            );
                          })}
                        </TableRow>

                        {/* Specs rows */}
                        {allSpecKeys.slice(0, 5).map((key) => (
                          <TableRow key={key}>
                            <TableCell className="font-medium capitalize">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </TableCell>
                            {items.map((product) => {
                              const value = product.specs?.[key];
                              const displayValue = typeof value === 'object' ? value[locale] : value;
                              return (
                                <TableCell key={product.id} className="text-center">
                                  {displayValue || '-'}
                                </TableCell>
                              );
                            })}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Footer */}
            <div className="border-t p-4">
              <Button 
                variant="default" 
                size="lg" 
                className="w-full"
                onClick={handleGoToComparePage}
              >
                {locale === 'nl' ? 'Volledige vergelijking' : 'Comparaison complète'}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CompareDrawer;
