import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLanguageStore } from '@/store';
import { useTranslation } from '@/data/translations';
import { categories, promotions } from '@/data/mockData';
import { cn } from '@/lib/utils';

export const MegaMenu = ({ isOpen, onClose }) => {
  const { locale } = useLanguageStore();
  const t = useTranslation(locale);
  const [activeCategory, setActiveCategory] = React.useState(categories[0]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/20 z-40"
        onClick={onClose}
      />
      
      {/* Menu Panel */}
      <div 
        className="mega-menu-panel z-50 animate-fade-in"
        onMouseLeave={onClose}
      >
        <div className="container-wide py-6">
          <div className="grid grid-cols-12 gap-8">
            {/* Category List - Left Column */}
            <div className="col-span-3 border-r border-border pr-6">
              <nav>
                <ul className="space-y-1">
                  {categories.map((category) => (
                    <li key={category.id}>
                      <button
                        className={cn(
                          "w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-left transition-colors",
                          activeCategory?.id === category.id
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-muted"
                        )}
                        onMouseEnter={() => setActiveCategory(category)}
                        onClick={() => {
                          onClose();
                        }}
                      >
                        <span className="font-medium">{category.name[locale]}</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Subcategories - Middle Column */}
            <div className="col-span-5">
              {activeCategory && (
                <div className="animate-fade-in">
                  <h3 className="font-semibold text-lg mb-4">
                    {activeCategory.name[locale]}
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                    {activeCategory.subcategories?.map((sub) => (
                      <Link
                        key={sub.id}
                        to={`/collecties/${activeCategory.slug}/${sub.slug}`}
                        className="py-2 text-muted-foreground hover:text-foreground hover:underline transition-colors"
                        onClick={onClose}
                      >
                        {sub.name[locale]}
                      </Link>
                    ))}
                  </div>

                  <Link
                    to={`/collecties/${activeCategory.slug}`}
                    className="inline-flex items-center gap-1 mt-6 text-accent font-medium hover:text-accent-dark"
                    onClick={onClose}
                  >
                    {t.viewAll} {activeCategory.name[locale].toLowerCase()}
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>

            {/* Featured/Promo - Right Column */}
            <div className="col-span-4">
              {activeCategory && (
                <Link 
                  to={`/collecties/${activeCategory.slug}`}
                  className="block relative rounded-lg overflow-hidden group"
                  onClick={onClose}
                >
                  <img
                    src={activeCategory.image}
                    alt={activeCategory.name[locale]}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-4 text-white">
                    <h4 className="font-semibold text-lg">
                      {activeCategory.name[locale]}
                    </h4>
                    <p className="text-sm text-white/80">
                      {t.viewAll} →
                    </p>
                  </div>
                </Link>
              )}

              {/* Quick Links */}
              <div className="mt-4 p-4 bg-muted rounded-lg">
                <h4 className="font-medium text-sm mb-2">
                  {locale === 'nl' ? 'Populair' : 'Populaire'}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {['Isolatie', 'Kabels', 'Kranen', 'Schroeven'].map((item) => (
                    <Link
                      key={item}
                      to={`/zoeken?q=${item}`}
                      className="px-3 py-1 text-xs bg-background rounded-full border border-border hover:border-primary transition-colors"
                      onClick={onClose}
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MegaMenu;
