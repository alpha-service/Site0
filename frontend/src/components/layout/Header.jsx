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
      <div className="bg-muted py-2 text-xs text-center text-muted-foreground hidden sm:block">
        <span>{locale === 'nl' ? 'Snelle levering in België' : 'Livraison rapide en Belgique'}</span>
        <span className="mx-3">•</span>
        <span>{locale === 'nl' ? '14 dagen retour' : 'Retour 14 jours'}</span>
      </div>

      <header className="sticky top-0 z-50 bg-background border-b">
        <div className="container-wide py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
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

              <Link to="/" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">A</span>
                </div>
                <div className="hidden sm:block">
                  <span className="text-lg font-bold text-primary">Alpha&Co</span>
                  <span className="block text-xs text-muted-foreground -mt-0.5">Bouwmaterialen</span>
                </div>
              </Link>
            </div>

            <div className="flex-1 max-w-xl hidden md:block relative">
              <form onSubmit={handleSearch}>
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder={locale === 'nl' ? 'Zoek producten...' : 'Rechercher...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-10 pl-10 pr-4 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </form>
              {results.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-background border border-border rounded-lg shadow-lg z-50 p-2">
                  {results.map((product) => (
                    <button
                      key={product.id}
                      className="w-full flex items-center gap-3 p-2 rounded-md hover:bg-muted text-left"
                      onClick={() => { navigate('/producten/' + product.slug); setSearchQuery(''); }}
                    >
                      <img src={product.images[0]} alt="" className="w-10 h-10 object-cover rounded" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{product.name[locale]}</p>
                        <p className="text-xs text-muted-foreground">{product.brand}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-1 sm:gap-2">
              <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSearchOpen(true)}>
                <Search className="h-5 w-5" />
              </Button>

              <button onClick={toggleMode} className="hidden xl:flex items-center px-3 py-1.5 rounded-full border text-xs font-medium hover:bg-muted">
                {mode === 'b2c' ? 'B2C' : 'B2B'}
              </button>

              <Button variant="ghost" size="icon" onClick={() => setLocale(locale === 'nl' ? 'fr' : 'nl')} className="hidden sm:flex">
                <Globe className="h-4 w-4" />
              </Button>

              <Button variant="ghost" size="icon" asChild className="hidden sm:flex">
                <Link to="/account"><User className="h-5 w-5" /></Link>
              </Button>

              <Button variant="ghost" size="icon" asChild className="hidden sm:flex relative">
                <Link to="/verlanglijst">
                  <Heart className="h-5 w-5" />
                  {wishlistItems.length > 0 && (
                    <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-accent text-[10px] font-bold flex items-center justify-center text-accent-foreground">{wishlistItems.length}</span>
                  )}
                </Link>
              </Button>

              <Button variant="ghost" size="icon" className="hidden sm:flex relative" onClick={() => setCompareOpen(true)}>
                <Scale className="h-5 w-5" />
                {compareItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-[10px] font-bold flex items-center justify-center text-primary-foreground">{compareItems.length}</span>
                )}
              </Button>

              <Button variant="ghost" size="icon" className="relative" onClick={() => setCartOpen(true)}>
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-[10px] font-bold flex items-center justify-center text-accent-foreground">{cartCount}</span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-background md:hidden p-4">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={locale === 'nl' ? 'Zoek producten...' : 'Rechercher...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="w-full h-12 pl-10 pr-12 rounded-lg border border-input bg-background text-base focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2" onClick={() => { setSearchOpen(false); setSearchQuery(''); }}>
              <X className="h-5 w-5" />
            </Button>
          </form>
        </div>
      )}

      <CartDrawer />
    </React.Fragment>
  );
};

export default Header;
