import { Zap, Headphones, FileCheck, UserCheck, Shield, TrendingUp } from 'lucide-react';

export function Differentials() {
  const features = [
    {
      icon: Zap,
      title: 'Atendimento em poucos minutos',
      description: 'Nossa equipe responde suas dúvidas em tempo real, sem espera.'
    },
    {
      icon: Headphones,
      title: 'Especialistas dedicados',
      description: 'Cada cliente tem um consultor exclusivo do início ao fim.'
    },
    {
      icon: FileCheck,
      title: 'Processo simplificado',
      description: 'Reduzimos a burocracia para você focar no que importa.'
    },
    {
      icon: UserCheck,
      title: 'Acompanhamento completo',
      description: 'Estamos com você em cada etapa da jornada.'
    },
    {
      icon: Shield,
      title: 'Suporte antes, durante e depois',
      description: 'Nosso compromisso não acaba no fechamento do negócio.'
    },
    {
      icon: TrendingUp,
      title: 'Aprovação de crédito facilitada',
      description: 'Parceiros financeiros para acelerar seu financiamento.'
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-foreground mb-4" style={{ fontWeight: 600 }}>
            Por que escolher a gente?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experiência completa focada em velocidade, transparência e suporte humanizado.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-8 border border-border hover:border-accent transition-all duration-300 hover:shadow-lg"
            >
              <div className="w-14 h-14 rounded-xl bg-[#DDE8F2] flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-[#E07856]" />
              </div>
              <h3 className="text-xl text-foreground mb-3" style={{ fontWeight: 600 }}>
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
