import React from 'react';
import { Link } from 'react-router-dom';
import { X, Trash2, ShoppingCart, ChevronRight, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useCompareStore, useCartStore, usePricingModeStore, useLanguageStore } from '@/store';
import { useTranslation } from '@/data/translations';
import { formatPrice, calculateExVat, cn } from '@/lib/utils';

export const ComparePage = () => {
  const { items, removeItem, clearCompare, maxItems } = useCompareStore();
  const { addItem: addToCart, setIsOpen: setCartOpen } = useCartStore();
  const { mode, vatRate } = usePricingModeStore();
  const { locale } = useLanguageStore();
  const t = useTranslation(locale);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    setCartOpen(true);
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
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-muted/50 border-b border-border">
        <div className="container-wide py-3">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="breadcrumb-item">Home</Link>
            <ChevronRight className="h-3 w-3 text-muted-foreground" />
            <span className="text-foreground">{t.compareProducts}</span>
          </nav>
        </div>
      </div>

      <div className="container-wide py-6 lg:py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">{t.compareProducts}</h1>
            <p className="text-muted-foreground mt-1">
              {items.length}/{maxItems} {locale === 'nl' ? 'producten' : 'produits'}
            </p>
          </div>
          {items.length > 0 && (
            <Button variant="ghost" onClick={clearCompare}>
              <Trash2 className="h-4 w-4 mr-2" />
              {t.clearCompare}
            </Button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Package className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">
              {locale === 'nl' ? 'Geen producten om te vergelijken' : 'Aucun produit à comparer'}
            </h2>
            <p className="text-muted-foreground mb-6">
              {locale === 'nl'
                ? 'Voeg producten toe aan je vergelijking vanuit de productpagina\'s'
                : 'Ajoutez des produits à votre comparaison depuis les pages produits'
              }
            </p>
            <Button asChild>
              <Link to="/collecties/bouwmaterialen">{t.continueShopping}</Link>
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-48 bg-muted/50 sticky left-0 z-10">
                    {t.compareTable}
                  </TableHead>
                  {items.map((product) => (
                    <TableHead key={product.id} className="min-w-[200px] text-center">
                      <div className="relative">
                        <button
                          className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-muted flex items-center justify-center hover:bg-destructive hover:text-destructive-foreground transition-colors"
                          onClick={() => removeItem(product.id)}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {/* Product Image */}
                <TableRow>
                  <TableCell className="font-medium bg-muted/50 sticky left-0 z-10">
                    {locale === 'nl' ? 'Product' : 'Produit'}
                  </TableCell>
                  {items.map((product) => (
                    <TableCell key={product.id} className="text-center">
                      <Link to={`/producten/${product.slug}`}>
                        <img
                          src={product.images[0]}
                          alt={product.name[locale]}
                          className="w-32 h-32 object-cover rounded-md mx-auto mb-2"
                        />
                        <p className="text-sm font-medium hover:text-primary transition-colors line-clamp-2">
                          {product.name[locale]}
                        </p>
                        <p className="text-xs text-muted-foreground">{product.brand}</p>
                      </Link>
                    </TableCell>
                  ))}
                </TableRow>

                {/* Price */}
                <TableRow>
                  <TableCell className="font-medium bg-muted/50 sticky left-0 z-10">{t.price}</TableCell>
                  {items.map((product) => {
                    const price = product.salePrice || product.price;
                    const displayPrice = mode === 'b2b' ? calculateExVat(price, vatRate) : price;
                    const originalPrice = product.salePrice ? product.price : null;
                    const displayOriginalPrice = originalPrice && mode === 'b2b' 
                      ? calculateExVat(originalPrice, vatRate) 
                      : originalPrice;
                    return (
                      <TableCell key={product.id} className="text-center">
                        <div className="space-y-1">
                          <p className="text-lg font-bold">{formatPrice(displayPrice)}</p>
                          {displayOriginalPrice && (
                            <p className="text-sm text-muted-foreground line-through">
                              {formatPrice(displayOriginalPrice)}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground">
                            {mode === 'b2c' ? t.inclVat : t.exclVat}
                          </p>
                        </div>
                      </TableCell>
                    );
                  })}
                </TableRow>

                {/* Stock */}
                <TableRow>
                  <TableCell className="font-medium bg-muted/50 sticky left-0 z-10">{t.stock}</TableCell>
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

                {/* Delivery */}
                <TableRow>
                  <TableCell className="font-medium bg-muted/50 sticky left-0 z-10">{t.delivery}</TableCell>
                  {items.map((product) => (
                    <TableCell key={product.id} className="text-center">
                      <span className="text-sm">{t.deliveryTime}</span>
                    </TableCell>
                  ))}
                </TableRow>

                {/* Specs */}
                {allSpecKeys.map((key) => (
                  <TableRow key={key}>
                    <TableCell className="font-medium bg-muted/50 sticky left-0 z-10 capitalize">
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

                {/* Add to Cart */}
                <TableRow>
                  <TableCell className="font-medium bg-muted/50 sticky left-0 z-10">
                    {locale === 'nl' ? 'Actie' : 'Action'}
                  </TableCell>
                  {items.map((product) => (
                    <TableCell key={product.id} className="text-center">
                      <Button
                        variant="accent"
                        size="sm"
                        className="w-full max-w-[180px]"
                        onClick={() => handleAddToCart(product)}
                        disabled={product.stock === 'out-of-stock'}
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        {t.chooseProduct}
                      </Button>
                    </TableCell>
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparePage;
