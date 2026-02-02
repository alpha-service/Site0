import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ShoppingCart, Heart, Scale, User, Menu, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { 
  useCartStore, 
  useWishlistStore, 
  useCompareStore, 
  usePricingModeStore,
  useLanguageStore
} from '@/store';
import { useTranslation } from '@/data/translations';
import { searchProducts } from '@/data/mockData';
import { formatPrice } from '@/lib/utils';
import CartDrawer from './CartDrawer';
import MobileMenu from './MobileMenu';

export const Header = () => {
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  
  const { locale, setLocale } = useLanguageStore();
  const { mode, toggleMode } = usePricingModeStore();
  const { getItemCount, setIsOpen: setCartOpen } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const { items: compareItems, setIsOpen: setCompareOpen } = useCompareStore();
  
  const t = useTranslation(locale);
  const cartCount = getItemCount();
  
  const results = searchQuery.length > 1 ? searchProducts(searchQuery, locale).slice(0, 5) : [];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate('/zoeken?q=' + encodeURIComponent(searchQuery));
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  return (
    <React.Fragment>
      {/* Trust Strip - Professional */}
      <div className="header-trust-strip">
        <div className="container-wide">
          <div className="flex items-center justify-between py-1">
            <div className="flex items-center gap-6 text-xs font-medium">
              <span>{locale === 'nl' ? 'Snelle levering in België' : 'Livraison rapide en Belgique'}</span>
              <span className="hidden sm:inline opacity-60">|</span>
              <span className="hidden sm:inline">{locale === 'nl' ? '14 dagen retour' : 'Retour 14 jours'}</span>
            </div>
            <div className="flex items-center gap-4">
              {/* Language Toggle */}
              <button 
                onClick={() => setLocale(locale === 'nl' ? 'fr' : 'nl')}
                className="text-xs font-semibold uppercase tracking-wider opacity-80 hover:opacity-100 transition-opacity"
              >
                {locale === 'nl' ? 'FR' : 'NL'}
              </button>
              {/* B2B/B2C Toggle */}
              <button
                onClick={toggleMode}
                className="text-xs font-semibold uppercase tracking-wider opacity-80 hover:opacity-100 transition-opacity"
              >
                {mode === 'b2c' ? 'B2B' : 'B2C'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="header-main">
        <div className="container-wide py-4">
          <div className="flex items-center justify-between gap-6">
            {/* Left: Menu + Logo */}
            <div className="flex items-center gap-4">
              <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-full sm:max-w-md p-0">
                  <MobileMenu onClose={() => setMenuOpen(false)} />
                </SheetContent>
              </Sheet>

              <Link to="/" className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-extrabold text-xl tracking-tighter">A</span>
                </div>
                <div className="hidden sm:block">
                  <span className="text-lg font-extrabold text-primary tracking-tight">ALPHA&CO</span>
                  <span className="block text-xs text-muted-foreground font-semibold uppercase tracking-wider -mt-0.5">Bouwmaterialen</span>
                </div>
              </Link>
            </div>

            {/* Center: Search */}
            <div className="flex-1 max-w-xl hidden md:block relative">
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder={locale === 'nl' ? 'Zoek producten, merken, artikelnummers...' : 'Rechercher produits, marques...'}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-11 pl-11 pr-4 border-2 border-border bg-background text-sm font-medium focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
              </form>
              {results.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-card border-2 border-border shadow-lg z-50">
                  {results.map((product) => (
                    <button
                      key={product.id}
                      className="w-full flex items-center gap-3 p-3 hover:bg-secondary text-left border-b border-border last:border-0"
                      onClick={() => { navigate('/producten/' + product.slug); setSearchQuery(''); }}
                    >
                      <img src={product.images[0]} alt="" className="w-12 h-12 object-cover bg-muted" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{product.name[locale]}</p>
                        <p className="text-xs text-muted-foreground font-mono">{product.sku}</p>
                      </div>
                      <span className="text-sm font-bold text-accent">{formatPrice(product.salePrice || product.price)}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSearchOpen(true)}>
                <Search className="h-5 w-5" />
              </Button>

              <Button variant="ghost" size="icon" asChild className="hidden sm:flex">
                <Link to="/account"><User className="h-5 w-5" /></Link>
              </Button>

              <Button variant="ghost" size="icon" asChild className="hidden sm:flex relative">
                <Link to="/verlanglijst">
                  <Heart className="h-5 w-5" />
                  {wishlistItems.length > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">
                      {wishlistItems.length}
                    </span>
                  )}
                </Link>
              </Button>

              <Button variant="ghost" size="icon" className="hidden sm:flex relative" onClick={() => setCompareOpen(true)}>
                <Scale className="h-5 w-5" />
                {compareItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                    {compareItems.length}
                  </span>
                )}
              </Button>

              <Button variant="ghost" size="icon" className="relative" onClick={() => setCartOpen(true)}>
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-background md:hidden p-4">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={locale === 'nl' ? 'Zoek producten...' : 'Rechercher...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="w-full h-12 pl-11 pr-12 border-2 border-border bg-background text-base font-medium focus:outline-none focus:border-accent"
            />
            <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2" onClick={() => { setSearchOpen(false); setSearchQuery(''); }}>
              <X className="h-5 w-5" />
            </Button>
          </form>
          {results.length > 0 && (
            <div className="mt-4 border-2 border-border bg-card">
              {results.map((product) => (
                <button
                  key={product.id}
                  className="w-full flex items-center gap-3 p-3 hover:bg-secondary text-left border-b border-border last:border-0"
                  onClick={() => { navigate('/producten/' + product.slug); setSearchOpen(false); setSearchQuery(''); }}
                >
                  <img src={product.images[0]} alt="" className="w-12 h-12 object-cover bg-muted" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{product.name[locale]}</p>
                    <p className="text-xs text-muted-foreground">{product.brand}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <CartDrawer />
    </React.Fragment>
  );
};

export default Header;
