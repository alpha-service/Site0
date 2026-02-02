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
    if (!isComparing && !canAddMore()) return;
    toggleCompare(product);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  };

  const stockConfig = {
    'in-stock': { text: t.inStock, badgeClass: 'badge-stock badge-stock-in' },
    'low-stock': { text: t.lowStock, badgeClass: 'badge-stock badge-stock-low' },
    'out-of-stock': { text: t.outOfStock, badgeClass: 'badge-stock badge-stock-out' },
  }[product.stock] || { text: t.inStock, badgeClass: 'badge-stock badge-stock-in' };

  return (
    <article className="product-card group">
      {/* Image Container */}
      <div className="product-card-image">
        {/* Badges - Top Left */}
        <div className="product-card-badges">
          {product.isOnSale && discountPercent > 0 && (
            <span className="badge-sale">-{discountPercent}%</span>
          )}
          {product.isBestSeller && (
            <span className="badge-bestseller">
              {locale === 'nl' ? 'TOP' : 'TOP'}
            </span>
          )}
        </div>

        {/* Quick Actions - Top Right */}
        <div className="product-card-actions">
          <button
            onClick={handleToggleWishlist}
            className={cn(
              "w-8 h-8 flex items-center justify-center bg-white border border-border transition-colors",
              isWishlisted ? "text-sale border-sale" : "text-muted-foreground hover:text-foreground hover:border-foreground"
            )}
          >
            <Heart className={cn("h-4 w-4", isWishlisted && "fill-current")} />
          </button>
          <button
            onClick={handleToggleCompare}
            disabled={!isComparing && !canAddMore()}
            className={cn(
              "w-8 h-8 flex items-center justify-center bg-white border border-border transition-colors",
              isComparing ? "text-accent border-accent" : "text-muted-foreground hover:text-foreground hover:border-foreground",
              !isComparing && !canAddMore() && "opacity-50 cursor-not-allowed"
            )}
          >
            {isComparing ? <Check className="h-4 w-4" /> : <Scale className="h-4 w-4" />}
          </button>
          {onQuickView && (
            <button
              onClick={handleQuickView}
              className="w-8 h-8 flex items-center justify-center bg-white border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
            >
              <Eye className="h-4 w-4" />
            </button>
          )}
        </div>

        <Link to={`/producten/${product.slug}`}>
          <img
            src={product.images[0]}
            alt={product.name[locale]}
            loading="lazy"
          />
        </Link>
      </div>

      {/* Content */}
      <div className="product-card-content">
        {/* Brand */}
        <span className="product-card-brand">{product.brand}</span>

        {/* Title */}
        <Link to={`/producten/${product.slug}`}>
          <h3 className="product-card-title">
            {product.name[locale]}
          </h3>
        </Link>

        {/* SKU - Technical */}
        <span className="product-card-meta">{product.sku}</span>

        {/* Price Block with Accent Line */}
        <div className="product-card-price">
          <div className="price-block">
            <div className="flex items-baseline flex-wrap">
              <span className="price-current text-xl">
                {formatPrice(displayPrice)}
              </span>
              {displayOriginalPrice && (
                <span className="price-compare">
                  {formatPrice(displayOriginalPrice)}
                </span>
              )}
            </div>
            <span className="price-vat">
              {mode === 'b2c' ? t.inclVat : t.exclVat}
            </span>
          </div>
        </div>

        {/* Stock Status */}
        <div className="flex items-center gap-2 mt-3">
          <span className={stockConfig.badgeClass}>
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            {stockConfig.text}
          </span>
        </div>
      </div>

      {/* Action Zone Footer */}
      {product.stock !== 'out-of-stock' && (
        <div className="product-card-footer">
          <Button
            variant="quick-add"
            size="sm"
            className="w-full h-9"
            onClick={handleQuickAdd}
          >
            <Plus className="h-3.5 w-3.5" />
            {t.quickAdd}
          </Button>
        </div>
      )}
    </article>
  );
};

export default ProductCard;
