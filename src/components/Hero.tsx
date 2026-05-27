import { ArrowRight, Star, MapPin, CheckCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/5320413/pexels-photo-5320413.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920"
          alt="Conduite automobile"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/95 via-primary-800/85 to-primary-900/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/50 via-transparent to-primary-900/30" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="animate-fade-in-up opacity-0 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-accent-400 text-accent-400" />
                ))}
              </div>
              <span className="text-white/90 text-sm font-medium">Auto-école de confiance</span>
            </div>

            <h1 className="animate-fade-in-up opacity-0 delay-100">
              <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] tracking-tight">
                Votre permis,
              </span>
              <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.1] tracking-tight mt-2">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-yellow-300">
                  notre passion
                </span>
              </span>
            </h1>

            <p className="animate-fade-in-up opacity-0 delay-200 text-lg sm:text-xl text-white/80 max-w-lg leading-relaxed">
              Bienvenue chez <strong className="text-white">SINAPI Auto École</strong> à Vêdoko, Cotonou. 
              Une formation de qualité pour décrocher votre permis de conduire en toute confiance.
            </p>

            {/* Features */}
            <div className="animate-fade-in-up opacity-0 delay-300 flex flex-col sm:flex-row gap-4">
              {['Moniteurs expérimentés', 'Taux de réussite élevé', 'Tarifs accessibles'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-white/80">
                  <CheckCircle className="w-5 h-5 text-accent-400 flex-shrink-0" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="animate-fade-in-up opacity-0 delay-400 flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-full text-lg font-bold transition-all duration-300 shadow-xl shadow-accent-500/30 hover:shadow-accent-500/50 hover:scale-105"
              >
                S'inscrire maintenant
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:+22901661231"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/25 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
              >
                01 66 12 31 58
              </a>
            </div>

            {/* Location */}
            <div className="animate-fade-in-up opacity-0 delay-500 flex items-center gap-2 text-white/60">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">2364 maison d'Almeida Zézounmè, Vêdoko — Cotonou</span>
            </div>
          </div>

          {/* Right side - Stats card */}
          <div className="hidden lg:flex justify-center">
            <div className="animate-slide-right opacity-0 delay-400 relative">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 space-y-6 w-80">
                <div className="text-center space-y-2">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-500 rounded-2xl shadow-lg animate-pulse-glow">
                    <span className="text-2xl font-black text-white">S</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">SINAPI Auto École</h3>
                  <p className="text-white/60 text-sm">Vêdoko, Cotonou</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between bg-white/10 rounded-xl px-4 py-3">
                    <span className="text-white/70 text-sm">Note</span>
                    <div className="flex items-center gap-1">
                      <span className="text-white font-bold">5.0</span>
                      <Star className="w-4 h-4 fill-accent-400 text-accent-400" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between bg-white/10 rounded-xl px-4 py-3">
                    <span className="text-white/70 text-sm">Statut</span>
                    <span className="text-green-400 font-semibold text-sm flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      Ouvert
                    </span>
                  </div>
                  <div className="flex items-center justify-between bg-white/10 rounded-xl px-4 py-3">
                    <span className="text-white/70 text-sm">Permis</span>
                    <span className="text-white font-semibold text-sm">A · B · C · D</span>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="block w-full text-center bg-accent-500 hover:bg-accent-600 text-white py-3 rounded-xl font-semibold transition-colors"
                >
                  Commencer
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
