import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  MapPin, 
  Phone, 
  Mail,
  CreditCard,
  Truck,
  ShieldCheck,
  Clock
} from 'lucide-react';
import { useLanguageStore } from '@/store';
import { useTranslation } from '@/data/translations';
import { categories } from '@/data/mockData';
import { Separator } from '@/components/ui/separator';

export const Footer = () => {
  const { locale } = useLanguageStore();
  const t = useTranslation(locale);

  const footerLinks = {
    categories: categories.slice(0, 6).map(c => ({
      name: c.name[locale],
      href: `/collecties/${c.slug}`
    })),
    service: [
      { name: t.pages.delivery, href: '/levering' },
      { name: t.pages.returns, href: '/retour' },
      { name: t.pages.contact, href: '/contact' },
      { name: locale === 'nl' ? 'FAQ' : 'FAQ', href: '/faq' },
    ],
    info: [
      { name: t.pages.about, href: '/over-ons' },
      { name: t.pages.privacy, href: '/privacy' },
      { name: t.pages.terms, href: '/algemene-voorwaarden' },
      { name: t.cookieSettings, href: '/cookies' },
    ],
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Trust Bar */}
      <div className="border-b border-primary-light/20">
        <div className="container-wide py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-light/20 flex items-center justify-center">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium text-sm">{t.trustStrip.delivery}</p>
                <p className="text-xs text-primary-foreground/70">
                  {locale === 'nl' ? 'In heel België' : 'Dans toute la Belgique'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-light/20 flex items-center justify-center">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium text-sm">{t.trustStrip.secure}</p>
                <p className="text-xs text-primary-foreground/70">
                  {locale === 'nl' ? '100% veilig' : '100% sécurisé'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-light/20 flex items-center justify-center">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium text-sm">{t.trustStrip.returns}</p>
                <p className="text-xs text-primary-foreground/70">
                  {locale === 'nl' ? 'Gratis retour' : 'Retour gratuit'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-light/20 flex items-center justify-center">
                <CreditCard className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium text-sm">
                  {locale === 'nl' ? 'B2B prijzen' : 'Prix professionnels'}
                </p>
                <p className="text-xs text-primary-foreground/70">
                  {locale === 'nl' ? 'Ook voor professionals' : 'Aussi pour professionnels'}
                </p>
              </div>
            </div>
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
                <span className="block text-xs text-primary-foreground/70">Bouwmaterialen</span>
              </div>
            </Link>
            <p className="text-sm text-primary-foreground/80 mb-4 max-w-sm">
              {locale === 'nl'
                ? 'Uw betrouwbare partner voor bouwmaterialen, elektriciteit en sanitair in België. Voor particulieren en professionals.'
                : 'Votre partenaire fiable pour les matériaux de construction, l\'électricité et le sanitaire en Belgique. Pour particuliers et professionnels.'
              }
            </p>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary-foreground/60" />
                <span>Industrielaan 123, 2000 Antwerpen</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary-foreground/60" />
                <a href="tel:+3232001234" className="hover:text-accent">+32 3 200 12 34</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary-foreground/60" />
                <a href="mailto:info@alphaco.be" className="hover:text-accent">info@alphaco.be</a>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="w-9 h-9 rounded-full bg-primary-light/20 flex items-center justify-center hover:bg-accent transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-primary-light/20 flex items-center justify-center hover:bg-accent transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-primary-light/20 flex items-center justify-center hover:bg-accent transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4">{t.categories}</h4>
            <ul className="space-y-2">
              {footerLinks.categories.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold mb-4">{t.customerService}</h4>
            <ul className="space-y-2">
              {footerLinks.service.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-semibold mb-4">{locale === 'nl' ? 'Informatie' : 'Information'}</h4>
            <ul className="space-y-2">
              {footerLinks.info.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-light/20">
        <div className="container-wide py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/70">
            <p>© 2024 Alpha&Co Bouwmaterialen. {locale === 'nl' ? 'Alle rechten voorbehouden.' : 'Tous droits réservés.'}</p>
            <div className="flex items-center gap-4">
              <img src="https://cdn-icons-png.flaticon.com/128/349/349221.png" alt="Visa" className="h-6 opacity-80" />
              <img src="https://cdn-icons-png.flaticon.com/128/349/349228.png" alt="Mastercard" className="h-6 opacity-80" />
              <img src="https://cdn-icons-png.flaticon.com/128/5968/5968279.png" alt="Bancontact" className="h-6 opacity-80" />
              <img src="https://cdn-icons-png.flaticon.com/128/6124/6124998.png" alt="iDEAL" className="h-6 opacity-80" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
