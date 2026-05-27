import { Car, BookOpen, Award, Users, Shield, Clock } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const services = [
  {
    icon: BookOpen,
    title: 'Code de la route',
    description:
      'Formation théorique complète avec supports modernes, tests blancs et suivi personnalisé pour maîtriser le code.',
    color: 'from-blue-500 to-blue-600',
    shadow: 'shadow-blue-500/20',
  },
  {
    icon: Car,
    title: 'Conduite accompagnée',
    description:
      'Cours de conduite pratique avec des moniteurs diplômés sur des véhicules récents et bien entretenus.',
    color: 'from-accent-500 to-orange-500',
    shadow: 'shadow-accent-500/20',
  },
  {
    icon: Award,
    title: 'Permis B',
    description:
      'Préparation complète au permis de conduire catégorie B. Formation adaptée à votre rythme.',
    color: 'from-emerald-500 to-green-600',
    shadow: 'shadow-emerald-500/20',
  },
  {
    icon: Users,
    title: 'Permis Moto (A)',
    description:
      'Formation permis moto avec apprentissage progressif, maniabilité et conduite en circulation.',
    color: 'from-purple-500 to-violet-600',
    shadow: 'shadow-purple-500/20',
  },
  {
    icon: Shield,
    title: 'Permis Poids Lourd (C/D)',
    description:
      'Formation professionnelle pour les permis poids lourds et transport en commun.',
    color: 'from-red-500 to-rose-600',
    shadow: 'shadow-red-500/20',
  },
  {
    icon: Clock,
    title: 'Stage accéléré',
    description:
      'Formule intensive pour obtenir votre permis rapidement. Idéal pour les personnes pressées.',
    color: 'from-cyan-500 to-teal-600',
    shadow: 'shadow-cyan-500/20',
  },
];

export default function Services() {
  const { ref, isInView } = useInView();

  return (
    <section id="services" className="py-24 lg:py-32 bg-gray-50 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-100/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-block text-accent-600 font-semibold text-sm uppercase tracking-wider mb-4 bg-accent-50 px-4 py-1.5 rounded-full">
            Nos Formations
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary-700 mb-6 tracking-tight">
            Des formations adaptées
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-accent-600">
              à vos besoins
            </span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            SINAPI Auto École vous propose une gamme complète de formations pour tous les types de permis, 
            avec un accompagnement sur mesure.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl ${service.shadow} transition-all duration-500 hover:-translate-y-2 border border-gray-100 ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div
                className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} text-white mb-6 shadow-lg ${service.shadow} group-hover:scale-110 transition-transform duration-300`}
              >
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
