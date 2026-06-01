import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Bath, Car, MapPin, Maximize2 } from 'lucide-react';

const properties = [
  {
    image: '/casa 1.png',
    type: 'Residência Contemporânea',
    location: 'Alto de Pinheiros / SP',
    area: '420 m²',
    suites: '4 suítes',
    parking: '6 vagas',
  },
  {
    image: '/casa 2.png',
    type: 'Penthouse Skyline',
    location: 'Itaim Bibi / SP',
    area: '380 m²',
    suites: '3 suítes',
    parking: '4 vagas',
  },
  {
    image: '/casa 3.png',
    type: 'Villa Privativa',
    location: 'Jardim Europa / SP',
    area: '560 m²',
    suites: '5 suítes',
    parking: '8 vagas',
  },
  {
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&h=1500&fit=crop&auto=format',
    type: 'Apartamento Garden',
    location: 'Jardins / SP',
    area: '284 m²',
    suites: '4 suítes',
    parking: '4 vagas',
  },
  {
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=1500&fit=crop&auto=format',
    type: 'Cobertura Duplex',
    location: 'Itaim Bibi / SP',
    area: '412 m²',
    suites: '5 suítes',
    parking: '5 vagas',
  },
  {
    image: 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=1200&h=1500&fit=crop&auto=format',
    type: 'Casa Contemporânea',
    location: 'Alphaville / SP',
    area: '680 m²',
    suites: '6 suítes',
    parking: '8 vagas',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 34 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function FeaturedProperties() {
  const itemsPerPage = 3;
  const totalPages = Math.ceil(properties.length / itemsPerPage);
  const [activePage, setActivePage] = useState(0);

  const visibleProperties = useMemo(() => {
    const start = activePage * itemsPerPage;
    return properties.slice(start, start + itemsPerPage);
  }, [activePage]);

  const goToPreviousPage = () => {
    setActivePage((page) => (page === 0 ? totalPages - 1 : page - 1));
  };

  const goToNextPage = () => {
    setActivePage((page) => (page === totalPages - 1 ? 0 : page + 1));
  };

  return (
    <section id="imoveis" className="bg-[#0D0D0D] px-6 py-24 text-[#F5F2ED] lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p className="mb-4 text-[13px] uppercase text-[#C89A5B]" style={{ fontFamily: 'Inter, sans-serif', letterSpacing: 0, fontWeight: 500 }}>
              Imóveis em destaque
            </p>
            <h2 className="text-[42px] leading-[1.05] md:text-[56px]" style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 500, letterSpacing: 0 }}>
              Selecionados para você
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#contato"
              className="group hidden items-center gap-3 text-[14px] uppercase text-[#F5F2ED]/76 transition-colors duration-500 hover:text-[#C89A5B] sm:inline-flex"
              style={{ fontFamily: 'Inter, sans-serif', letterSpacing: 0, fontWeight: 500 }}
            >
              Ver todos
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={goToPreviousPage}
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F2ED]/14 transition-all duration-500 hover:border-[#C89A5B] hover:bg-[#C89A5B] hover:text-[#111]"
                aria-label="Página anterior de imóveis"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-500 group-hover:-translate-x-1" />
              </button>
              <button
                type="button"
                onClick={goToNextPage}
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F2ED]/14 transition-all duration-500 hover:border-[#C89A5B] hover:bg-[#C89A5B] hover:text-[#111]"
                aria-label="Próxima página de imóveis"
              >
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            className="grid gap-5 lg:grid-cols-3"
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -28 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {visibleProperties.map((property, index) => (
              <motion.article
                key={property.type}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                className="group relative min-h-[410px] overflow-hidden border border-[#F5F2ED]/10 bg-[#151515] transition-all duration-700 hover:-translate-y-1.5 hover:border-[#C89A5B]/55 sm:min-h-[440px]"
              >
                <img
                  src={property.image}
                  alt={`${property.type} em ${property.location}`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/94 via-[#050505]/32 to-transparent"></div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="mb-3 text-[12px] uppercase text-[#C89A5B]" style={{ fontFamily: 'Inter, sans-serif', letterSpacing: 0, fontWeight: 500 }}>
                    {property.type}
                  </p>
                  <div className="mb-6 flex items-center gap-2 text-[16px] text-[#F5F2ED]" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
                    <MapPin className="h-4 w-4 text-[#C89A5B]" strokeWidth={1.4} />
                    {property.location}
                  </div>

                  <div className="grid grid-cols-3 gap-3 border-t border-[#F5F2ED]/14 pt-5 text-[13px] text-[#F5F2ED]/72" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
                    <span className="flex items-center gap-2">
                      <Maximize2 className="h-4 w-4 shrink-0 text-[#C89A5B]" strokeWidth={1.4} />
                      {property.area}
                    </span>
                    <span className="flex items-center gap-2">
                      <Bath className="h-4 w-4 shrink-0 text-[#C89A5B]" strokeWidth={1.4} />
                      {property.suites}
                    </span>
                    <span className="flex items-center gap-2">
                      <Car className="h-4 w-4 shrink-0 text-[#C89A5B]" strokeWidth={1.4} />
                      {property.parking}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-9 flex items-center justify-center gap-3">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActivePage(index)}
              className={`h-1.5 rounded-full transition-all duration-500 ${activePage === index ? 'w-9 bg-[#C89A5B]' : 'w-1.5 bg-[#F5F2ED]/24 hover:bg-[#F5F2ED]/42'}`}
              aria-label={`Ir para página ${index + 1} de imóveis`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
