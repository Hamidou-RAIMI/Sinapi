import { ArrowRight, Phone } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export default function CTA() {
  const { ref, isInView } = useInView();

  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`relative rounded-3xl overflow-hidden ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
        >
          {/* Background */}
          <div className="absolute inset-0">
            <img
              src="https://images.pexels.com/photos/5835443/pexels-photo-5835443.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400"
              alt="Conduite en ville"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary-900/95 via-primary-800/90 to-primary-700/85" />
          </div>

          {/* Content */}
          <div className="relative px-8 sm:px-16 py-16 sm:py-20 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 tracking-tight">
              Prêt à prendre le volant ?
            </h2>
            <p className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Inscrivez-vous dès maintenant chez SINAPI Auto École et commencez votre formation 
              vers la liberté de conduire.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-full text-lg font-bold transition-all duration-300 shadow-xl shadow-accent-500/30 hover:shadow-accent-500/50 hover:scale-105"
              >
                Je m'inscris
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:+22901661231"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/25 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
              >
                <Phone className="w-5 h-5" />
                01 66 12 31 58
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
