import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, X, ShoppingCart, ChevronRight, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useWishlistStore, useCartStore, usePricingModeStore, useLanguageStore } from '@/store';
import { useTranslation } from '@/data/translations';
import { formatPrice, calculateExVat, cn } from '@/lib/utils';

export const WishlistPage = () => {
  const { items, removeItem, clearWishlist } = useWishlistStore();
  const { addItem: addToCart, setIsOpen: setCartOpen } = useCartStore();
  const { mode, vatRate } = usePricingModeStore();
  const { locale } = useLanguageStore();
  const t = useTranslation(locale);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    setCartOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-muted/50 border-b border-border">
        <div className="container-wide py-3">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="breadcrumb-item">Home</Link>
            <ChevronRight className="h-3 w-3 text-muted-foreground" />
            <span className="text-foreground">{t.wishlist}</span>
          </nav>
        </div>
      </div>

      <div className="container-wide py-6 lg:py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">{t.wishlist}</h1>
            <p className="text-muted-foreground mt-1">
              {items.length} {locale === 'nl' ? 'producten' : 'produits'}
            </p>
          </div>
          {items.length > 0 && (
            <Button variant="ghost" onClick={clearWishlist}>
              <Trash2 className="h-4 w-4 mr-2" />
              {locale === 'nl' ? 'Wis verlanglijst' : 'Vider la liste'}
            </Button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="text-center py-16 bg-muted/30 rounded-lg">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">
              {locale === 'nl' ? 'Je verlanglijst is leeg' : 'Votre liste de souhaits est vide'}
            </h2>
            <p className="text-muted-foreground mb-6">
              {locale === 'nl'
                ? 'Bewaar je favoriete producten om ze later terug te vinden'
                : 'Sauvegardez vos produits favoris pour les retrouver plus tard'
              }
            </p>
            <Button asChild>
              <Link to="/collecties/bouwmaterialen">{t.continueShopping}</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
            {items.map((product) => {
              const price = product.salePrice || product.price;
              const displayPrice = mode === 'b2b' ? calculateExVat(price, vatRate) : price;
              
              return (
                <Card key={product.id} className="relative group">
                  <button
                    className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-background/90 flex items-center justify-center hover:bg-destructive hover:text-destructive-foreground transition-colors"
                    onClick={() => removeItem(product.id)}
                  >
                    <X className="h-4 w-4" />
                  </button>
                  
                  <Link to={`/producten/${product.slug}`}>
                    <div className="aspect-square overflow-hidden rounded-t-lg">
                      <img
                        src={product.images[0]}
                        alt={product.name[locale]}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </Link>
                  
                  <CardContent className="p-4">
                    <p className="text-xs text-muted-foreground mb-1">{product.brand}</p>
                    <Link to={`/producten/${product.slug}`}>
                      <h3 className="font-medium line-clamp-2 hover:text-primary transition-colors">
                        {product.name[locale]}
                      </h3>
                    </Link>
                    
                    <div className="mt-3 mb-4">
                      <p className="text-lg font-bold">{formatPrice(displayPrice)}</p>
                      <p className="text-xs text-muted-foreground">
                        {mode === 'b2c' ? t.inclVat : t.exclVat}
                      </p>
                    </div>
                    
                    <Button
                      variant="accent"
                      size="sm"
                      className="w-full"
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock === 'out-of-stock'}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      {t.addToCart}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
