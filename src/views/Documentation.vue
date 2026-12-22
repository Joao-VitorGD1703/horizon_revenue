<template>
  <div class="flex-1 flex text-ink max-w-content w-full mx-auto">
    <!-- Sidebar -->
    <aside class="hidden md:flex w-60 shrink-0 border-r border-line px-6 py-10 flex-col sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto" aria-label="Seções da documentação">
      <div class="eyebrow border-b border-line pb-4 mb-4">
        Horizon Docs
      </div>
      <nav class="space-y-2 flex-1 text-sm">
        <a href="#formatacao" class="block text-ink font-medium hover:text-navy-700 transition-colors py-1 rounded">Formatação do CSV</a>
        <a href="#colunas" class="block text-ink-2 hover:text-navy-700 transition-colors py-1 pl-3 rounded">Colunas obrigatórias</a>
        <a href="#exemplo" class="block text-ink-2 hover:text-navy-700 transition-colors py-1 pl-3 rounded">Exemplo de arquivo</a>
        <a href="#porque-csv" class="block text-ink font-medium hover:text-navy-700 transition-colors py-1 mt-2 rounded">Por que usar CSV?</a>
        <a href="#boas-praticas" class="block text-ink font-medium hover:text-navy-700 transition-colors py-1 rounded">Boas práticas</a>
        <a href="#precos-ajustados" class="block text-ink font-medium hover:text-navy-700 transition-colors py-1 rounded">Baixar preços ajustados</a>
        <a href="#faq" class="block text-ink font-medium hover:text-navy-700 transition-colors py-1 rounded">Perguntas frequentes</a>
        <a href="#estrategia" class="block text-ink font-medium hover:text-navy-700 transition-colors py-1 rounded">Estratégia de preços</a>
        <router-link to="/dashboard" class="block text-ink-2 hover:text-ink transition-colors mt-8 py-1 rounded">
          ← Voltar ao Dashboard
        </router-link>
      </nav>
    </aside>

    <!-- Content -->
    <div class="flex-1 min-w-0 px-5 md:px-10 py-8 md:py-10">
      <div class="max-w-3xl">

        <!-- Intro -->
        <p class="eyebrow mb-2">Documentação</p>
        <h1 class="text-[28px] md:text-[32px] font-semibold tracking-[-0.015em] mb-4 text-ink">Documentação do Horizon Revenue</h1>
        <p class="text-ink-2 mb-10 leading-relaxed text-[17px]">
          Aprenda como importar, formatar e interpretar seus dados de precificação — de um hotel, pousada ou imóvel no Airbnb — para extrair o máximo da análise de IA do Horizon Revenue.
        </p>

        <!-- Seção 1: Formatação -->
        <section id="formatacao" class="mb-14 scroll-mt-24">
          <h2 class="text-2xl font-semibold tracking-[-0.01em] mb-4 text-ink border-b border-line pb-3">Formatação do CSV</h2>
          <p class="text-ink-2 mb-6 leading-relaxed">
            O Horizon Revenue aceita arquivos no formato <strong>CSV (Comma-Separated Values)</strong> exportados diretamente de planilhas como Microsoft Excel, Google Sheets ou LibreOffice Calc. A estrutura do arquivo precisa seguir um padrão específico para que a inteligência artificial consiga interpretar corretamente os dados.
          </p>

          <h3 id="colunas" class="text-lg font-semibold text-ink mb-3 scroll-mt-24">Colunas obrigatórias</h3>
          <div class="card p-5 md:p-6 mb-6 overflow-x-auto">
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr class="border-b border-line">
                  <th class="th pb-3 pr-6">Coluna</th>
                  <th class="th pb-3 pr-6">Formato</th>
                  <th class="th pb-3">Descrição</th>
                </tr>
              </thead>
              <tbody class="text-ink-2">
                <tr class="border-b border-line">
                  <td class="py-3 pr-6 font-semibold text-ink whitespace-nowrap">Datas</td>
                  <td class="py-3 pr-6"><code class="bg-sand px-2 py-0.5 rounded text-xs text-ink">AAAA-MM-DD</code></td>
                  <td class="py-3">Data da tarifa no formato ISO. Ex: <code class="bg-sand px-1 rounded text-xs text-ink">2026-03-15</code></td>
                </tr>
                <tr class="border-b border-line">
                  <td class="py-3 pr-6 font-semibold text-ink whitespace-nowrap">Minha Hospedagem</td>
                  <td class="py-3 pr-6"><code class="bg-sand px-2 py-0.5 rounded text-xs text-ink">número</code></td>
                  <td class="py-3">Sua diária naquela data (do hotel ou do anúncio). Use ponto como separador decimal.</td>
                </tr>
                <tr>
                  <td class="py-3 pr-6 font-semibold text-ink-2 whitespace-nowrap">Concorrente X</td>
                  <td class="py-3 pr-6"><code class="bg-sand px-2 py-0.5 rounded text-xs text-ink">número</code></td>
                  <td class="py-3">Diária do concorrente naquela data — um hotel da região ou um anúncio parecido no Airbnb/Booking. Você pode ter quantas colunas de concorrentes quiser.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 id="exemplo" class="text-lg font-semibold text-ink mb-3 scroll-mt-24">Exemplo de arquivo</h3>
          <div class="bg-navy-900 rounded-card p-5 mb-4">
            <pre class="text-[#C9D2E0] text-sm overflow-x-auto font-sans tabular-nums leading-relaxed">Datas,Minha Hospedagem,Hotel Vizinho,Airbnb Centro 2Q
2026-03-01,150,145,160
2026-03-02,155,145,150
2026-03-03,180,170,175
2026-03-04,120,140,135
2026-03-05,200,195,210</pre>
          </div>
          <p class="text-ink-2 text-sm">💡 Dica: Exporte diretamente do Excel clicando em <strong>Arquivo → Salvar como → CSV UTF-8</strong>.</p>
        </section>

        <!-- Seção 2: Por que CSV -->
        <section id="porque-csv" class="mb-14 scroll-mt-24">
          <h2 class="text-2xl font-semibold tracking-[-0.01em] mb-4 text-ink border-b border-line pb-3">Por que usar CSV?</h2>
          <p class="text-ink-2 mb-4 leading-relaxed">
            O CSV é o formato mais universal e compatível para intercâmbio de dados entre sistemas. Ao contrário de formatos proprietários como <code>.xlsx</code>, o CSV pode ser aberto, editado e exportado por praticamente qualquer ferramenta — desde o mais simples editor de texto até sistemas de Revenue Management avançados.
          </p>
          <div class="grid md:grid-cols-2 gap-4">
            <div class="bg-status-fair-bg rounded-card p-5">
              <h4 class="font-semibold text-status-fair mb-2">✓ Vantagens</h4>
              <ul class="text-ink-2 text-sm space-y-1">
                <li>Compatível com Excel, Google Sheets e Calc</li>
                <li>Leve e rápido de processar</li>
                <li>Sem dependência de software específico</li>
                <li>Fácil de automatizar e integrar</li>
              </ul>
            </div>
            <div class="bg-sand rounded-card p-5">
              <h4 class="font-semibold text-navy-900 mb-2">📌 Exportando do Google Sheets</h4>
              <ol class="text-ink-2 text-sm space-y-1">
                <li>1. Abra a planilha no Google Sheets</li>
                <li>2. Clique em <strong>Arquivo → Fazer download</strong></li>
                <li>3. Escolha <strong>Valores separados por vírgulas (.csv)</strong></li>
                <li>4. Faça o upload no Horizon Revenue</li>
              </ol>
            </div>
          </div>
        </section>

        <!-- Seção 3: Boas práticas -->
        <section id="boas-praticas" class="mb-14 scroll-mt-24">
          <h2 class="text-2xl font-semibold tracking-[-0.01em] mb-4 text-ink border-b border-line pb-3">Boas práticas de coleta de dados</h2>
          <p class="text-ink-2 mb-6 leading-relaxed">
            A qualidade da análise depende diretamente da qualidade dos dados inseridos. Seguir estas práticas garante que a IA do Horizon Revenue produza recomendações precisas e acionáveis.
          </p>
          <ul class="space-y-4">
            <li class="flex items-start">
              <div class="bg-gold-100 text-gold-700 w-8 h-8 rounded-lg grid place-items-center shrink-0 mr-4 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
              </div>
              <div>
                <strong class="block font-semibold text-ink">Colete dados dos concorrentes diariamente</strong>
                <span class="text-ink-2 text-sm">O Horizon Revenue é mais eficaz quando os dados são coletados com a mesma frequência. Idealmente, registre as diárias sempre no mesmo horário — hotéis e anfitriões costumam atualizar preços com frequência, principalmente perto de feriados e eventos.</span>
              </div>
            </li>
            <li class="flex items-start">
              <div class="bg-gold-100 text-gold-700 w-8 h-8 rounded-lg grid place-items-center shrink-0 mr-4 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
              </div>
              <div>
                <strong class="block font-semibold text-ink">Compare acomodações equivalentes</strong>
                <span class="text-ink-2 text-sm">Compare sempre acomodações parecidas: no hotel, o mesmo tipo de quarto; no Airbnb, imóveis com número de quartos, capacidade de hóspedes e localização semelhantes. Comparar uma suíte master com um quarto standard — ou um studio com uma casa de 3 quartos — distorce a análise da IA.</span>
              </div>
            </li>
            <li class="flex items-start">
              <div class="bg-gold-100 text-gold-700 w-8 h-8 rounded-lg grid place-items-center shrink-0 mr-4 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
              </div>
              <div>
                <strong class="block font-semibold text-ink">Mantenha consistência nos nomes dos concorrentes</strong>
                <span class="text-ink-2 text-sm">Use sempre o mesmo nome para cada concorrente nas diferentes planilhas (ex: "Hotel Alpha" ou "Airbnb Centro 2Q" sempre, nunca "Hotel Alpha" em um mês e "H. Alpha" em outro). Isso garante que o histórico seja lido corretamente.</span>
              </div>
            </li>
            <li class="flex items-start">
              <div class="bg-gold-100 text-gold-700 w-8 h-8 rounded-lg grid place-items-center shrink-0 mr-4 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
              </div>
              <div>
                <strong class="block font-semibold text-ink">Inclua dados de períodos de alta e baixa temporada</strong>
                <span class="text-ink-2 text-sm">A IA produz insights mais robustos quando tem dados de diferentes períodos de demanda. Quanto mais histórico você fornecer, mais precisas serão as recomendações de ajuste de tarifa.</span>
              </div>
            </li>
          </ul>
        </section>

        <!-- Seção: Baixar preços ajustados -->
        <section id="precos-ajustados" class="mb-14 scroll-mt-24">
          <h2 class="text-2xl font-semibold tracking-[-0.01em] mb-4 text-ink border-b border-line pb-3">Baixar preços ajustados</h2>
          <p class="text-ink-2 mb-4 leading-relaxed">
            Depois de importar sua planilha, você pode baixar um arquivo CSV com uma sugestão de diária para cada data. O arquivo abre no Excel, Google Sheets ou LibreOffice e serve de base para você revisar e atualizar os preços no seu sistema ou anúncio.
          </p>

          <h3 id="onde-baixar" class="text-lg font-semibold text-ink mb-3 scroll-mt-24">Onde encontrar o botão</h3>
          <ul class="space-y-2 text-ink-2 text-sm mb-6 list-disc pl-5">
            <li><strong class="text-ink">No Painel:</strong> clique em <strong class="text-ink">Baixar preços ajustados</strong>, no topo da tela, ao lado do botão de importar.</li>
            <li><strong class="text-ink">No chat da IA:</strong> abra o Horizon AI (botão redondo no canto da tela) e use <strong class="text-ink">Baixar preços ajustados (CSV)</strong>, logo acima da caixa de mensagem. O arquivo é o mesmo do Painel.</li>
          </ul>

          <h3 id="como-calculamos" class="text-lg font-semibold text-ink mb-3 scroll-mt-24">Como o preço ajustado é calculado</h3>
          <p class="text-ink-2 text-sm leading-relaxed mb-3">
            O Horizon lê todos os valores da sua planilha e, para cada data, calcula a média das diárias dos concorrentes daquele dia (células vazias ou zeradas ficam de fora). O preço ajustado é essa média aproximada para o múltiplo de R$ 5 mais próximo. Exemplo: concorrentes a R$ 230 e R$ 244 dão média de R$ 237, e a sugestão fica em <strong class="text-ink">R$ 235</strong>.
          </p>
          <ul class="space-y-1.5 text-sm text-ink-2 mb-4 list-disc pl-5">
            <li><strong class="text-ink">Sua diária acima da média:</strong> a sugestão é reduzir até a média aproximada.</li>
            <li><strong class="text-ink">Sua diária abaixo da média:</strong> a sugestão é aumentar até a média aproximada.</li>
            <li><strong class="text-ink">Já na média:</strong> o valor fica igual.</li>
            <li><strong class="text-ink">Dia sem concorrentes:</strong> mantemos a sua diária, porque não há base para comparar.</li>
          </ul>
          <p class="text-ink-2 text-sm leading-relaxed mb-6">
            O arquivo traz as colunas <code class="bg-sand px-1 rounded text-xs">Data</code>, <code class="bg-sand px-1 rounded text-xs">Minha diária atual</code>, <code class="bg-sand px-1 rounded text-xs">Média dos concorrentes</code>, <code class="bg-sand px-1 rounded text-xs">Preço ajustado sugerido</code>, <code class="bg-sand px-1 rounded text-xs">Variação sugerida (%)</code>, <code class="bg-sand px-1 rounded text-xs">Situação</code> e uma coluna por concorrente. As cores do Painel continuam usando a faixa de −15% a +20% da média para destacar os dias mais distantes do mercado.
          </p>

          <div class="bg-gold-100/60 border border-gold-500/40 rounded-card p-5">
            <h4 class="font-semibold text-ink mb-2">Os preços mudam o tempo todo</h4>
            <p class="text-ink-2 text-sm leading-relaxed">
              Demanda, feriados, eventos e a própria concorrência mudam o mercado a cada dia, então uma sugestão que faz sentido hoje pode não fazer amanhã. Os preços ajustados e as respostas da IA são um ponto de partida e podem conter imprecisões. Revise sempre os valores, considere o que você conhece do seu negócio (custos, estadia mínima, reformas, eventos locais) e importe dados novos com frequência para manter as sugestões atualizadas. Por isso esse aviso fica sempre visível no Painel e no chat da IA.
            </p>
          </div>
        </section>

        <!-- Seção 4: FAQ -->
        <section id="faq" class="mb-14 scroll-mt-24">
          <h2 class="text-2xl font-semibold tracking-[-0.01em] mb-4 text-ink border-b border-line pb-3">Perguntas frequentes</h2>
          <div class="space-y-4">

            <details class="card p-5 group">
              <summary class="font-semibold text-ink cursor-pointer select-none flex justify-between items-center gap-4 rounded">
                Quantos concorrentes posso monitorar?
                <span class="text-ink-3 text-xs group-open:rotate-180 transition-transform" aria-hidden="true">▼</span>
              </summary>
              <p class="mt-3 text-ink-2 text-sm leading-relaxed">
                No plano Premium, não há limite. Você pode adicionar quantas colunas de concorrentes precisar. O gráfico se adapta automaticamente e a IA considera todos eles na análise. Recomendamos monitorar entre 3 e 8 concorrentes diretos para análises mais focadas.
              </p>
            </details>

            <details class="card p-5 group">
              <summary class="font-semibold text-ink cursor-pointer select-none flex justify-between items-center gap-4 rounded">
                Posso importar planilhas do Excel (.xlsx) diretamente?
                <span class="text-ink-3 text-xs group-open:rotate-180 transition-transform" aria-hidden="true">▼</span>
              </summary>
              <p class="mt-3 text-ink-2 text-sm leading-relaxed">
                O sistema atualmente processa arquivos CSV. Para usar uma planilha Excel, exporte-a em formato CSV antes de fazer o upload: no Excel, use <strong>Arquivo → Salvar como → CSV UTF-8 (delimitado por vírgulas)</strong>. O processo leva menos de 30 segundos.
              </p>
            </details>

            <details class="card p-5 group">
              <summary class="font-semibold text-ink cursor-pointer select-none flex justify-between items-center gap-4 rounded">
                O que as cores na tabela de dados significam?
                <span class="text-ink-3 text-xs group-open:rotate-180 transition-transform" aria-hidden="true">▼</span>
              </summary>
              <p class="mt-3 text-ink-2 text-sm leading-relaxed">
                Na tabela de dados do Painel, a coluna "Minha Hospedagem" é colorida de acordo com sua posição em relação à média dos concorrentes:
              </p>
              <ul class="mt-2 space-y-1.5 text-sm text-ink-2">
                <li><span class="inline-block rounded-md px-2 py-0.5 font-semibold bg-status-high-bg text-status-high">Terracota</span> — Sua diária está mais de 20% acima da média. Risco de perder reservas.</li>
                <li><span class="inline-block rounded-md px-2 py-0.5 font-semibold bg-status-low-bg text-status-low">Âmbar</span> — Sua diária está mais de 15% abaixo da média. Você pode estar deixando receita na mesa.</li>
                <li><span class="inline-block rounded-md px-2 py-0.5 font-semibold bg-status-fair-bg text-status-fair">Verde</span> — Sua diária está competitiva, dentro da faixa saudável de mercado.</li>
              </ul>
            </details>

            <details class="card p-5 group">
              <summary class="font-semibold text-ink cursor-pointer select-none flex justify-between items-center gap-4 rounded">
                Meus dados de diárias ficam salvos no sistema?
                <span class="text-ink-3 text-xs group-open:rotate-180 transition-transform" aria-hidden="true">▼</span>
              </summary>
              <p class="mt-3 text-ink-2 text-sm leading-relaxed">
                Atualmente, os dados são processados localmente no seu navegador durante a sessão. Ao fechar a aba ou fazer logout, os dados não persistem. Recomendamos manter sua planilha CSV organizada e atualizada para importar sempre que necessário.
              </p>
            </details>

          </div>
        </section>

        <!-- Seção 5: Estratégia de preços -->
        <section id="estrategia" class="mb-10 scroll-mt-24">
          <h2 class="text-2xl font-semibold tracking-[-0.01em] mb-4 text-ink border-b border-line pb-3">Conceitos de estratégia de preços</h2>
          <p class="text-ink-2 mb-6 leading-relaxed">
            Para interpretar melhor as recomendações da IA, é importante entender alguns conceitos de Revenue Management — válidos tanto para hotéis quanto para imóveis de temporada.
          </p>

          <div class="space-y-4">
            <div class="card p-5">
              <h4 class="font-semibold text-ink mb-2">RevPAR — Receita por Noite Disponível</h4>
              <p class="text-ink-2 text-sm leading-relaxed">
                O RevPAR (Revenue Per Available Room) é a principal métrica de eficiência de uma hospedagem. Calculado como <strong>Diária Média × Taxa de Ocupação</strong>, ele mostra quanto cada noite disponível — de um quarto de hotel ou de um imóvel no Airbnb — gera de receita. O objetivo do Horizon Revenue é maximizar esse número, não apenas a ocupação ou o preço isoladamente.
              </p>
            </div>
            <div class="card p-5">
              <h4 class="font-semibold text-ink mb-2">Precificação Dinâmica</h4>
              <p class="text-ink-2 text-sm leading-relaxed">
                Ao contrário de uma tarifa fixa, a precificação dinâmica ajusta os preços com base em variáveis como demanda do mercado, disponibilidade dos concorrentes, sazonalidade e antecedência da reserva. É o que plataformas como Airbnb e Booking incentivam e o que grandes redes hoteleiras praticam: hospedagens com precificação dinâmica costumam faturar mais do que as que mantêm o mesmo preço o ano todo.
              </p>
            </div>
            <div class="card p-5">
              <h4 class="font-semibold text-ink mb-2">Janela de Reserva (Booking Window)</h4>
              <p class="text-ink-2 text-sm leading-relaxed">
                É o período entre a data da reserva e a data do check-in. Reservas feitas com muita antecedência geralmente aceitam tarifas mais altas. Noites vazias de última hora costumam exigir descontos — no Airbnb, um calendário vazio perto da data também pode reduzir sua visibilidade. A IA do Horizon considera esse padrão ao recomendar ajustes de preço futuros.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  </div>
</template>

<script setup>
</script>
