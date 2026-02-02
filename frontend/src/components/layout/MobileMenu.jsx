import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguageStore, usePricingModeStore } from '@/store';
import { categories } from '@/data/mockData';

export const MobileMenu = ({ onClose }) => {
  const { locale, setLocale } = useLanguageStore();
  const { mode, toggleMode } = usePricingModeStore();
  const [expanded, setExpanded] = useState(null);

  const toggleExpand = (id) => {
    setExpanded(expanded === id ? null : id);
  };

  const isExpanded = (id) => expanded === id;

  const vatLabel = mode === 'b2c' 
    ? (locale === 'nl' ? 'Particulier (incl. btw)' : 'Particulier (TVA incl.)') 
    : (locale === 'nl' ? 'Professional (excl. btw)' : 'Professionnel (hors TVA)');

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <h2 className="font-semibold">Menu</h2>
      </div>
      
      <div className="p-4 border-b">
        <button onClick={toggleMode} className="w-full p-3 rounded-lg bg-muted text-sm text-left">
          {vatLabel}
        </button>
      </div>
      
      <nav className="flex-1 overflow-y-auto p-4">
        <CategoryList 
          categories={categories} 
          locale={locale} 
          expanded={expanded}
          onToggle={toggleExpand}
          onClose={onClose}
        />
      </nav>
      
      <div className="p-4 border-t flex gap-2">
        <Button 
          variant={locale === 'nl' ? 'default' : 'outline'} 
          size="sm" 
          className="flex-1" 
          onClick={() => setLocale('nl')}
        >
          NL
        </Button>
        <Button 
          variant={locale === 'fr' ? 'default' : 'outline'} 
          size="sm" 
          className="flex-1" 
          onClick={() => setLocale('fr')}
        >
          FR
        </Button>
      </div>
    </div>
  );
};

const CategoryList = ({ categories, locale, expanded, onToggle, onClose }) => {
  return (
    <ul className="space-y-1">
      {categories.map((cat) => (
        <CategoryItem 
          key={cat.id}
          category={cat}
          locale={locale}
          isExpanded={expanded === cat.id}
          onToggle={() => onToggle(cat.id)}
          onClose={onClose}
        />
      ))}
    </ul>
  );
};

const CategoryItem = ({ category, locale, isExpanded, onToggle, onClose }) => {
  const chevronClass = isExpanded 
    ? "h-4 w-4 transition-transform rotate-90" 
    : "h-4 w-4 transition-transform";

  return (
    <li>
      <button
        className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-muted"
        onClick={onToggle}
      >
        <span className="font-medium">{category.name[locale]}</span>
        <ChevronRight className={chevronClass} />
      </button>
      {isExpanded && category.subcategories && (
        <SubcategoryList 
          subcategories={category.subcategories}
          categorySlug={category.slug}
          locale={locale}
          onClose={onClose}
        />
      )}
    </li>
  );
};

const SubcategoryList = ({ subcategories, categorySlug, locale, onClose }) => {
  return (
    <ul className="ml-4 border-l pl-4 mt-1 space-y-1">
      {subcategories.map((sub) => (
        <SubcategoryItem 
          key={sub.id}
          subcategory={sub}
          categorySlug={categorySlug}
          locale={locale}
          onClose={onClose}
        />
      ))}
    </ul>
  );
};

const SubcategoryItem = ({ subcategory, categorySlug, locale, onClose }) => {
  const href = '/collecties/' + categorySlug + '/' + subcategory.slug;
  
  return (
    <li>
      <Link
        to={href}
        className="block p-2 text-sm text-muted-foreground hover:text-foreground"
        onClick={onClose}
      >
        {subcategory.name[locale]}
      </Link>
    </li>
  );
};

export default MobileMenu;
