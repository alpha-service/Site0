import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { useSearchStore, useLanguageStore } from '@/store';
import { useTranslation } from '@/data/translations';
import { searchProducts, categories } from '@/data/mockData';
import { cn, formatPrice } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

export const PredictiveSearch = ({ isMobile = false }) => {
  const { query, isOpen, setIsOpen, setQuery } = useSearchStore();
  const { locale } = useLanguageStore();
  const t = useTranslation(locale);
  const navigate = useNavigate();

  const results = query.length > 1 ? searchProducts(query, locale).slice(0, 6) : [];
  const matchingCategories = query.length > 1 
    ? categories.filter(c => 
        c.name[locale].toLowerCase().includes(query.toLowerCase())
      ).slice(0, 3)
    : [];

  if (!isOpen || query.length < 2) return null;

  const handleProductClick = (slug) => {
    navigate(`/producten/${slug}`);
    setIsOpen(false);
    setQuery('');
  };

  const handleViewAllClick = () => {
    navigate(`/zoeken?q=${encodeURIComponent(query)}`);
    setIsOpen(false);
    setQuery('');
  };

  return (
    <div className={cn(
      "absolute top-full left-0 right-0 mt-2 bg-background border border-border rounded-lg shadow-lg z-50 overflow-hidden animate-fade-in",
      isMobile && "relative mt-4 border-0 shadow-none"
    )}>
      <ScrollArea className={cn("max-h-[400px]", isMobile && "max-h-[calc(100vh-150px)]")}>
        {/* Categories */}
        {matchingCategories.length > 0 && (
          <div className="p-3 border-b border-border">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
              {t.categories}
            </h4>
            <div className="space-y-1">
              {matchingCategories.map((category) => (
                <Link
                  key={category.id}
                  to={`/collecties/${category.slug}`}
                  className="flex items-center gap-2 py-2 px-2 rounded-md hover:bg-muted transition-colors"
                  onClick={() => {
                    setIsOpen(false);
                    setQuery('');
                  }}
                >
                  <Search className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{category.name[locale]}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Products */}
        {results.length > 0 && (
          <div className="p-3">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
              {t.products}
            </h4>
            <div className="space-y-1">
              {results.map((product) => (
                <button
                  key={product.id}
                  className="w-full flex items-center gap-3 py-2 px-2 rounded-md hover:bg-muted transition-colors text-left"
                  onClick={() => handleProductClick(product.slug)}
                >
                  <img
                    src={product.images[0]}
                    alt={product.name[locale]}
                    className="w-12 h-12 object-cover rounded-md bg-muted"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {product.name[locale]}
                    </p>
                    <p className="text-sm text-accent font-semibold">
                      {formatPrice(product.salePrice || product.price)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* No results */}
        {results.length === 0 && matchingCategories.length === 0 && query.length >= 2 && (
          <div className="p-6 text-center">
            <p className="text-muted-foreground">{t.noResults}</p>
            <p className="text-sm text-muted-foreground mt-1">{t.noResultsSuggestion}</p>
          </div>
        )}

        {/* View all results */}
        {(results.length > 0 || matchingCategories.length > 0) && (
          <div className="p-3 border-t border-border bg-muted/50">
            <button
              onClick={handleViewAllClick}
              className="w-full flex items-center justify-center gap-2 py-2 text-sm font-medium text-accent hover:text-accent-dark transition-colors"
            >
              {t.viewAllResults}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </ScrollArea>
    </div>
  );
};

export default PredictiveSearch;
