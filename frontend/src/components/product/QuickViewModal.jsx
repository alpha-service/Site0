import React, { useState } from 'react';
import { X, Minus, Plus, Heart, Scale, Truck, RotateCcw, ShieldCheck } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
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

export const QuickViewModal = ({ product, isOpen, onClose }) => {
  const { locale } = useLanguageStore();
  const { mode, vatRate } = usePricingModeStore();
  const { addItem: addToCart, setIsOpen: setCartOpen } = useCartStore();
  const { toggleItem: toggleWishlist, isInWishlist } = useWishlistStore();
  const { toggleItem: toggleCompare, isInCompare, canAddMore } = useCompareStore();
  const t = useTranslation(locale);

  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(product?.variants?.[0] || null);

  if (!product) return null;

  const isWishlisted = isInWishlist(product.id);
  const isComparing = isInCompare(product.id);

  const currentPrice = selectedVariant?.price || product.salePrice || product.price;
  const originalPrice = product.salePrice ? product.price : null;
  const displayPrice = mode === 'b2b' ? calculateExVat(currentPrice, vatRate) : currentPrice;
  const displayOriginalPrice = originalPrice && mode === 'b2b' 
    ? calculateExVat(originalPrice, vatRate) 
    : originalPrice;
  const discountPercent = calculateDiscountPercent(originalPrice, product.salePrice);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant);
    setCartOpen(true);
    onClose();
  };

  const stockLabel = {
    'in-stock': { text: t.inStock, variant: 'in-stock', color: 'text-success' },
    'low-stock': { text: t.lowStock, variant: 'low-stock', color: 'text-warning' },
    'out-of-stock': { text: t.outOfStock, variant: 'out-of-stock', color: 'text-destructive' },
  }[product.stock];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-square bg-muted">
            <img
              src={product.images[0]}
              alt={product.name[locale]}
              className="w-full h-full object-cover"
            />
            {product.isOnSale && discountPercent > 0 && (
              <Badge variant="sale" className="absolute top-4 left-4">
                -{discountPercent}%
              </Badge>
            )}
          </div>

          {/* Content */}
          <div className="p-6 flex flex-col">
            <DialogHeader className="text-left mb-4">
              <p className="text-sm text-muted-foreground">{product.brand}</p>
              <DialogTitle className="text-xl font-semibold leading-tight">
                {product.name[locale]}
              </DialogTitle>
              <p className="text-xs text-muted-foreground">SKU: {product.sku}</p>
            </DialogHeader>

            {/* Price */}
            <div className="mb-4">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold">
                  {formatPrice(displayPrice)}
                </span>
                {displayOriginalPrice && (
                  <span className="text-lg text-muted-foreground line-through">
                    {formatPrice(displayOriginalPrice)}
                  </span>
                )}
                {discountPercent > 0 && (
                  <Badge variant="sale">-{discountPercent}%</Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {mode === 'b2c' ? t.inclVat : t.exclVat}
              </p>
            </div>

            {/* Stock */}
            <div className={cn("flex items-center gap-2 mb-4", stockLabel.color)}>
              <span className="w-2 h-2 rounded-full bg-current" />
              <span className="text-sm font-medium">{stockLabel.text}</span>
            </div>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div className="mb-4">
                <label className="text-sm font-medium mb-2 block">{t.selectVariant}</label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      className={cn(
                        "px-3 py-1.5 text-sm border rounded-md transition-colors",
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

            {/* Quantity */}
            <div className="mb-4">
              <label className="text-sm font-medium mb-2 block">{t.quantity}</label>
              <div className="flex items-center gap-2">
                <div className="flex items-center border rounded-md">
                  <button
                    className="p-2 hover:bg-muted transition-colors"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-4 font-medium">{quantity}</span>
                  <button
                    className="p-2 hover:bg-muted transition-colors"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Truck className="h-3.5 w-3.5" />
                {t.deliveryTime}
              </span>
              <span className="flex items-center gap-1">
                <RotateCcw className="h-3.5 w-3.5" />
                {t.trustStrip.returns}
              </span>
            </div>

            {/* Actions */}
            <div className="flex gap-2 mt-auto">
              <Button
                variant="accent"
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={product.stock === 'out-of-stock'}
              >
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

            {/* Secure checkout */}
            <p className="flex items-center justify-center gap-1 mt-4 text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5" />
              {t.secureCheckout} • {t.noHiddenCosts}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default QuickViewModal;
