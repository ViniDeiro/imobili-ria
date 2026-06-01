import { motion } from 'motion/react';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const navLinks = ['Imóveis', 'Sobre', 'Processo', 'Depoimentos'];

export function Footer() {
  return (
    <footer id="contato" className="bg-[#0D0D0D] px-6 pb-8 pt-24 text-[#F5F2ED] lg:px-8">
      <motion.div
        className="mx-auto max-w-7xl"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="grid gap-14 border-b border-[#F5F2ED]/12 pb-16 lg:grid-cols-[1.15fr_0.7fr_0.9fr_1fr]">
          <div>
            <a href="#" className="text-[34px] text-[#F5F2ED]" style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 500, letterSpacing: 0 }}>
              BIRCH
            </a>
            <p className="mt-7 max-w-[360px] text-[15px] leading-[1.8] text-[#F5F2ED]/58" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
              Curadoria imobiliária de alto padrão para quem busca comprar, negociar e decidir com discrição, segurança e tempo bem investido.
            </p>

            <div className="mt-9 flex gap-3">
              {[Instagram, Facebook, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="flex h-11 w-11 items-center justify-center border border-[#F5F2ED]/12 text-[#F5F2ED]/70 transition-all duration-500 hover:-translate-y-1 hover:border-[#C89A5B] hover:bg-[#C89A5B] hover:text-[#111]"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-7 text-[13px] uppercase text-[#C89A5B]" style={{ fontFamily: 'Inter, sans-serif', letterSpacing: 0, fontWeight: 500 }}>
              Navegação
            </h3>
            <div className="grid gap-4">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-[15px] text-[#F5F2ED]/62 transition-colors duration-500 hover:text-[#C89A5B]"
                  style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-7 text-[13px] uppercase text-[#C89A5B]" style={{ fontFamily: 'Inter, sans-serif', letterSpacing: 0, fontWeight: 500 }}>
              Contato
            </h3>
            <div className="grid gap-5 text-[15px] text-[#F5F2ED]/62" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
              <a href="tel:+551140004000" className="flex gap-3 transition-colors duration-500 hover:text-[#C89A5B]">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.4} />
                (11) 4000-4000
              </a>
              <a href="mailto:contato@birch.com.br" className="flex gap-3 transition-colors duration-500 hover:text-[#C89A5B]">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.4} />
                contato@birch.com.br
              </a>
              <p className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.4} />
                Av. Brigadeiro Faria Lima, 3477<br />São Paulo - SP
              </p>
            </div>
          </div>

          <div>
            <h3 className="mb-7 text-[13px] uppercase text-[#C89A5B]" style={{ fontFamily: 'Inter, sans-serif', letterSpacing: 0, fontWeight: 500 }}>
              Newsletter
            </h3>
            <p className="mb-6 text-[15px] leading-[1.75] text-[#F5F2ED]/58" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
              Receba novas oportunidades selecionadas antes da abertura ao mercado.
            </p>
            <form className="flex border border-[#F5F2ED]/14 bg-[#151515]">
              <input
                type="email"
                placeholder="Seu e-mail"
                className="min-w-0 flex-1 bg-transparent px-5 py-4 text-[14px] text-[#F5F2ED] outline-none placeholder:text-[#F5F2ED]/38"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
              />
              <button
                type="submit"
                className="bg-[#C89A5B] px-6 text-[13px] uppercase text-[#111] transition-colors duration-500 hover:bg-[#D7AE71]"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, letterSpacing: 0 }}
              >
                Enviar
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-8 text-[13px] text-[#F5F2ED]/42 md:flex-row md:items-center md:justify-between" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
          <p>© 2026 BIRCH. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors duration-500 hover:text-[#C89A5B]">
              Política de privacidade
            </a>
            <a href="#" className="transition-colors duration-500 hover:text-[#C89A5B]">
              Termos de uso
            </a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
