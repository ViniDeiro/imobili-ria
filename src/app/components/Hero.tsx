import { ArrowRight, Clock, LockKeyhole, Phone, ShieldCheck } from 'lucide-react';

const heroBenefits = [
  {
    icon: Clock,
    label: 'Resposta em',
    detail: 'menos de 5 min',
  },
  {
    icon: ShieldCheck,
    label: 'Negociação segura',
    detail: 'e transparente',
  },
  {
    icon: LockKeyhole,
    label: 'Documentação',
    detail: 'sem complicação',
  },
];

const heroStats = [
  {
    value: '+7 anos',
    label: 'de mercado',
  },
  {
    value: '+1.200',
    label: 'negócios realizados',
  },
  {
    value: 'Atendimento',
    label: '100% humanizado',
  },
];

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#11100E] text-[#F6F1EB]">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("/ChatGPT Image 1 de jun. de 2026, 19_22_37.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
        }}
      >
        <div className="absolute inset-0 bg-[#0B0907]/28"></div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(0,0,0,.9) 0%, rgba(0,0,0,.74) 35%, rgba(0,0,0,.34) 60%, rgba(0,0,0,.16) 100%)',
          }}
        ></div>
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0F0D0B]/90 to-transparent"></div>
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-7 lg:px-8">
          <a
            href="#"
            className="text-[18px] uppercase text-[#F6F1EB]"
            style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 500, letterSpacing: 0 }}
          >
            Prime Imóveis
          </a>

          <nav className="hidden items-center gap-9 text-[14px] text-[#F6F1EB]/76 md:flex" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400 }}>
            <a href="#imoveis" className="transition-colors hover:text-[#C89A5B]">
              Imóveis
            </a>
            <a href="#sobre" className="transition-colors hover:text-[#C89A5B]">
              Sobre
            </a>
            <a href="#contato" className="transition-colors hover:text-[#C89A5B]">
              Contato
            </a>
          </nav>

          <a
            href="https://wa.me/5511999999999"
            className="hidden rounded-[4px] border border-[#C89A5B]/70 px-5 py-3 text-[13px] uppercase text-[#F6F1EB] transition-all hover:bg-[#C89A5B] hover:text-[#19130C] sm:inline-flex"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, letterSpacing: 0 }}
          >
            Falar com especialista
          </a>
        </header>

        <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-6 pb-10 pt-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-8 lg:pt-4">
          <div className="max-w-[720px]">
            <div
              className="mb-9 flex items-center gap-4 text-[12px] uppercase text-[#B48B57] sm:text-[13px]"
              style={{ fontFamily: 'Inter, sans-serif', letterSpacing: 0 }}
            >
              <span className="h-px w-7 bg-[#B48B57]/70"></span>
              Imóveis selecionados
            </div>

            <h1
              className="max-w-[640px] text-[32px] leading-[1.08] text-[#F7F1E8] sm:text-[43px] lg:text-[56px] xl:text-[63px]"
              style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 500, letterSpacing: 0 }}
            >
              Seu novo imóvel,
              <br />
              sem burocracia.
              <span
                className="mt-2 block text-[27px] italic leading-[1.06] text-[#C89A5B] sm:text-[36px] lg:text-[47px] xl:text-[52px]"
                style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 400, letterSpacing: 0 }}
              >
                Com atendimento imediato.
              </span>
            </h1>

            <p
              className="mt-12 max-w-[620px] text-[18px] leading-[1.6] text-[#E9E0D3]/82 sm:text-[20px] lg:text-[22px]"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
            >
              Encontre, negocie e feche seu imóvel com suporte rápido do início ao fim.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="https://wa.me/5511999999999"
                className="inline-flex min-h-[58px] items-center justify-center gap-4 rounded-[4px] bg-[#C89B55] px-8 py-4 text-[15px] uppercase text-[#19130C] transition-all duration-200 hover:bg-[#D6AD69] sm:text-[16px]"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, letterSpacing: 0 }}
              >
                Falar com um especialista
                <ArrowRight className="h-5 w-5" />
              </a>

              <a
                href="tel:+551140004000"
                className="inline-flex min-h-[58px] items-center justify-center gap-4 rounded-[4px] border border-[#F6F1EB]/28 bg-[#F6F1EB]/5 px-8 py-4 text-[16px] text-[#F6F1EB]/82 backdrop-blur-sm transition-all duration-200 hover:bg-[#F6F1EB]/12"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
              >
                <Phone className="h-5 w-5" />
                (11) 4000-4000
              </a>
            </div>
          </div>

          <div className="grid gap-[42px] border-l border-[#F6F1EB]/16 pl-7 lg:justify-self-end">
            {heroBenefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div key={benefit.label} className="flex items-start gap-5">
                  <Icon className="mt-1 h-8 w-8 text-[#F6F1EB]/76" strokeWidth={1.4} />
                  <div className="text-[17px] leading-[1.45] text-[#F6F1EB]/80" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
                    <div>{benefit.label}</div>
                    <div>{benefit.detail}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-t border-[#F6F1EB]/16 bg-[#0F0D0B]/72 backdrop-blur-sm">
          <div className="mx-auto grid max-w-7xl gap-7 px-6 py-9 sm:grid-cols-3 lg:px-8">
            {heroStats.map((stat, index) => (
              <div
                key={stat.label}
                className={`px-0 sm:px-10 ${index > 0 ? 'sm:border-l sm:border-[#F6F1EB]/14' : ''}`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                <div className="text-[14px] uppercase text-[#B48B57] sm:text-[16px]" style={{ letterSpacing: 0, fontWeight: 500 }}>
                  {stat.value}
                </div>
                <div className="mt-3 text-[15px] uppercase text-[#F6F1EB]/72 sm:text-[18px]" style={{ letterSpacing: 0, fontWeight: 300 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
