import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ShoppingCart, Heart, Scale, User, Menu, ChevronRight, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { 
  useCartStore, 
  useWishlistStore, 
  useCompareStore, 
  usePricingModeStore,
  useLanguageStore,
  useSearchStore,
  useMobileMenuStore 
} from '@/store';
import { useTranslation } from '@/data/translations';
import { categories, searchProducts } from '@/data/mockData';
import { cn } from '@/lib/utils';
import CartDrawer from './CartDrawer';

// Predictive search results
const SearchResults = ({ query, locale, onClose }) => {
  const navigate = useNavigate();
  const results = query.length > 1 ? searchProducts(query, locale).slice(0, 5) : [];
  
  if (query.length < 2) return null;
  
  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-background border border-border rounded-lg shadow-lg z-50 overflow-hidden">
      {results.length > 0 ? (
        <div className="p-2">
          {results.map((product) => (
            <button
              key={product.id}
              className="w-full flex items-center gap-3 p-2 rounded-md hover:bg-muted text-left"
              onClick={() => {
                navigate(`/producten/${product.slug}`);
                onClose();
              }}
            >
              <img src={product.images[0]} alt="" className="w-10 h-10 object-cover rounded" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{product.name[locale]}</p>
                <p className="text-xs text-muted-foreground">{product.brand}</p>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <p className="p-4 text-sm text-muted-foreground text-center">
          {locale === 'nl' ? 'Geen resultaten' : 'Aucun résultat'}
        </p>
      )}
    </div>
  );
};

// Mobile menu content
const MobileMenuContent = ({ onClose }) => {
  const { locale, setLocale } = useLanguageStore();
  const { mode, toggleMode } = usePricingModeStore();
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <h2 className="font-semibold">Menu</h2>
      </div>
      
      <div className="p-4 border-b">
        <button
          onClick={toggleMode}
          className="w-full p-3 rounded-lg bg-muted text-sm text-left"
        >
          {mode === 'b2c' 
            ? (locale === 'nl' ? 'Particulier (incl. btw)' : 'Particulier (TVA incl.)') 
            : (locale === 'nl' ? 'Professional (excl. btw)' : 'Professionnel (hors TVA)')
          }
        </button>
      </div>
      
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {categories.map((cat) => (
            <li key={cat.id}>
              <button
                className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-muted"
                onClick={() => setExpanded(expanded === cat.id ? null : cat.id)}
              >
                <span className="font-medium">{cat.name[locale]}</span>
                <ChevronRight className={cn("h-4 w-4 transition-transform", expanded === cat.id && "rotate-90")} />
              </button>
              {expanded === cat.id && cat.subcategories && (
                <ul className="ml-4 border-l pl-4 mt-1 space-y-1">
                  {cat.subcategories.map((sub) => (
                    <li key={sub.id}>
                      <Link
                        to={`/collecties/${cat.slug}/${sub.slug}`}
                        className="block p-2 text-sm text-muted-foreground hover:text-foreground"
                        onClick={onClose}
                      >
                        {sub.name[locale]}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t flex gap-2">
        <Button variant={locale === 'nl' ? 'default' : 'outline'} size="sm" className="flex-1" onClick={() => setLocale('nl')}>NL</Button>
        <Button variant={locale === 'fr' ? 'default' : 'outline'} size="sm" className="flex-1" onClick={() => setLocale('fr')}>FR</Button>
      </div>
    </div>
  );
};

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

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/zoeken?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  return (
    <>
      {/* Trust strip */}
      <div className="bg-muted py-2 text-xs text-center text-muted-foreground hidden sm:block">
        <span>{locale === 'nl' ? 'Snelle levering in België' : 'Livraison rapide en Belgique'}</span>
        <span className="mx-3">•</span>
        <span>{locale === 'nl' ? '14 dagen retour' : 'Retour 14 jours'}</span>
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-50 bg-background border-b">
        <div className="container-wide py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Left: Menu + Logo */}
            <div className="flex items-center gap-3">
              <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-full sm:max-w-md p-0">
                  <MobileMenuContent onClose={() => setMenuOpen(false)} />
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

            {/* Center: Search */}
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
              {searchQuery && (
                <SearchResults 
                  query={searchQuery} 
                  locale={locale} 
                  onClose={() => setSearchQuery('')} 
                />
              )}
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSearchOpen(true)}>
                <Search className="h-5 w-5" />
              </Button>

              <button
                onClick={toggleMode}
                className="hidden xl:flex items-center px-3 py-1.5 rounded-full border text-xs font-medium hover:bg-muted"
              >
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
                    <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-accent text-[10px] font-bold flex items-center justify-center text-accent-foreground">
                      {wishlistItems.length}
                    </span>
                  )}
                </Link>
              </Button>

              <Button variant="ghost" size="icon" className="hidden sm:flex relative" onClick={() => setCompareOpen(true)}>
                <Scale className="h-5 w-5" />
                {compareItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-[10px] font-bold flex items-center justify-center text-primary-foreground">
                    {compareItems.length}
                  </span>
                )}
              </Button>

              <Button variant="ghost" size="icon" className="relative" onClick={() => setCartOpen(true)}>
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-[10px] font-bold flex items-center justify-center text-accent-foreground">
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
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={locale === 'nl' ? 'Zoek producten...' : 'Rechercher...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="w-full h-12 pl-10 pr-12 rounded-lg border border-input bg-background text-base focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 -translate-y-1/2"
              onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
            >
              <X className="h-5 w-5" />
            </Button>
          </form>
          {searchQuery && (
            <SearchResults 
              query={searchQuery} 
              locale={locale} 
              onClose={() => { setSearchOpen(false); setSearchQuery(''); }} 
            />
          )}
        </div>
      )}

      <CartDrawer />
    </>
  );
};

export default Header;
