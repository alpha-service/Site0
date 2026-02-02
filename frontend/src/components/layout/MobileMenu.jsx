import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SheetClose } from '@/components/ui/sheet';
import { useLanguageStore, usePricingModeStore } from '@/store';
import { categories } from '@/data/mockData';
import { cn } from '@/lib/utils';

export const MobileMenu = ({ onClose }) => {
  const { locale, setLocale } = useLanguageStore();
  const { mode, toggleMode } = usePricingModeStore();
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <h2 className="font-semibold">Menu</h2>
      </div>
      
      <div className="p-4 border-b">
        <button onClick={toggleMode} className="w-full p-3 rounded-lg bg-muted text-sm text-left">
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
                      <SheetClose asChild>
                        <Link
                          to={'/collecties/' + cat.slug + '/' + sub.slug}
                          className="block p-2 text-sm text-muted-foreground hover:text-foreground"
                          onClick={onClose}
                        >
                          {sub.name[locale]}
                        </Link>
                      </SheetClose>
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

export default MobileMenu;
