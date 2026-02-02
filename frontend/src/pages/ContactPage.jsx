import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguageStore } from '@/store';
import { useTranslation } from '@/data/translations';

export const ContactPage = () => {
  const { locale } = useLanguageStore();
  const t = useTranslation(locale);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(locale === 'nl' ? 'Bericht verzonden!' : 'Message envoyé!');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-muted/50 border-b border-border">
        <div className="container-wide py-3">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="breadcrumb-item">Home</Link>
            <ChevronRight className="h-3 w-3 text-muted-foreground" />
            <span className="text-foreground">{t.pages.contact}</span>
          </nav>
        </div>
      </div>

      <div className="container-wide py-8 lg:py-12">
        <h1 className="text-3xl sm:text-4xl font-bold mb-8">{t.pages.contact}</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>
                  {locale === 'nl' ? 'Stuur ons een bericht' : 'Envoyez-nous un message'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">{t.name} *</Label>
                      <Input id="name" required />
                    </div>
                    <div>
                      <Label htmlFor="email">{t.email} *</Label>
                      <Input id="email" type="email" required />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">{t.phone}</Label>
                    <Input id="phone" type="tel" />
                  </div>

                  <div>
                    <Label htmlFor="subject">
                      {locale === 'nl' ? 'Onderwerp' : 'Sujet'} *
                    </Label>
                    <Input id="subject" required />
                  </div>
                  
                  <div>
                    <Label htmlFor="message">{t.message} *</Label>
                    <Textarea id="message" rows={6} required />
                  </div>

                  <Button type="submit" variant="accent" size="lg">
                    {t.submit}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">
                      {locale === 'nl' ? 'Adres' : 'Adresse'}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Alpha&Co Bouwmaterialen<br />
                      Industrielaan 123<br />
                      2000 Antwerpen<br />
                      België
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">
                      {locale === 'nl' ? 'Telefoon' : 'Téléphone'}
                    </h3>
                    <a href="tel:+3232001234" className="text-accent hover:underline">
                      +32 3 200 12 34
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">E-mail</h3>
                    <a href="mailto:info@alphaco.be" className="text-accent hover:underline">
                      info@alphaco.be
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">
                      {locale === 'nl' ? 'Openingstijden' : 'Heures d\'ouverture'}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {locale === 'nl' ? 'Maandag - Vrijdag' : 'Lundi - Vendredi'}: 8:00 - 17:30<br />
                      {locale === 'nl' ? 'Zaterdag' : 'Samedi'}: 9:00 - 13:00<br />
                      {locale === 'nl' ? 'Zondag' : 'Dimanche'}: {locale === 'nl' ? 'Gesloten' : 'Fermé'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
