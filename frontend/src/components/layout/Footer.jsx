import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, ShieldCheck, Clock, CreditCard } from 'lucide-react';
import { useLanguageStore } from '@/store';
import { useTranslation } from '@/data/translations';
import { categories } from '@/data/mockData';

const TrustItem = ({ icon: Icon, title, subtitle }) => (
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
      <Icon className="h-5 w-5" />
    </div>
    <div>
      <p className="font-medium text-sm">{title}</p>
      <p className="text-xs opacity-70">{subtitle}</p>
    </div>
  </div>
);

const FooterSection = ({ title, children }) => (
  <div>
    <h4 className="font-semibold mb-4">{title}</h4>
    {children}
  </div>
);

const FooterLink = ({ to, children }) => (
  <li>
    <Link to={to} className="text-sm opacity-80 hover:opacity-100 transition-opacity">
      {children}
    </Link>
  </li>
);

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

  const trustItems = [
    { icon: Truck, title: locale === 'nl' ? 'Snelle levering' : 'Livraison rapide', subtitle: locale === 'nl' ? 'In heel België' : 'Partout en Belgique' },
    { icon: ShieldCheck, title: locale === 'nl' ? 'Veilig betalen' : 'Paiement sécurisé', subtitle: '100%' },
    { icon: Clock, title: locale === 'nl' ? '14 dagen retour' : 'Retour 14 jours', subtitle: locale === 'nl' ? 'Gratis' : 'Gratuit' },
    { icon: CreditCard, title: locale === 'nl' ? 'B2B prijzen' : 'Prix B2B', subtitle: locale === 'nl' ? 'Voor professionals' : 'Pour professionnels' },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Trust Bar */}
      <div className="border-b border-white/10">
        <div className="container-wide py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustItems.map((item, i) => (
              <TrustItem key={i} {...item} />
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-wide py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-md flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-lg">A</span>
              </div>
              <div>
                <span className="text-lg font-bold">Alpha&Co</span>
                <span className="block text-xs opacity-70">Bouwmaterialen</span>
              </div>
            </Link>
            <p className="text-sm opacity-80 mb-4 max-w-sm">
              {locale === 'nl'
                ? 'Uw partner voor bouwmaterialen, elektriciteit en sanitair in België.'
                : 'Votre partenaire pour les matériaux de construction en Belgique.'
              }
            </p>
            <div className="space-y-2 text-sm">
              <p>Industrielaan 123, 2000 Antwerpen</p>
              <p>+32 3 200 12 34</p>
              <p>info@alphaco.be</p>
            </div>
          </div>

          {/* Categories */}
          <FooterSection title={locale === 'nl' ? 'Categorieën' : 'Catégories'}>
            <ul className="space-y-2">
              {categoryLinks.map((cat) => (
                <FooterLink key={cat.id} to={`/collecties/${cat.slug}`}>
                  {cat.name[locale]}
                </FooterLink>
              ))}
            </ul>
          </FooterSection>

          {/* Service */}
          <FooterSection title={locale === 'nl' ? 'Klantenservice' : 'Service client'}>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <FooterLink key={link.href} to={link.href}>
                  {link.name}
                </FooterLink>
              ))}
            </ul>
          </FooterSection>

          {/* Info */}
          <FooterSection title={locale === 'nl' ? 'Informatie' : 'Information'}>
            <ul className="space-y-2">
              {infoLinks.map((link) => (
                <FooterLink key={link.href} to={link.href}>
                  {link.name}
                </FooterLink>
              ))}
            </ul>
          </FooterSection>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-wide py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm opacity-70">
            <p>© 2024 Alpha&Co Bouwmaterialen</p>
            <div className="flex items-center gap-4">
              <span>Visa</span>
              <span>Mastercard</span>
              <span>Bancontact</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
