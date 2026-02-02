import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import ProductCard from '@/components/product/ProductCard';
import QuickViewModal from '@/components/product/QuickViewModal';
import { useLanguageStore } from '@/store';
import { useTranslation } from '@/data/translations';
import { searchProducts, categories } from '@/data/mockData';

export const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { locale } = useLanguageStore();
  const t = useTranslation(locale);

  const query = searchParams.get('q') || '';
  const [localQuery, setLocalQuery] = useState(query);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const sortBy = searchParams.get('sort') || 'relevance';

  // Search results
  const results = useMemo(() => {
    let products = searchProducts(query, locale);

    // Sort
    switch (sortBy) {
      case 'price-asc':
        products.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
        break;
      case 'price-desc':
        products.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
        break;
      case 'best-sellers':
        products.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
        break;
      default:
        // relevance
    }

    return products;
  }, [query, locale, sortBy]);

  // Matching categories
  const matchingCategories = query 
    ? categories.filter(c => 
        c.name[locale].toLowerCase().includes(query.toLowerCase()) ||
        c.subcategories?.some(s => s.name[locale].toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams({ q: localQuery, sort: sortBy });
  };

  const handleSortChange = (value) => {
    setSearchParams({ q: query, sort: value });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Search Header */}
      <div className="bg-muted/50 border-b border-border">
        <div className="container-wide py-6">
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder={t.searchPlaceholder}
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              className="pl-12 pr-4 h-12 text-base"
            />
            <Button 
              type="submit" 
              variant="accent" 
              className="absolute right-1 top-1/2 -translate-y-1/2"
            >
              {t.search}
            </Button>
          </form>
        </div>
      </div>

      <div className="container-wide py-6 lg:py-8">
        {query ? (
          <>
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold">
                  {t.searchResults}: &quot;{query}&quot;
                </h1>
                <p className="text-muted-foreground mt-1">
                  {results.length} {locale === 'nl' ? 'resultaten gevonden' : 'résultats trouvés'}
                </p>
              </div>

              {results.length > 0 && (
                <Select value={sortBy} onValueChange={handleSortChange}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder={t.sortBy} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">{t.sorting.relevance}</SelectItem>
                    <SelectItem value="price-asc">{t.sorting.priceLowHigh}</SelectItem>
                    <SelectItem value="price-desc">{t.sorting.priceHighLow}</SelectItem>
                    <SelectItem value="best-sellers">{t.sorting.bestSellers}</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </div>

            {/* Matching Categories */}
            {matchingCategories.length > 0 && (
              <div className="mb-8">
                <h2 className="text-lg font-semibold mb-3">{t.categories}</h2>
                <div className="flex flex-wrap gap-2">
                  {matchingCategories.map((category) => (
                    <Link
                      key={category.id}
                      to={`/collecties/${category.slug}`}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted hover:bg-accent/10 transition-colors"
                    >
                      <span>{category.name[locale]}</span>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Results Grid */}
            {results.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
                {results.map((product) => (
                  <ProductCard 
                    key={product.id}
                    product={product} 
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h2 className="text-xl font-semibold mb-2">{t.noResults}</h2>
                <p className="text-muted-foreground mb-6">{t.noResultsSuggestion}</p>
                
                <div className="flex flex-wrap justify-center gap-2 max-w-md mx-auto">
                  {categories.slice(0, 4).map((category) => (
                    <Link
                      key={category.id}
                      to={`/collecties/${category.slug}`}
                      className="px-4 py-2 rounded-full border border-border hover:border-accent transition-colors"
                    >
                      {category.name[locale]}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          /* No query - show suggestions */
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold mb-4">{t.search}</h1>
            <p className="text-muted-foreground mb-8">
              {locale === 'nl' 
                ? 'Typ een zoekterm om producten te vinden'
                : 'Saisissez un terme de recherche pour trouver des produits'
              }
            </p>

            <div className="mb-8">
              <h2 className="text-lg font-semibold mb-4">
                {locale === 'nl' ? 'Populaire zoekopdrachten' : 'Recherches populaires'}
              </h2>
              <div className="flex flex-wrap justify-center gap-2">
                {['Isolatie', 'Kabels', 'Kranen', 'Cement', 'LED verlichting', 'Schroeven'].map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setLocalQuery(term);
                      setSearchParams({ q: term });
                    }}
                    className="px-4 py-2 rounded-full border border-border hover:border-accent hover:bg-accent/5 transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold mb-4">{t.shopCategories}</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    to={`/collecties/${category.slug}`}
                    className="p-4 rounded-lg border border-border hover:border-accent hover:shadow-md transition-all text-center"
                  >
                    <img 
                      src={category.image} 
                      alt={category.name[locale]}
                      className="w-full aspect-square object-cover rounded-md mb-2"
                    />
                    <span className="text-sm font-medium">{category.name[locale]}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};

export default SearchPage;
