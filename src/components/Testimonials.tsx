import { Star, Quote } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const testimonials = [
  {
    name: 'Aïcha K.',
    role: 'Permis B obtenu',
    content:
      "Excellente auto-école ! Les moniteurs sont très patients et professionnels. J'ai obtenu mon permis du premier coup grâce à eux. Je recommande vivement SINAPI Auto École.",
    rating: 5,
    avatar: 'A',
    color: 'from-rose-400 to-pink-500',
  },
  {
    name: 'Koffi M.',
    role: 'Permis Moto obtenu',
    content:
      "Formation de qualité et ambiance conviviale. Les cours de code sont bien expliqués et la conduite se passe dans de bonnes conditions. Merci SINAPI !",
    rating: 5,
    avatar: 'K',
    color: 'from-blue-400 to-indigo-500',
  },
  {
    name: 'Grâce D.',
    role: 'Permis B obtenu',
    content:
      "Je suis ravie d'avoir choisi SINAPI Auto École. L'équipe est accueillante, les tarifs sont raisonnables et la formation est complète. Mon permis en poche !",
    rating: 5,
    avatar: 'G',
    color: 'from-emerald-400 to-teal-500',
  },
];

export default function Testimonials() {
  const { ref, isInView } = useInView();

  return (
    <section id="temoignages" className="py-24 lg:py-32 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-accent-100/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-block text-accent-600 font-semibold text-sm uppercase tracking-wider mb-4 bg-accent-50 px-4 py-1.5 rounded-full">
            Témoignages
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary-700 mb-6 tracking-tight">
            Ils nous font
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-accent-600">
              {' '}confiance
            </span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Découvrez les avis de nos élèves qui ont obtenu leur permis avec SINAPI Auto École.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 relative ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {/* Quote icon */}
              <Quote className="w-10 h-10 text-accent-100 absolute top-6 right-6" />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-accent-400 text-accent-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-600 leading-relaxed mb-8 relative z-10">"{t.content}"</p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google rating */}
        <div className={`mt-16 text-center ${isInView ? 'animate-fade-in-up delay-500' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-4 bg-white rounded-2xl px-8 py-5 shadow-lg border border-gray-100">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-accent-400 text-accent-400" />
              ))}
            </div>
            <div className="h-8 w-px bg-gray-200" />
            <div className="text-left">
              <p className="font-bold text-gray-900 text-lg">5.0 / 5</p>
              <p className="text-gray-500 text-sm">sur Google Maps</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
