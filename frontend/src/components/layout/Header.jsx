import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ShoppingCart, Heart, Scale, User, Menu, ChevronRight, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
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
import { cn, debounce } from '@/lib/utils';
import MegaMenu from './MegaMenu';
import CartDrawer from './CartDrawer';
import PredictiveSearch from './PredictiveSearch';

export const Header = () => {
  const navigate = useNavigate();
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchInputRef = useRef(null);
  
  const { locale, setLocale } = useLanguageStore();
  const { mode, toggleMode } = usePricingModeStore();
  const { items: cartItems, setIsOpen: setCartOpen, getItemCount } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const { items: compareItems, setIsOpen: setCompareOpen } = useCompareStore();
  const { isOpen: isMobileMenuOpen, setIsOpen: setMobileMenuOpen } = useMobileMenuStore();
  const { query, setQuery, setIsOpen: setSearchDropdownOpen } = useSearchStore();
  
  const t = useTranslation(locale);
  const cartCount = getItemCount();
  
  // Focus search input when opened
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setSearchDropdownOpen(value.length > 0);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/zoeken?q=${encodeURIComponent(query)}`);
      setSearchDropdownOpen(false);
      setIsSearchOpen(false);
    }
  };

  return (
    <>
      {/* Trust Strip */}
      <div className="trust-strip hidden sm:block">
        <div className="container-wide">
          <div className="flex items-center justify-center gap-6 text-xs">
            <span>{t.trustStrip.delivery}</span>
            <span className="text-border">•</span>
            <span>{t.trustStrip.returns}</span>
            <span className="text-border">•</span>
            <span>{t.trustStrip.support}</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="header-sticky">
        <div className="container-wide py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Mobile Menu & Logo */}
            <div className="flex items-center gap-3">
              {/* Mobile Menu Button */}
              <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">{t.menu}</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-full sm:max-w-md p-0">
                  <MobileMenu onClose={() => setMobileMenuOpen(false)} />
                </SheetContent>
              </Sheet>

              {/* Logo */}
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

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              <Button 
                variant="ghost" 
                className="font-medium"
                onMouseEnter={() => setIsMegaMenuOpen(true)}
                onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
              >
                {t.categories}
                <ChevronRight className={cn(
                  "h-4 w-4 transition-transform",
                  isMegaMenuOpen && "rotate-90"
                )} />
              </Button>
            </nav>

            {/* Search Bar */}
            <div className="flex-1 max-w-xl relative hidden md:block">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder={t.searchPlaceholder}
                  value={query}
                  onChange={handleSearchChange}
                  onFocus={() => query && setSearchDropdownOpen(true)}
                  className="w-full h-10 pl-10 pr-4 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </form>
              <PredictiveSearch />
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Mobile Search Toggle */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsSearchOpen(true)}
              >
                <Search className="h-5 w-5" />
              </Button>

              {/* VAT Toggle */}
              <div className="hidden xl:flex items-center">
                <button
                  onClick={toggleMode}
                  className={cn(
                    "vat-toggle text-xs",
                    mode === 'b2b' && "active"
                  )}
                >
                  {mode === 'b2c' ? t.vatToggle.b2c : t.vatToggle.b2b}
                </button>
              </div>

              {/* Language Toggle */}
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setLocale(locale === 'nl' ? 'fr' : 'nl')}
                className="hidden sm:flex"
              >
                <Globe className="h-4 w-4" />
                <span className="sr-only">
                  {locale === 'nl' ? 'FR' : 'NL'}
                </span>
              </Button>

              {/* Account */}
              <Button variant="ghost" size="icon" asChild className="hidden sm:flex">
                <Link to="/account">
                  <User className="h-5 w-5" />
                  <span className="sr-only">{t.account}</span>
                </Link>
              </Button>

              {/* Wishlist */}
              <Button variant="ghost" size="icon" asChild className="relative hidden sm:flex">
                <Link to="/verlanglijst">
                  <Heart className="h-5 w-5" />
                  {wishlistItems.length > 0 && (
                    <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-accent text-[10px] font-bold flex items-center justify-center text-accent-foreground">
                      {wishlistItems.length}
                    </span>
                  )}
                  <span className="sr-only">{t.wishlist}</span>
                </Link>
              </Button>

              {/* Compare */}
              <Button
                variant="ghost"
                size="icon"
                className="relative hidden sm:flex"
                onClick={() => setCompareOpen(true)}
              >
                <Scale className="h-5 w-5" />
                {compareItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-[10px] font-bold flex items-center justify-center text-primary-foreground">
                    {compareItems.length}
                  </span>
                )}
                <span className="sr-only">{t.compare}</span>
              </Button>

              {/* Cart */}
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={() => setCartOpen(true)}
              >
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-[10px] font-bold flex items-center justify-center text-accent-foreground">
                    {cartCount}
                  </span>
                )}
                <span className="sr-only">{t.cart}</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Mega Menu */}
        {isMegaMenuOpen && (
          <MegaMenu 
            isOpen={isMegaMenuOpen} 
            onClose={() => setIsMegaMenuOpen(false)} 
          />
        )}
      </header>

      {/* Mobile Search Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-background md:hidden">
          <div className="p-4">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder={t.searchPlaceholder}
                value={query}
                onChange={handleSearchChange}
                autoFocus
                className="w-full h-12 pl-10 pr-12 rounded-lg border border-input bg-background text-base focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2"
                onClick={() => {
                  setIsSearchOpen(false);
                  setQuery('');
                  setSearchDropdownOpen(false);
                }}
              >
                <X className="h-5 w-5" />
              </Button>
            </form>
            <PredictiveSearch isMobile />
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer />
    </>
  );
};

// Mobile Menu Component
const MobileMenu = ({ onClose }) => {
  const { locale, setLocale } = useLanguageStore();
  const { mode, toggleMode } = usePricingModeStore();
  const t = useTranslation(locale);
  const [expandedCategory, setExpandedCategory] = useState(null);

  return (
    <div className="flex flex-col h-full">
      <SheetHeader className="p-4 border-b">
        <SheetTitle className="text-left">{t.menu}</SheetTitle>
      </SheetHeader>
      
      {/* VAT Toggle for mobile */}
      <div className="p-4 border-b">
        <button
          onClick={toggleMode}
          className="w-full flex items-center justify-between py-2 px-3 rounded-lg bg-muted text-sm font-medium"
        >
          <span>{mode === 'b2c' ? t.vatToggle.b2c : t.vatToggle.b2b}</span>
          <span className="text-xs text-muted-foreground">
            {mode === 'b2c' ? 'Switch to B2B' : 'Switch to B2C'}
          </span>
        </button>
      </div>

      <ScrollArea className="flex-1">
        <nav className="p-4">
          <ul className="space-y-1">
            {categories.map((category) => (
              <li key={category.id}>
                <button
                  className="w-full flex items-center justify-between py-3 px-2 rounded-lg hover:bg-muted text-left font-medium"
                  onClick={() => setExpandedCategory(
                    expandedCategory === category.id ? null : category.id
                  )}
                >
                  <span>{category.name[locale]}</span>
                  <ChevronRight className={cn(
                    "h-4 w-4 transition-transform",
                    expandedCategory === category.id && "rotate-90"
                  )} />
                </button>
                
                {expandedCategory === category.id && category.subcategories && (
                  <ul className="ml-4 mt-1 space-y-1 border-l-2 border-muted pl-4">
                    {category.subcategories.map((sub) => (
                      <li key={sub.id}>
                        <SheetClose asChild>
                          <Link
                            to={`/collecties/${category.slug}/${sub.slug}`}
                            className="block py-2 text-sm text-muted-foreground hover:text-foreground"
                            onClick={onClose}
                          >
                            {sub.name[locale]}
                          </Link>
                        </SheetClose>
                      </li>
                    ))}
                    <li>
                      <SheetClose asChild>
                        <Link
                          to={`/collecties/${category.slug}`}
                          className="block py-2 text-sm font-medium text-accent hover:text-accent-dark"
                          onClick={onClose}
                        >
                          {t.viewAll} →
                        </Link>
                      </SheetClose>
                    </li>
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </ScrollArea>

      {/* Footer actions */}
      <div className="p-4 border-t space-y-2">
        <div className="flex gap-2">
          <Button
            variant={locale === 'nl' ? 'default' : 'outline'}
            size="sm"
            className="flex-1"
            onClick={() => setLocale('nl')}
          >
            Nederlands
          </Button>
          <Button
            variant={locale === 'fr' ? 'default' : 'outline'}
            size="sm"
            className="flex-1"
            onClick={() => setLocale('fr')}
          >
            Français
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Header;
