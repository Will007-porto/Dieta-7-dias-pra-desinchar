export default function Metodo7DLandingPage() {
  const faqItems = [
    {
      question: "Como recebo o e-book?",
      answer:
        "Após a compra, o acesso é liberado pela plataforma de pagamento escolhida. A entrega é digital.",
    },
    {
      question: "O acesso é imediato?",
      answer:
        "Sim. Após a confirmação do pagamento, a liberação acontece de forma rápida no fluxo da plataforma.",
    },
    {
      question: "Posso adaptar os alimentos?",
      answer:
        "Sim. O guia inclui substituições simples para ajudar na adaptação à rotina.",
    },
    {
      question: "Esse material substitui acompanhamento profissional?",
      answer:
        "Não. O conteúdo é informativo e não substitui orientação individual de um profissional de saúde.",
    },
    {
      question: "É indicado para iniciantes?",
      answer:
        "Sim. O material foi pensado para ser claro, prático e fácil de aplicar no dia a dia.",
    },
    {
      question: "O pagamento é único?",
      answer:
        "Sim, na proposta atual o e-book é vendido como compra única.",
    },
  ];

  const features = [
    "Cardápio completo de 7 dias",
    "Lista de compras prática",
    "Substituições simples",
    "Orientações fáceis de aplicar",
    "Dicas extras",
    "Receita bônus",
  ];

  const painPoints = [
    "Sente desconforto com a sensação frequente de inchaço",
    "Quer melhorar a alimentação, mas não sabe por onde começar",
    "Tem uma rotina corrida e precisa de algo simples",
    "Quer reduzir excessos e organizar melhor as refeições",
  ];

  const benefits = [
    "Mais clareza sobre o que consumir",
    "Mais leveza na rotina",
    "Mais praticidade para se organizar",
    "Menos improviso nas refeições",
    "Um começo simples e possível",
  ];

  const forWho = [
    "Para quem quer começar sem complicação",
    "Para quem busca mais organização alimentar",
    "Para quem quer uma proposta prática",
    "Para quem prefere instruções simples e diretas",
    "Para quem quer um plano aplicável à rotina real",
  ];

  return (
    <div className="min-h-screen bg-[#f7f5ef] text-[#1e2d24]">
      <header className="sticky top-0 z-50 border-b border-[#d9dfd3] bg-[#f7f5ef]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-[#5e6f61] uppercase">Método 7D</p>
            <p className="text-lg font-bold">7 Dias para Desinchar</p>
          </div>

          <nav className="hidden items-center gap-6 md:flex text-sm font-medium">
            <a href="#inicio" className="transition hover:opacity-70">Início</a>
            <a href="#conteudo" className="transition hover:opacity-70">O que você recebe</a>
            <a href="#autora" className="transition hover:opacity-70">Sobre</a>
            <a href="#faq" className="transition hover:opacity-70">FAQ</a>
          </nav>

          <a
            href="#comprar"
            className="rounded-2xl bg-[#2d4b36] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
          >
            Comprar agora
          </a>
        </div>
      </header>

      <main>
        <section id="inicio" className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-20">
          <div className="order-2 lg:order-1">
            <span className="inline-flex rounded-full border border-[#cdd6c8] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#5f6f61]">
              Guia digital prático
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
              Método 7D: <span className="text-[#2d4b36]">7 Dias para Desinchar</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#415246]">
              Guia prático com cardápio, lista de compras e orientações simples para começar uma rotina mais leve e organizada.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium text-[#334238]">
              {[
                "Cardápio completo de 7 dias",
                "Lista de compras prática",
                "Substituições simples",
                "Acesso digital imediato",
              ].map((item) => (
                <span key={item} className="rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-[#dde4d8]">
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                id="comprar"
                href="#LINK-DO-CHECKOUT"
                className="inline-flex items-center justify-center rounded-2xl bg-[#2d4b36] px-6 py-4 text-base font-semibold text-white shadow-sm transition hover:opacity-90"
              >
                Quero meu guia
              </a>
              <a
                href="#video"
                className="inline-flex items-center justify-center rounded-2xl border border-[#cfd8ca] bg-white px-6 py-4 text-base font-semibold text-[#2d4b36] transition hover:bg-[#f1f4ee]"
              >
                Ver como funciona
              </a>
            </div>

            <p className="mt-4 text-sm text-[#5f6f61]">
              Material digital, direto ao ponto e fácil de aplicar na rotina.
            </p>
          </div>

          <div className="order-1 flex justify-center lg:order-2">
            <div className="relative w-full max-w-md">
              <div className="absolute -left-4 top-6 h-32 w-32 rounded-full bg-[#dce6d8] blur-3xl" />
              <div className="absolute -right-2 bottom-10 h-40 w-40 rounded-full bg-[#edf1ea] blur-3xl" />
              <div className="relative rounded-[2rem] border border-[#d6ddd2] bg-white p-5 shadow-[0_20px_60px_rgba(44,63,46,0.12)]">
                <div className="mx-auto aspect-[4/5] w-full rounded-[1.5rem] bg-gradient-to-b from-[#4b6652] to-[#c9d8c4] p-6 text-white">
                  <div className="flex h-full flex-col justify-between rounded-[1.2rem] border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/80">Método 7D</p>
                      <h2 className="mt-4 text-3xl font-bold leading-tight">7 Dias para Desinchar</h2>
                      <p className="mt-3 text-sm leading-6 text-white/90">
                        Cardápio, lista de compras e orientações simples para uma rotina mais leve.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white/15 p-4 text-sm text-white/95">
                      Conteúdo prático • Acesso digital • Aplicação simples
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="video" className="border-y border-[#dde4d8] bg-white/70 py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#5f6f61]">Apresentação</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Conheça a proposta do guia</h2>
              <p className="mt-4 text-base leading-7 text-[#4b5d51]">
                Assista ao vídeo e entenda de forma rápida como o material foi pensado e para quem ele é indicado.
              </p>
            </div>

            <div className="mt-10 overflow-hidden rounded-[2rem] border border-[#d8dfd4] bg-[#eef2eb] shadow-[0_20px_60px_rgba(44,63,46,0.08)]">
              <div className="aspect-[9/16] w-full bg-[#dfe7db] md:aspect-[16/9] flex items-center justify-center text-center px-6">
                <div>
                  <p className="text-lg font-semibold text-[#2d4b36]">Área do vídeo</p>
                  <p className="mt-2 text-sm text-[#5f6f61]">
                    Substitua este bloco por um vídeo incorporado, arquivo hospedado ou embed externo.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <a
                href="#LINK-DO-CHECKOUT"
                className="inline-flex items-center justify-center rounded-2xl bg-[#2d4b36] px-6 py-4 text-base font-semibold text-white shadow-sm transition hover:opacity-90"
              >
                Comprar agora
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#5f6f61]">Identificação</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Esse guia foi pensado para quem...</h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {painPoints.map((item) => (
              <div key={item} className="rounded-[1.75rem] border border-[#d8dfd4] bg-white p-6 shadow-sm">
                <div className="mb-4 h-10 w-10 rounded-2xl bg-[#edf3ea]" />
                <p className="text-base leading-7 text-[#344239]">{item}</p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-base leading-7 text-[#536459]">
            Se você quer um começo mais claro, prático e possível, este material foi feito para isso.
          </p>
        </section>

        <section id="conteudo" className="bg-white/70 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#5f6f61]">Conteúdo</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">O que você vai encontrar no e-book</h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {features.map((item) => (
                <div key={item} className="rounded-[1.75rem] border border-[#d8dfd4] bg-white p-6 shadow-sm">
                  <div className="mb-4 h-11 w-11 rounded-2xl bg-[#edf3ea]" />
                  <h3 className="text-lg font-semibold">{item}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#55665b]">
                    Conteúdo estruturado para facilitar a aplicação prática no dia a dia.
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <a
                href="#LINK-DO-CHECKOUT"
                className="inline-flex items-center justify-center rounded-2xl bg-[#2d4b36] px-6 py-4 text-base font-semibold text-white shadow-sm transition hover:opacity-90"
              >
                Quero começar hoje
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#5f6f61]">Benefícios</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Por que esse guia pode te ajudar</h2>
              <p className="mt-5 text-base leading-8 text-[#4e6055]">
                A proposta do material é simplificar o início de uma rotina alimentar mais leve, com mais organização e menos confusão no dia a dia.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {benefits.map((item) => (
                <div key={item} className="rounded-[1.5rem] border border-[#d8dfd4] bg-white p-5 shadow-sm">
                  <p className="font-medium text-[#314037]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white/70 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#5f6f61]">Para quem é</p>
                <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Para quem este guia é ideal</h2>
                <div className="mt-6 space-y-4">
                  {forWho.map((item) => (
                    <div key={item} className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-[#dce3d7]">
                      <div className="mt-1 h-2.5 w-2.5 rounded-full bg-[#2d4b36]" />
                      <p className="text-base leading-7 text-[#3c4b41]">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] border border-[#d8dfd4] bg-[#f1f4ee] p-8 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#5f6f61]">Observação importante</p>
                <h3 className="mt-3 text-2xl font-bold">Talvez não seja para você se...</h3>
                <p className="mt-4 text-base leading-8 text-[#4f6056]">
                  Você procura algo extremamente rígido, totalmente individualizado ou substitutivo de acompanhamento profissional.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="autora" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="flex justify-center">
              <div className="flex h-80 w-72 items-center justify-center rounded-[2rem] border border-[#d8dfd4] bg-[#edf2ea] text-center shadow-sm">
                <div>
                  <p className="text-lg font-semibold text-[#2d4b36]">Foto da autora</p>
                  <p className="mt-2 text-sm text-[#5f6f61]">Substitua por imagem real</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#5f6f61]">Autora</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Quem criou este material</h2>
              <div className="mt-6 rounded-[2rem] border border-[#d8dfd4] bg-white p-8 shadow-sm">
                <h3 className="text-2xl font-bold">Vivian Lyssa Costa Porto</h3>
                <p className="mt-4 text-base leading-8 text-[#4e6055]">
                  Nutricionista formada e em fase final da graduação em Educação Física, com uma abordagem prática, acessível e aplicável à rotina real.
                </p>
                <p className="mt-4 text-base leading-8 text-[#4e6055]">
                  Ao longo da formação, percebeu que muitas pessoas têm dificuldade em manter uma alimentação saudável por receberem orientações complexas demais. Por isso, criou este material com foco em alimentos naturais, rotina real e mudanças simples que possam ser aplicadas no dia a dia.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white/70 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#5f6f61]">Prévia</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Veja um pouco do que tem dentro</h2>
              <p className="mt-4 text-base leading-7 text-[#4b5d51]">
                Um material visualmente organizado, direto ao ponto e feito para facilitar a aplicação prática.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="aspect-[4/5] rounded-[1.75rem] border border-[#d8dfd4] bg-[#eef2eb] shadow-sm flex items-center justify-center text-center p-6"
                >
                  <div>
                    <p className="text-lg font-semibold text-[#2d4b36]">Prévia {item}</p>
                    <p className="mt-2 text-sm text-[#5f6f61]">Substitua por imagens internas do e-book</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#5f6f61]">FAQ</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Perguntas frequentes</h2>
          </div>

          <div className="mt-10 space-y-4">
            {faqItems.map((item) => (
              <details key={item.question} className="group rounded-[1.5rem] border border-[#d8dfd4] bg-white p-6 shadow-sm">
                <summary className="cursor-pointer list-none text-left text-lg font-semibold text-[#2b3b31] marker:hidden">
                  <div className="flex items-center justify-between gap-4">
                    <span>{item.question}</span>
                    <span className="text-xl text-[#5f6f61] transition group-open:rotate-45">+</span>
                  </div>
                </summary>
                <p className="mt-4 text-base leading-8 text-[#516359]">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-[#2d4b36] px-6 py-12 text-center text-white shadow-[0_20px_60px_rgba(44,63,46,0.18)] sm:px-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/75">Comece hoje</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Comece hoje seus 7 dias com mais leveza</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-white/85">
              Tenha acesso ao guia digital e dê o primeiro passo com mais organização, praticidade e clareza na sua rotina.
            </p>
            <a
              href="#LINK-DO-CHECKOUT"
              className="mt-8 inline-flex items-center justify-center rounded-2xl bg-white px-6 py-4 text-base font-semibold text-[#2d4b36] shadow-sm transition hover:opacity-90"
            >
              Comprar agora
            </a>
            <p className="mt-4 text-sm text-white/75">Acesso digital • aplicação prática • conteúdo direto ao ponto</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#d9dfd3] bg-white/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
          <div className="max-w-md">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#5f6f61]">Método 7D</p>
            <h3 className="mt-2 text-xl font-bold">7 Dias para Desinchar</h3>
            <p className="mt-4 text-sm leading-7 text-[#55665b]">
              Este material tem caráter informativo e não substitui acompanhamento individualizado com profissional de saúde.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <p className="font-semibold">Institucional</p>
              <div className="mt-3 space-y-2 text-sm text-[#55665b]">
                <a href="#inicio" className="block hover:opacity-70">Início</a>
                <a href="#conteudo" className="block hover:opacity-70">O que você recebe</a>
                <a href="#faq" className="block hover:opacity-70">FAQ</a>
              </div>
            </div>

            <div>
              <p className="font-semibold">Contato</p>
              <div className="mt-3 space-y-2 text-sm text-[#55665b]">
                <a href="https://instagram.com/lyssa26v" className="block hover:opacity-70">Instagram</a>
                <a href="https://wa.me/5521966802170" className="block hover:opacity-70">WhatsApp</a>
                <a href="mailto:vivianlyssa@gmail.com" className="block hover:opacity-70">E-mail</a>
              </div>
            </div>

            <div>
              <p className="font-semibold">Legal</p>
              <div className="mt-3 space-y-2 text-sm text-[#55665b]">
                <a href="/politica-de-privacidade" className="block hover:opacity-70">Política de privacidade</a>
                <a href="/termos-de-uso" className="block hover:opacity-70">Termos de uso</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#d8dfd4] bg-[#f7f5ef]/95 p-3 backdrop-blur md:hidden">
        <a
          href="#LINK-DO-CHECKOUT"
          className="flex w-full items-center justify-center rounded-2xl bg-[#2d4b36] px-5 py-4 text-base font-semibold text-white shadow-sm"
        >
          Comprar agora
        </a>
      </div>
    </div>
  );
}
