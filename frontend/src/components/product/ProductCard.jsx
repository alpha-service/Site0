import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Scale, Eye, Plus, Check, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  useCartStore, 
  useWishlistStore, 
  useCompareStore, 
  usePricingModeStore,
  useLanguageStore 
} from '@/store';
import { useTranslation } from '@/data/translations';
import { formatPrice, calculateExVat, calculateDiscountPercent, cn } from '@/lib/utils';

export const ProductCard = ({ product, onQuickView }) => {
  const { locale } = useLanguageStore();
  const { mode, vatRate } = usePricingModeStore();
  const { addItem: addToCart, setIsOpen: setCartOpen } = useCartStore();
  const { toggleItem: toggleWishlist, isInWishlist } = useWishlistStore();
  const { toggleItem: toggleCompare, isInCompare, canAddMore } = useCompareStore();
  const t = useTranslation(locale);

  const isWishlisted = isInWishlist(product.id);
  const isComparing = isInCompare(product.id);
  
  const currentPrice = product.salePrice || product.price;
  const originalPrice = product.salePrice ? product.price : null;
  const displayPrice = mode === 'b2b' ? calculateExVat(currentPrice, vatRate) : currentPrice;
  const displayOriginalPrice = originalPrice && mode === 'b2b' 
    ? calculateExVat(originalPrice, vatRate) 
    : originalPrice;
  const discountPercent = calculateDiscountPercent(originalPrice, currentPrice);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setCartOpen(true);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleToggleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isComparing && !canAddMore()) {
      return; // Max reached
    }
    toggleCompare(product);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  };

  const stockLabel = {
    'in-stock': { text: t.inStock, variant: 'in-stock' },
    'low-stock': { text: t.lowStock, variant: 'low-stock' },
    'out-of-stock': { text: t.outOfStock, variant: 'out-of-stock' },
  }[product.stock] || { text: t.inStock, variant: 'in-stock' };

  return (
    <div className="product-card group relative flex flex-col">
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
        {product.isOnSale && discountPercent > 0 && (
          <Badge variant="sale">-{discountPercent}%</Badge>
        )}
        {product.isBestSeller && (
          <Badge variant="accent">
            {locale === 'nl' ? 'Best seller' : 'Meilleure vente'}
          </Badge>
        )}
      </div>

      {/* Action buttons */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="secondary"
          size="icon-sm"
          className={cn(
            "bg-background/90 backdrop-blur-sm shadow-sm",
            isWishlisted && "text-sale"
          )}
          onClick={handleToggleWishlist}
        >
          <Heart className={cn("h-4 w-4", isWishlisted && "fill-current")} />
        </Button>
        <Button
          variant="secondary"
          size="icon-sm"
          className={cn(
            "bg-background/90 backdrop-blur-sm shadow-sm",
            isComparing && "text-primary bg-primary/10"
          )}
          onClick={handleToggleCompare}
          disabled={!isComparing && !canAddMore()}
        >
          {isComparing ? <Check className="h-4 w-4" /> : <Scale className="h-4 w-4" />}
        </Button>
        {onQuickView && (
          <Button
            variant="secondary"
            size="icon-sm"
            className="bg-background/90 backdrop-blur-sm shadow-sm"
            onClick={handleQuickView}
          >
            <Eye className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Image */}
      <Link to={`/producten/${product.slug}`} className="relative aspect-square overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name[locale]}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        {/* Brand */}
        <p className="text-xs text-muted-foreground mb-1">{product.brand}</p>

        {/* Title */}
        <Link to={`/producten/${product.slug}`}>
          <h3 className="font-medium text-sm leading-snug line-clamp-2 hover:text-primary transition-colors mb-2">
            {product.name[locale]}
          </h3>
        </Link>

        {/* Key spec if available */}
        {product.specs && Object.entries(product.specs).slice(0, 1).map(([key, value]) => (
          <p key={key} className="text-xs text-muted-foreground mb-2">
            {typeof value === 'object' ? value[locale] : value}
          </p>
        ))}

        {/* Price & Stock - pushed to bottom */}
        <div className="mt-auto">
          {/* Price */}
          <div className="mb-2">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-foreground">
                {formatPrice(displayPrice)}
              </span>
              {displayOriginalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(displayOriginalPrice)}
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              {mode === 'b2c' ? t.inclVat : t.exclVat}
            </p>
          </div>

          {/* Stock & Delivery */}
          <div className="flex items-center gap-2 mb-3">
            <Badge variant={stockLabel.variant} className="text-xs">
              <Package className="h-3 w-3 mr-1" />
              {stockLabel.text}
            </Badge>
          </div>

          {/* Quick Add Button */}
          {product.stock !== 'out-of-stock' && (
            <Button
              variant="quick-add"
              size="sm"
              className="w-full"
              onClick={handleQuickAdd}
            >
              <Plus className="h-4 w-4" />
              {t.quickAdd}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
