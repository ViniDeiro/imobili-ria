import { Home, Users, Clock, Star } from 'lucide-react';

export function CredibilityBar() {
  const stats = [
    { icon: Home, label: 'Imóveis disponíveis', value: '1.247' },
    { icon: Users, label: 'Clientes atendidos', value: '3.892' },
    { icon: Clock, label: 'Tempo médio de resposta', value: '4 min' },
    { icon: Star, label: 'Avaliação média', value: '4.9/5' },
  ];

  return (
    <section className="bg-white border-b border-border py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-[#DDE8F2] flex items-center justify-center mb-3">
                <stat.icon className="w-6 h-6 text-[#E07856]" />
              </div>
              <div className="text-3xl text-foreground mb-1" style={{ fontWeight: 600 }}>
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
