import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, ShieldCheck, Clock, Users, ArrowRight } from 'lucide-react';
import { useLanguageStore } from '@/store';
import { useTranslation } from '@/data/translations';
import { categories } from '@/data/mockData';

export const Footer = () => {
  const { locale } = useLanguageStore();
  const t = useTranslation(locale);

  const categoryLinks = categories.slice(0, 6);
  
  const serviceLinks = [
    { name: t.pages?.delivery || 'Levering', href: '/levering' },
    { name: t.pages?.returns || 'Retour', href: '/retour' },
    { name: t.pages?.contact || 'Contact', href: '/contact' },
    { name: 'FAQ', href: '/faq' },
  ];
  
  const infoLinks = [
    { name: t.pages?.about || 'Over ons', href: '/over-ons' },
    { name: t.pages?.privacy || 'Privacy', href: '/privacy' },
    { name: t.pages?.terms || 'Algemene voorwaarden', href: '/algemene-voorwaarden' },
    { name: t.cookieSettings || 'Cookies', href: '/cookies' },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Trust Bar */}
      <div className="border-b border-white/10">
        <div className="container-wide py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <Truck className="h-6 w-6 text-accent flex-shrink-0" />
              <div>
                <p className="font-bold text-sm">{locale === 'nl' ? 'Snelle levering' : 'Livraison rapide'}</p>
                <p className="text-xs opacity-60 mt-0.5">{locale === 'nl' ? '1-3 werkdagen' : '1-3 jours ouvrables'}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-6 w-6 text-accent flex-shrink-0" />
              <div>
                <p className="font-bold text-sm">{locale === 'nl' ? 'Veilig betalen' : 'Paiement sécurisé'}</p>
                <p className="text-xs opacity-60 mt-0.5">100% secure</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-6 w-6 text-accent flex-shrink-0" />
              <div>
                <p className="font-bold text-sm">{locale === 'nl' ? '14 dagen retour' : 'Retour 14 jours'}</p>
                <p className="text-xs opacity-60 mt-0.5">{locale === 'nl' ? 'Gratis' : 'Gratuit'}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Users className="h-6 w-6 text-accent flex-shrink-0" />
              <div>
                <p className="font-bold text-sm">{locale === 'nl' ? 'B2B prijzen' : 'Prix B2B'}</p>
                <p className="text-xs opacity-60 mt-0.5">{locale === 'nl' ? 'Voor professionals' : 'Pour professionnels'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-wide py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-extrabold text-xl tracking-tighter">A</span>
              </div>
              <div>
                <span className="text-lg font-extrabold tracking-tight">ALPHA&CO</span>
                <span className="block text-xs opacity-60 font-semibold uppercase tracking-wider -mt-0.5">Bouwmaterialen</span>
              </div>
            </Link>
            <p className="text-sm opacity-70 max-w-sm leading-relaxed">
              {locale === 'nl'
                ? 'Uw partner voor bouwmaterialen, elektriciteit en sanitair in België. Voor particulieren en professionals.'
                : 'Votre partenaire pour les matériaux de construction en Belgique. Pour particuliers et professionnels.'
              }
            </p>
            
            <div className="space-y-2 text-sm mt-6">
              <p className="opacity-80">Industrielaan 123, 2000 Antwerpen</p>
              <p className="opacity-80">+32 3 200 12 34</p>
              <p className="opacity-80">info@alphaco.be</p>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4">{locale === 'nl' ? 'Categorieën' : 'Catégories'}</h4>
            <ul className="space-y-2">
              {categoryLinks.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/collecties/${cat.slug}`} className="text-sm opacity-70 hover:opacity-100 hover:text-accent transition-all">
                    {cat.name[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4">{locale === 'nl' ? 'Klantenservice' : 'Service client'}</h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm opacity-70 hover:opacity-100 hover:text-accent transition-all">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4">{locale === 'nl' ? 'Informatie' : 'Information'}</h4>
            <ul className="space-y-2">
              {infoLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm opacity-70 hover:opacity-100 hover:text-accent transition-all">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-wide py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm opacity-60">
            <p>© 2024 Alpha&Co Bouwmaterialen. {locale === 'nl' ? 'Alle rechten voorbehouden.' : 'Tous droits réservés.'}</p>
            <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider">
              <span>Visa</span>
              <span>Mastercard</span>
              <span>Bancontact</span>
              <span>iDEAL</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
