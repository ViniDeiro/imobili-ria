import { MessageCircle, Phone, Mail } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#2D2A26] to-[#3D3935] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#E07856] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#DDE8F2] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl lg:text-6xl text-[#F6F1EB] mb-6" style={{ fontWeight: 600 }}>
          Pronto para encontrar seu próximo imóvel?
        </h2>

        <p className="text-2xl text-[#E8DDD1] mb-4">
          Nossa equipe responde em minutos.
        </p>

        <p className="text-lg text-[#D9B8A5] mb-12">
          Atendimento humanizado, rápido e sem burocracia.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="https://wa.me/5511999999999"
            className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-[#E07856] text-white rounded-xl hover:bg-[#D06745] transition-all duration-200 shadow-xl hover:shadow-2xl hover:scale-105"
            style={{ fontWeight: 500 }}
          >
            <MessageCircle className="w-6 h-6" />
            Receber atendimento agora
          </a>

          <a
            href="#form"
            className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-white/10 backdrop-blur-sm text-[#F6F1EB] border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-200"
            style={{ fontWeight: 500 }}
          >
            <Mail className="w-6 h-6" />
            Preencher formulário
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 pt-8 border-t border-white/10">
          <div className="flex items-center gap-3 text-[#E8DDD1]">
            <Phone className="w-5 h-5 text-[#E07856]" />
            <span>(11) 4000-4000</span>
          </div>
          <div className="flex items-center gap-3 text-[#E8DDD1]">
            <Mail className="w-5 h-5 text-[#E07856]" />
            <span>contato@imobiliaria.com.br</span>
          </div>
        </div>
      </div>
    </section>
  );
}
