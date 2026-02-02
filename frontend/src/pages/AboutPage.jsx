import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Users, Award, Truck, HeartHandshake, Building } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguageStore } from '@/store';
import { useTranslation } from '@/data/translations';

export const AboutPage = () => {
  const { locale } = useLanguageStore();
  const t = useTranslation(locale);

  const values = [
    {
      icon: Award,
      title: { nl: 'Kwaliteit', fr: 'Qualité' },
      description: { 
        nl: 'Alleen de beste merken en producten voor uw projecten',
        fr: 'Uniquement les meilleures marques et produits pour vos projets'
      }
    },
    {
      icon: HeartHandshake,
      title: { nl: 'Service', fr: 'Service' },
      description: { 
        nl: 'Persoonlijk advies van onze experts',
        fr: 'Conseils personnalisés de nos experts'
      }
    },
    {
      icon: Truck,
      title: { nl: 'Levering', fr: 'Livraison' },
      description: { 
        nl: 'Snelle en betrouwbare levering in heel België',
        fr: 'Livraison rapide et fiable dans toute la Belgique'
      }
    },
    {
      icon: Users,
      title: { nl: 'B2B & B2C', fr: 'B2B & B2C' },
      description: { 
        nl: 'Voor particulieren én professionals',
        fr: 'Pour particuliers et professionnels'
      }
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-muted/50 border-b border-border">
        <div className="container-wide py-3">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="breadcrumb-item">Home</Link>
            <ChevronRight className="h-3 w-3 text-muted-foreground" />
            <span className="text-foreground">{t.pages.about}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="relative bg-primary py-16 lg:py-24">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1684695749267-233af13276d0?w=1920&h=600&fit=crop"
            alt="Warehouse"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="container-wide relative">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
              {locale === 'nl' ? 'Over Alpha&Co' : 'À propos d\'Alpha&Co'}
            </h1>
            <p className="text-lg text-primary-foreground/80">
              {locale === 'nl' 
                ? 'Uw betrouwbare partner voor bouwmaterialen, elektriciteit en sanitair sinds 1985.'
                : 'Votre partenaire fiable pour les matériaux de construction, l\'électricité et le sanitaire depuis 1985.'
              }
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-12 lg:py-16">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
                {locale === 'nl' ? 'Ons verhaal' : 'Notre histoire'}
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  {locale === 'nl'
                    ? 'Alpha&Co Bouwmaterialen werd in 1985 opgericht door de familie Vermeersch in Antwerpen. Wat begon als een kleine lokale leverancier is uitgegroeid tot een van de toonaangevende distributeurs van bouwmaterialen in België.'
                    : 'Alpha&Co Matériaux de Construction a été fondé en 1985 par la famille Vermeersch à Anvers. Ce qui a commencé comme un petit fournisseur local est devenu l\'un des principaux distributeurs de matériaux de construction en Belgique.'
                  }
                </p>
                <p>
                  {locale === 'nl'
                    ? 'Met meer dan 35 jaar ervaring bedienen we zowel particulieren als professionals met een uitgebreid assortiment van meer dan 10.000 producten.'
                    : 'Fort de plus de 35 ans d\'expérience, nous servons aussi bien les particuliers que les professionnels avec une vaste gamme de plus de 10 000 produits.'
                  }
                </p>
                <p>
                  {locale === 'nl'
                    ? 'Ons team van experts staat klaar om u te adviseren bij elk project, van kleine renovaties tot grote bouwprojecten.'
                    : 'Notre équipe d\'experts est prête à vous conseiller pour chaque projet, des petites rénovations aux grands chantiers.'
                  }
                </p>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=600&h=400&fit=crop"
                alt="Warehouse"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 lg:py-16 bg-muted/50">
        <div className="container-wide">
          <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-8">
            {locale === 'nl' ? 'Onze waarden' : 'Nos valeurs'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="border-0 shadow-sm">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="font-semibold mb-2">{value.title[locale]}</h3>
                    <p className="text-sm text-muted-foreground">{value.description[locale]}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 lg:py-16">
        <div className="container-wide">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-accent">35+</p>
              <p className="text-muted-foreground">
                {locale === 'nl' ? 'Jaar ervaring' : 'Années d\'expérience'}
              </p>
            </div>
            <div>
              <p className="text-4xl font-bold text-accent">10.000+</p>
              <p className="text-muted-foreground">
                {locale === 'nl' ? 'Producten' : 'Produits'}
              </p>
            </div>
            <div>
              <p className="text-4xl font-bold text-accent">50+</p>
              <p className="text-muted-foreground">
                {locale === 'nl' ? 'Medewerkers' : 'Employés'}
              </p>
            </div>
            <div>
              <p className="text-4xl font-bold text-accent">25.000+</p>
              <p className="text-muted-foreground">
                {locale === 'nl' ? 'Tevreden klanten' : 'Clients satisfaits'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 lg:py-16 bg-primary">
        <div className="container-wide text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold text-primary-foreground mb-4">
            {locale === 'nl' ? 'Klaar om te beginnen?' : 'Prêt à commencer?'}
          </h2>
          <p className="text-primary-foreground/80 mb-6 max-w-xl mx-auto">
            {locale === 'nl'
              ? 'Ontdek ons uitgebreide assortiment of neem contact op met onze experts.'
              : 'Découvrez notre vaste gamme ou contactez nos experts.'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/collecties/bouwmaterialen"
              className="inline-flex items-center justify-center px-6 py-3 bg-accent text-accent-foreground rounded-md font-semibold hover:bg-accent-dark transition-colors"
            >
              {locale === 'nl' ? 'Shop nu' : 'Acheter maintenant'}
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary-foreground/30 text-primary-foreground rounded-md font-semibold hover:bg-primary-foreground/10 transition-colors"
            >
              {t.pages.contact}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
