import { useState, useEffect } from 'react';
import { MessageCircle, Clock, CheckCircle, TrendingUp, Bell, History } from 'lucide-react';

export function CRMSection() {
  const [activeLeads, setActiveLeads] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLeads(prev => (prev + 1) % 24);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const leads = [
    { name: 'Maria Santos', status: 'Em atendimento', time: '2 min atrás', stage: 'Negociação' },
    { name: 'João Silva', status: 'Aguardando resposta', time: '5 min atrás', stage: 'Visita agendada' },
    { name: 'Ana Costa', status: 'Proposta enviada', time: '12 min atrás', stage: 'Documentação' },
    { name: 'Pedro Oliveira', status: 'Em atendimento', time: '18 min atrás', stage: 'Primeira conversa' },
  ];

  const pipeline = [
    { stage: 'Novo contato', count: 47, color: 'bg-[#DDE8F2]' },
    { stage: 'Em negociação', count: 23, color: 'bg-[#D9B8A5]' },
    { stage: 'Proposta enviada', count: 15, color: 'bg-[#E8DDD1]' },
    { stage: 'Fechado', count: 8, color: 'bg-[#E07856]' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E07856]/10 border border-[#E07856]/20 mb-6">
            <TrendingUp className="w-4 h-4 text-[#E07856]" />
            <span className="text-sm text-[#E07856]" style={{ fontWeight: 500 }}>
              CRM Inteligente
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl text-foreground mb-4" style={{ fontWeight: 600 }}>
            Tecnologia que acelera sua conquista
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Nossa equipe utiliza um sistema inteligente de acompanhamento para garantir respostas rápidas e suporte contínuo em cada etapa.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl text-foreground" style={{ fontWeight: 600 }}>
                Leads em tempo real
              </h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#E07856] animate-pulse"></div>
                <span className="text-sm text-muted-foreground">Ao vivo</span>
              </div>
            </div>

            <div className="space-y-3">
              {leads.map((lead, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border hover:border-accent transition-all"
                >
                  <div className="w-10 h-10 rounded-full bg-[#DDE8F2] flex items-center justify-center flex-shrink-0">
                    <span className="text-sm text-[#E07856]" style={{ fontWeight: 600 }}>
                      {lead.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-foreground truncate" style={{ fontWeight: 500 }}>
                        {lead.name}
                      </p>
                      <span className="text-xs px-2 py-1 rounded-full bg-[#DDE8F2] text-foreground whitespace-nowrap">
                        {lead.stage}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {lead.time}
                      </span>
                      <span>• {lead.status}</span>
                    </div>
                  </div>
                  <MessageCircle className="w-5 h-5 text-[#E07856] flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
              <h3 className="text-xl text-foreground mb-6" style={{ fontWeight: 600 }}>
                Pipeline visual
              </h3>
              <div className="space-y-4">
                {pipeline.map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-foreground" style={{ fontWeight: 500 }}>
                        {item.stage}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {item.count} leads
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-background overflow-hidden">
                      <div
                        className={`h-full ${item.color} transition-all duration-500`}
                        style={{ width: `${(item.count / 47) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-card rounded-xl border border-border p-6 text-center">
                <Bell className="w-6 h-6 text-[#E07856] mx-auto mb-2" />
                <p className="text-xs text-muted-foreground mb-1">Alertas</p>
                <p className="text-2xl text-foreground" style={{ fontWeight: 600 }}>12</p>
              </div>
              <div className="bg-card rounded-xl border border-border p-6 text-center">
                <CheckCircle className="w-6 h-6 text-[#E07856] mx-auto mb-2" />
                <p className="text-xs text-muted-foreground mb-1">Atendidos hoje</p>
                <p className="text-2xl text-foreground" style={{ fontWeight: 600 }}>34</p>
              </div>
              <div className="bg-card rounded-xl border border-border p-6 text-center">
                <History className="w-6 h-6 text-[#E07856] mx-auto mb-2" />
                <p className="text-xs text-muted-foreground mb-1">Histórico</p>
                <p className="text-2xl text-foreground" style={{ fontWeight: 600 }}>892</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
