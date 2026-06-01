import { Search, MessageCircle, Headphones, CheckCircle } from 'lucide-react';

export function ProcessTimeline() {
  const steps = [
    {
      icon: Search,
      title: 'Escolha seu imóvel',
      description: 'Navegue por nossa seleção ou conte-nos o que procura.'
    },
    {
      icon: MessageCircle,
      title: 'Fale com um especialista',
      description: 'Resposta em minutos, atendimento personalizado.'
    },
    {
      icon: Headphones,
      title: 'Receba suporte completo',
      description: 'Acompanhamento em visitas, documentação e financiamento.'
    },
    {
      icon: CheckCircle,
      title: 'Feche negócio com segurança',
      description: 'Processo transparente do início ao fim.'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-foreground mb-4" style={{ fontWeight: 600 }}>
            Processo simplificado
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Em 4 passos simples, do primeiro contato até as chaves na mão.
          </p>
        </div>

        <div className="relative">
          <div className="absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-[#DDE8F2] via-[#D9B8A5] to-[#E07856] hidden lg:block"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center relative">
                <div className="w-20 h-20 rounded-2xl bg-[#DDE8F2] flex items-center justify-center mb-6 relative z-10 border-4 border-white shadow-lg">
                  <step.icon className="w-10 h-10 text-[#E07856]" />
                </div>

                <div className="absolute top-8 -right-4 w-8 h-8 rounded-full bg-white border-2 border-[#E07856] flex items-center justify-center text-sm text-[#E07856] z-20 hidden lg:flex" style={{ fontWeight: 600 }}>
                  {index + 1}
                </div>

                <h3 className="text-xl text-foreground mb-3" style={{ fontWeight: 600 }}>
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
