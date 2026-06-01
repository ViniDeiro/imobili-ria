import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';

const testimonials = [
  {
    text: 'A curadoria foi precisa. Visitamos menos imóveis e encontramos exatamente o que procurávamos em duas semanas.',
    name: 'Marina Albuquerque',
    role: 'Diretora financeira',
  },
  {
    text: 'A negociação foi conduzida com muita transparência. Senti segurança em cada etapa, da proposta à assinatura.',
    name: 'Ricardo Figueiredo',
    role: 'Empresário',
  },
  {
    text: 'O atendimento é discreto, rápido e humano. Foi a primeira experiência imobiliária que realmente pareceu premium.',
    name: 'Laura Martins',
    role: 'Arquiteta',
  },
];

export function Testimonials() {
  return (
    <section className="bg-[#0D0D0D] px-6 py-28 text-[#F5F2ED] lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p className="mb-4 text-[13px] uppercase text-[#C89A5B]" style={{ fontFamily: 'Inter, sans-serif', letterSpacing: 0, fontWeight: 500 }}>
              Depoimentos
            </p>
            <h2 className="text-[42px] leading-[1.05] md:text-[56px]" style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 500, letterSpacing: 0 }}>
              Quem confia, recomenda
            </h2>
          </div>

          <div className="flex gap-3">
            <button className="group flex h-12 w-12 items-center justify-center rounded-full border border-[#F5F2ED]/18 transition-all duration-500 hover:border-[#C89A5B] hover:bg-[#C89A5B] hover:text-[#111]">
              <ArrowLeft className="h-4 w-4 transition-transform duration-500 group-hover:-translate-x-1" />
            </button>
            <button className="group flex h-12 w-12 items-center justify-center rounded-full border border-[#F5F2ED]/18 transition-all duration-500 hover:border-[#C89A5B] hover:bg-[#C89A5B] hover:text-[#111]">
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.72, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-[360px] border border-[#F5F2ED]/10 bg-[#141414] p-8 transition-all duration-700 hover:-translate-y-1 hover:border-[#C89A5B]/45"
            >
              <Quote className="mb-12 h-12 w-12 fill-[#C89A5B] text-[#C89A5B]" strokeWidth={1.2} />
              <p className="mb-12 text-[22px] italic leading-[1.55] text-[#F5F2ED]/86" style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 500, letterSpacing: 0 }}>
                {testimonial.text}
              </p>

              <div className="border-t border-[#F5F2ED]/12 pt-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                <p className="text-[15px] text-[#F5F2ED]" style={{ fontWeight: 500 }}>
                  {testimonial.name}
                </p>
                <p className="mt-2 text-[14px] text-[#F5F2ED]/52" style={{ fontWeight: 300 }}>
                  {testimonial.role}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
