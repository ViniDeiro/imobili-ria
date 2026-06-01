import { motion } from 'motion/react';
import { ArrowUpRight, FileCheck2, Handshake, Plus, Search, Sparkles } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Entendemos o que você busca',
    description: 'Mapeamos localização, estilo de vida, orçamento e prioridades reais.',
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'Apresentamos as melhores opções',
    description: 'Curadoria objetiva com imóveis compatíveis, sem excesso de visitas.',
  },
  {
    number: '03',
    icon: Handshake,
    title: 'Negociação segura e transparente',
    description: 'Conduzimos propostas, contrapropostas e condições com clareza.',
  },
  {
    number: '04',
    icon: FileCheck2,
    title: 'Suporte até a entrega das chaves',
    description: 'Acompanhamento documental, assinatura e pós-fechamento.',
  },
];

export function ProcessSection() {
  return (
    <section id="sobre" className="bg-[#BFAF73] px-6 py-24 text-[#15120D] lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-5 text-[13px] uppercase" style={{ fontFamily: 'Inter, sans-serif', letterSpacing: 0, fontWeight: 600 }}>
            Como funciona
          </p>
          <h2 className="mb-7 max-w-[480px] text-[42px] leading-[1.02] md:text-[58px]" style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 500, letterSpacing: 0 }}>
            Simples, rápido e seguro
          </h2>
          <p className="max-w-[480px] text-[18px] leading-[1.75] text-[#2A251B]/76" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
            Uma jornada consultiva para encontrar imóveis de alto padrão com menos ruído, mais clareza e acompanhamento próximo em cada decisão.
          </p>

          <a
            href="#contato"
            className="group mt-10 inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#15120D]/45 transition-all duration-500 hover:rotate-90 hover:bg-[#15120D] hover:text-[#BFAF73]"
            aria-label="Saiba mais sobre o processo"
          >
            <Plus className="h-6 w-6" strokeWidth={1.5} />
          </a>
        </motion.div>

        <div className="grid gap-0 md:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`group min-h-[330px] px-0 py-8 md:px-7 ${index > 0 ? 'md:border-l md:border-[#15120D]/20' : ''}`}
              >
                <div className="mb-10 flex items-center justify-between">
                  <span className="text-[15px] text-[#15120D]/60" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}>
                    {step.number}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#15120D]/50 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                <Icon className="mb-9 h-8 w-8 text-[#15120D]" strokeWidth={1.25} />

                <h3 className="mb-5 text-[22px] leading-[1.12]" style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 500, letterSpacing: 0 }}>
                  {step.title}
                </h3>
                <p className="text-[14px] leading-[1.75] text-[#2A251B]/72" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
                  {step.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
