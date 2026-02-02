import React, { useState, useMemo } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { 
  ChevronRight, 
  SlidersHorizontal, 
  X, 
  Check,
  Grid3X3,
  List
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import ProductCard from '@/components/product/ProductCard';
import QuickViewModal from '@/components/product/QuickViewModal';
import { useLanguageStore } from '@/store';
import { useTranslation } from '@/data/translations';
import { categories, products, brands, getCategoryBySlug } from '@/data/mockData';
import { cn } from '@/lib/utils';

export const CollectionPage = () => {
  const { handle, subHandle } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { locale } = useLanguageStore();
  const t = useTranslation(locale);
  
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Get current category
  const category = getCategoryBySlug(handle);
  const subcategory = category?.subcategories?.find(s => s.slug === subHandle);

  // Filter states
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedStock, setSelectedStock] = useState([]);
  const sortBy = searchParams.get('sort') || 'relevance';

  // Filter products
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Filter by category
    if (category) {
      filtered = filtered.filter(p => p.category === category.id);
    }

    // Filter by subcategory
    if (subcategory) {
      filtered = filtered.filter(p => p.subcategory === subcategory.id);
    }

    // Filter by price
    filtered = filtered.filter(p => {
      const price = p.salePrice || p.price;
      return price >= priceRange[0] && price <= priceRange[1];
    });

    // Filter by brand
    if (selectedBrands.length > 0) {
      filtered = filtered.filter(p => selectedBrands.includes(p.brand));
    }

    // Filter by stock
    if (selectedStock.length > 0) {
      filtered = filtered.filter(p => selectedStock.includes(p.stock));
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
        break;
      case 'price-desc':
        filtered.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
        break;
      case 'best-sellers':
        filtered.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
        break;
      case 'newest':
        // In real app, would sort by date
        break;
      default:
        // relevance - keep default order
    }

    return filtered;
  }, [category, subcategory, priceRange, selectedBrands, selectedStock, sortBy]);

  const toggleBrand = (brand) => {
    setSelectedBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const toggleStock = (stock) => {
    setSelectedStock(prev => 
      prev.includes(stock) 
        ? prev.filter(s => s !== stock)
        : [...prev, stock]
    );
  };

  const clearFilters = () => {
    setPriceRange([0, 2000]);
    setSelectedBrands([]);
    setSelectedStock([]);
  };

  const hasActiveFilters = selectedBrands.length > 0 || selectedStock.length > 0 || priceRange[0] > 0 || priceRange[1] < 2000;

  // Filter sidebar component
  const FilterSidebar = ({ isMobile = false }) => (
    <div className={cn("space-y-6", !isMobile && "filter-sidebar")}>
      {/* Clear filters */}
      {hasActiveFilters && (
        <Button variant="ghost" size="sm" className="w-full justify-start" onClick={clearFilters}>
          <X className="h-4 w-4 mr-2" />
          {t.clearFilters}
        </Button>
      )}

      <Accordion type="multiple" defaultValue={['price', 'brand', 'availability']} className="w-full">
        {/* Price Range */}
        <AccordionItem value="price">
          <AccordionTrigger className="text-sm font-semibold">{t.priceRange}</AccordionTrigger>
          <AccordionContent>
            <div className="pt-2 pb-4 px-1">
              <Slider
                value={priceRange}
                onValueChange={setPriceRange}
                max={2000}
                step={10}
                className="mb-4"
              />
              <div className="flex items-center justify-between text-sm">
                <span>€{priceRange[0]}</span>
                <span>€{priceRange[1]}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Brands */}
        <AccordionItem value="brand">
          <AccordionTrigger className="text-sm font-semibold">{t.brand}</AccordionTrigger>
          <AccordionContent>
            <ScrollArea className="h-48">
              <div className="space-y-2 pr-4">
                {brands.map((brand) => (
                  <label
                    key={brand}
                    className="flex items-center gap-2 cursor-pointer hover:text-foreground transition-colors"
                  >
                    <Checkbox
                      checked={selectedBrands.includes(brand)}
                      onCheckedChange={() => toggleBrand(brand)}
                    />
                    <span className="text-sm">{brand}</span>
                  </label>
                ))}
              </div>
            </ScrollArea>
          </AccordionContent>
        </AccordionItem>

        {/* Availability */}
        <AccordionItem value="availability">
          <AccordionTrigger className="text-sm font-semibold">{t.availability}</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {[
                { id: 'in-stock', label: t.inStock },
                { id: 'low-stock', label: t.lowStock },
                { id: 'out-of-stock', label: t.outOfStock },
              ].map((option) => (
                <label
                  key={option.id}
                  className="flex items-center gap-2 cursor-pointer hover:text-foreground transition-colors"
                >
                  <Checkbox
                    checked={selectedStock.includes(option.id)}
                    onCheckedChange={() => toggleStock(option.id)}
                  />
                  <span className="text-sm">{option.label}</span>
                </label>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-muted/50 border-b border-border">
        <div className="container-wide py-3">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="breadcrumb-item">Home</Link>
            <ChevronRight className="h-3 w-3 text-muted-foreground" />
            <Link to="/collecties" className="breadcrumb-item">{t.categories}</Link>
            {category && (
              <>
                <ChevronRight className="h-3 w-3 text-muted-foreground" />
                <Link to={`/collecties/${category.slug}`} className="breadcrumb-item">
                  {category.name[locale]}
                </Link>
              </>
            )}
            {subcategory && (
              <>
                <ChevronRight className="h-3 w-3 text-muted-foreground" />
                <span className="text-foreground">{subcategory.name[locale]}</span>
              </>
            )}
          </nav>
        </div>
      </div>

      <div className="container-wide py-6 lg:py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <h2 className="text-lg font-semibold mb-4">{t.filters}</h2>
            <FilterSidebar />
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold">
                  {subcategory 
                    ? subcategory.name[locale] 
                    : category 
                      ? category.name[locale] 
                      : t.products
                  }
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                  {filteredProducts.length} {locale === 'nl' ? 'producten' : 'produits'}
                </p>
              </div>

              <div className="flex items-center gap-3">
                {/* Mobile Filter Button */}
                <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="lg:hidden">
                      <SlidersHorizontal className="h-4 w-4 mr-2" />
                      {t.filters}
                      {hasActiveFilters && (
                        <Badge variant="accent" className="ml-2">
                          {selectedBrands.length + selectedStock.length + (priceRange[0] > 0 || priceRange[1] < 2000 ? 1 : 0)}
                        </Badge>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="bottom" className="h-[80vh]">
                    <SheetHeader>
                      <SheetTitle>{t.filters}</SheetTitle>
                    </SheetHeader>
                    <ScrollArea className="h-full py-4">
                      <FilterSidebar isMobile />
                    </ScrollArea>
                    <div className="p-4 border-t">
                      <Button 
                        variant="accent" 
                        className="w-full"
                        onClick={() => setMobileFiltersOpen(false)}
                      >
                        {t.applyFilters} ({filteredProducts.length})
                      </Button>
                    </div>
                  </SheetContent>
                </Sheet>

                {/* Sort */}
                <Select 
                  value={sortBy} 
                  onValueChange={(value) => setSearchParams({ sort: value })}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder={t.sortBy} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">{t.sorting.relevance}</SelectItem>
                    <SelectItem value="price-asc">{t.sorting.priceLowHigh}</SelectItem>
                    <SelectItem value="price-desc">{t.sorting.priceHighLow}</SelectItem>
                    <SelectItem value="best-sellers">{t.sorting.bestSellers}</SelectItem>
                    <SelectItem value="newest">{t.sorting.newest}</SelectItem>
                  </SelectContent>
                </Select>

                {/* View Mode */}
                <div className="hidden sm:flex items-center border rounded-md">
                  <Button
                    variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                    size="icon-sm"
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                    size="icon-sm"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 mb-4">
                {selectedBrands.map((brand) => (
                  <Badge key={brand} variant="secondary" className="gap-1 pr-1">
                    {brand}
                    <button onClick={() => toggleBrand(brand)} className="ml-1 hover:text-destructive">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
                {selectedStock.map((stock) => (
                  <Badge key={stock} variant="secondary" className="gap-1 pr-1">
                    {stock === 'in-stock' ? t.inStock : stock === 'low-stock' ? t.lowStock : t.outOfStock}
                    <button onClick={() => toggleStock(stock)} className="ml-1 hover:text-destructive">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
                {(priceRange[0] > 0 || priceRange[1] < 2000) && (
                  <Badge variant="secondary" className="gap-1 pr-1">
                    €{priceRange[0]} - €{priceRange[1]}
                    <button onClick={() => setPriceRange([0, 2000])} className="ml-1 hover:text-destructive">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
              </div>
            )}

            {/* Subcategories */}
            {category && !subcategory && category.subcategories && (
              <div className="flex flex-wrap gap-2 mb-6">
                {category.subcategories.map((sub) => (
                  <Link
                    key={sub.id}
                    to={`/collecties/${category.slug}/${sub.slug}`}
                    className="px-4 py-2 text-sm rounded-full border border-border hover:border-accent hover:bg-accent/5 transition-colors"
                  >
                    {sub.name[locale]}
                  </Link>
                ))}
              </div>
            )}

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className={cn(
                "grid gap-4 lg:gap-6",
                viewMode === 'grid' 
                  ? "grid-cols-2 md:grid-cols-3 xl:grid-cols-4" 
                  : "grid-cols-1"
              )}>
                {filteredProducts.map((product) => (
                  <ProductCard 
                    key={product.id}
                    product={product} 
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg font-medium mb-2">{t.noResults}</p>
                <p className="text-muted-foreground mb-4">{t.noResultsSuggestion}</p>
                <Button onClick={clearFilters}>{t.clearFilters}</Button>
              </div>
            )}

            {/* Pagination placeholder */}
            {filteredProducts.length > 0 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <Button variant="outline" disabled>
                  {locale === 'nl' ? 'Vorige' : 'Précédent'}
                </Button>
                <Button variant="default">1</Button>
                <Button variant="outline">2</Button>
                <Button variant="outline">3</Button>
                <Button variant="outline">
                  {locale === 'nl' ? 'Volgende' : 'Suivant'}
                </Button>
              </div>
            )}
          </div>
        </div>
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

export default CollectionPage;
