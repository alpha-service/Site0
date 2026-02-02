import React, { useState, useEffect } from 'react';
import { X, Cookie, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useLanguageStore } from '@/store';
import { useTranslation } from '@/data/translations';
import { cn } from '@/lib/utils';

export const CookieBanner = () => {
  const { locale } = useLanguageStore();
  const t = useTranslation(locale);
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true, // Always true, can't be disabled
    analytics: false,
    marketing: false,
    functional: false,
  });

  // Check if consent was already given on initial render
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      const consent = localStorage.getItem('cookie-consent');
      return !consent;
    }
    return false;
  });

  const handleAcceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true,
      functional: true,
    };
    localStorage.setItem('cookie-consent', JSON.stringify(allAccepted));
    setIsVisible(false);
  };

  const handleRejectAll = () => {
    const onlyNecessary = {
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false,
    };
    localStorage.setItem('cookie-consent', JSON.stringify(onlyNecessary));
    setIsVisible(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem('cookie-consent', JSON.stringify(preferences));
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 pointer-events-none">
      <div className={cn(
        "w-full max-w-2xl bg-background border border-border rounded-lg shadow-xl pointer-events-auto animate-slide-up",
        showSettings && "max-w-lg"
      )}>
        {showSettings ? (
          /* Cookie Settings */
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Settings className="h-5 w-5" />
                {t.cookieBanner.title}
              </h3>
              <Button variant="ghost" size="icon-sm" onClick={() => setShowSettings(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              {/* Necessary */}
              <div className="flex items-center justify-between py-3 border-b">
                <div>
                  <p className="font-medium">
                    {locale === 'nl' ? 'Noodzakelijk' : 'Nécessaires'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {locale === 'nl' 
                      ? 'Essentieel voor de werking van de website'
                      : 'Essentiels pour le fonctionnement du site'
                    }
                  </p>
                </div>
                <Switch checked={true} disabled />
              </div>

              {/* Analytics */}
              <div className="flex items-center justify-between py-3 border-b">
                <div>
                  <p className="font-medium">
                    {locale === 'nl' ? 'Analytisch' : 'Analytiques'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {locale === 'nl'
                      ? 'Help ons de website te verbeteren'
                      : 'Aidez-nous à améliorer le site'
                    }
                  </p>
                </div>
                <Switch 
                  checked={preferences.analytics} 
                  onCheckedChange={(checked) => setPreferences(p => ({ ...p, analytics: checked }))}
                />
              </div>

              {/* Marketing */}
              <div className="flex items-center justify-between py-3 border-b">
                <div>
                  <p className="font-medium">Marketing</p>
                  <p className="text-sm text-muted-foreground">
                    {locale === 'nl'
                      ? 'Gepersonaliseerde advertenties'
                      : 'Publicités personnalisées'
                    }
                  </p>
                </div>
                <Switch 
                  checked={preferences.marketing} 
                  onCheckedChange={(checked) => setPreferences(p => ({ ...p, marketing: checked }))}
                />
              </div>

              {/* Functional */}
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium">
                    {locale === 'nl' ? 'Functioneel' : 'Fonctionnels'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {locale === 'nl'
                      ? 'Verbeterde functionaliteit'
                      : 'Fonctionnalités améliorées'
                    }
                  </p>
                </div>
                <Switch 
                  checked={preferences.functional} 
                  onCheckedChange={(checked) => setPreferences(p => ({ ...p, functional: checked }))}
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button variant="outline" className="flex-1" onClick={handleRejectAll}>
                {t.cookieBanner.rejectAll}
              </Button>
              <Button variant="default" className="flex-1" onClick={handleSavePreferences}>
                {locale === 'nl' ? 'Voorkeuren opslaan' : 'Enregistrer les préférences'}
              </Button>
            </div>
          </div>
        ) : (
          /* Main Banner */
          <div className="p-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Cookie className="h-5 w-5 text-accent" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">{t.cookieBanner.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {t.cookieBanner.message}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button variant="accent" onClick={handleAcceptAll}>
                    {t.cookieBanner.acceptAll}
                  </Button>
                  <Button variant="outline" onClick={handleRejectAll}>
                    {t.cookieBanner.rejectAll}
                  </Button>
                  <Button variant="ghost" onClick={() => setShowSettings(true)}>
                    {t.cookieBanner.customize}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CookieBanner;
