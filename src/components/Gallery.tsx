import { useInView } from '../hooks/useInView';

const images = [
  {
    src: 'https://images.pexels.com/photos/5320413/pexels-photo-5320413.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=500',
    alt: 'Formation conduite',
    span: 'row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/35811588/pexels-photo-35811588.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
    alt: 'Conducteur heureux',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/6816983/pexels-photo-6816983.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
    alt: 'Apprentissage conduite',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/9518019/pexels-photo-9518019.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
    alt: 'Moniteur et élève',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/7164505/pexels-photo-7164505.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
    alt: 'Conduite en ville',
    span: '',
  },
];

export default function Gallery() {
  const { ref, isInView } = useInView();

  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-block text-accent-600 font-semibold text-sm uppercase tracking-wider mb-4 bg-accent-50 px-4 py-1.5 rounded-full">
            Galerie
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary-700 mb-6 tracking-tight">
            En images
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Découvrez l'univers de SINAPI Auto École à travers nos photos.
          </p>
        </div>

        <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 ${isInView ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative group rounded-2xl overflow-hidden ${
                i === 0 ? 'md:row-span-2 md:col-span-2' : ''
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover min-h-[200px] group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm font-medium">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
