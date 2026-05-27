import { Clock, MapPin, Phone } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const schedule = [
  { day: 'Lundi', hours: '07:30 – 20:30', open: true },
  { day: 'Mardi', hours: '07:30 – 20:30', open: true },
  { day: 'Mercredi', hours: '07:30 – 20:30', open: true },
  { day: 'Jeudi', hours: '07:30 – 20:30', open: true },
  { day: 'Vendredi', hours: '07:30 – 20:30', open: true },
  { day: 'Samedi', hours: '08:00 – 18:00', open: true },
  { day: 'Dimanche', hours: 'Fermé', open: false },
];

function getCurrentDay(): string {
  const days = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  return days[new Date().getDay()];
}

export default function Schedule() {
  const { ref, isInView } = useInView();
  const today = getCurrentDay();

  return (
    <section id="horaires" className="py-24 lg:py-32 bg-primary-700 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className={`space-y-8 ${isInView ? 'animate-slide-left' : 'opacity-0'}`}>
            <div>
              <span className="inline-block text-accent-400 font-semibold text-sm uppercase tracking-wider mb-4 bg-accent-500/10 px-4 py-1.5 rounded-full border border-accent-500/20">
                Horaires & Accès
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 tracking-tight leading-tight">
                Venez nous
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-yellow-300">
                  rendre visite
                </span>
              </h2>
              <p className="text-white/70 text-lg leading-relaxed">
                Nous sommes ouverts 6 jours sur 7 avec des horaires flexibles pour s'adapter à votre emploi du temps.
              </p>
            </div>

            {/* Info cards */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5">
                <div className="w-12 h-12 bg-accent-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-accent-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Adresse</h4>
                  <p className="text-white/60 text-sm leading-relaxed">
                    2364 maison d'Almeida Zézounmè
                    <br />
                    Vêdoko, Cotonou, Bénin
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5">
                <div className="w-12 h-12 bg-accent-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-accent-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Téléphone</h4>
                  <a href="tel:+22901661231" className="text-accent-400 hover:text-accent-300 font-semibold text-lg transition-colors">
                    01 66 12 31 58
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5">
                <div className="w-12 h-12 bg-accent-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-accent-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Code Plus</h4>
                  <p className="text-white/60 text-sm">9C4H+F3 Cotonou</p>
                </div>
              </div>
            </div>
          </div>

          {/* Schedule table */}
          <div className={`${isInView ? 'animate-slide-right' : 'opacity-0'}`}>
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-accent-500 to-accent-600 px-8 py-6">
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-white" />
                  <h3 className="text-xl font-bold text-white">Horaires d'ouverture</h3>
                </div>
              </div>

              <div className="p-6 space-y-1">
                {schedule.map((item) => (
                  <div
                    key={item.day}
                    className={`flex items-center justify-between px-5 py-4 rounded-xl transition-colors ${
                      item.day === today
                        ? 'bg-accent-50 border border-accent-200'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {item.day === today && (
                        <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
                      )}
                      <span
                        className={`font-semibold ${
                          item.day === today ? 'text-accent-700' : 'text-gray-800'
                        }`}
                      >
                        {item.day}
                        {item.day === today && (
                          <span className="text-xs text-accent-500 font-medium ml-2">(Aujourd'hui)</span>
                        )}
                      </span>
                    </div>
                    <span
                      className={`font-medium text-sm px-3 py-1 rounded-full ${
                        item.open
                          ? item.day === today
                            ? 'bg-accent-100 text-accent-700'
                            : 'bg-green-50 text-green-700'
                          : 'bg-red-50 text-red-600'
                      }`}
                    >
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>

              <div className="px-8 pb-6">
                <p className="text-xs text-gray-400 text-center">
                  * Les horaires peuvent varier les jours fériés
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
