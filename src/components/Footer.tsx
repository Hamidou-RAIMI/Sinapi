import { MapPin, Phone, Clock, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary-900 text-white relative">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-sinapi.png"
                alt="SINAPI"
                className="h-12 w-12 rounded-xl object-cover"
              />
              <div>
                <span className="text-xl font-extrabold">SINAPI</span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-400 -mt-1">
                  Auto École
                </span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Votre auto-école de confiance à Vêdoko, Cotonou. Formation professionnelle 
              pour tous les types de permis.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { href: '#accueil', label: 'Accueil' },
                { href: '#services', label: 'Formations' },
                { href: '#apropos', label: 'À propos' },
                { href: '#horaires', label: 'Horaires' },
                { href: '#temoignages', label: 'Avis' },
                { href: '#contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/50 hover:text-accent-400 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Formations */}
          <div>
            <h4 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">
              Formations
            </h4>
            <ul className="space-y-3">
              {[
                'Code de la route',
                'Permis B (Voiture)',
                'Permis A (Moto)',
                'Permis C (Poids lourd)',
                'Permis D (Bus)',
                'Stage accéléré',
              ].map((item) => (
                <li key={item}>
                  <span className="text-white/50 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent-400 flex-shrink-0 mt-0.5" />
                <span className="text-white/50 text-sm">
                  2364 maison d'Almeida Zézounmè, Vêdoko, Cotonou
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent-400 flex-shrink-0" />
                <a href="tel:+22901661231" className="text-white/50 hover:text-accent-400 text-sm transition-colors">
                  01 66 12 31 58
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-accent-400 flex-shrink-0 mt-0.5" />
                <span className="text-white/50 text-sm">
                  Lun – Ven : 07h30 – 20h30
                  <br />
                  Sam : 08h00 – 18h00
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} SINAPI Auto École — Vêdoko, Cotonou. Tous droits réservés.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 bg-white/10 hover:bg-accent-500 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
          >
            <ArrowUp className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </footer>
  );
}
