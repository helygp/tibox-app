# Tibox — User Stories / Backlog

> Documento de handoff para desenvolvimento. Derivado da Especificação Funcional do protótipo v0.1.
> Formato: **Como** [perfil], **quero** [ação], **para** [valor]. Cada story traz critérios de aceite (CA) e notas técnicas.

**Perfis:**
- **Remetente** — quem cria e envia o presente (usuário logado).
- **Destinatário** — quem recebe (sem login, via link público).
- **Parceiro** — negócio local (lead B2B).
- **Sistema/Admin** — backend, integrações, time interno.

**Legenda de prioridade:** 🟢 MVP · 🟡 Pós-MVP · 🔵 Futuro
**Estimativa:** P (pequeno) · M (médio) · G (grande) · GG (muito grande)

---

## Épico 0 — Fundação & Transversais

### TB-001 · Autenticação 🟢 `G`
**Como** remetente, **quero** entrar com Google ou email, **para** acessar minha conta e meus presentes.
- **CA1:** Login com Google (OAuth) cria/recupera a conta e abre a Home.
- **CA2:** Login com email (magic link ou senha) funciona como alternativa.
- **CA3:** Sessão persiste entre aberturas do app até logout.
- **CA4:** Aceite dos Termos é registrado no primeiro acesso.
- **Notas:** OAuth real; tela 01 do protótipo.

### TB-002 · Tema claro/escuro 🟢 `P`
**Como** usuário, **quero** alternar entre tema claro e escuro, **para** usar o app do meu jeito.
- **CA1:** Toggle alterna o tema instantaneamente.
- **CA2:** Preferência é persistida (vinculada à conta quando logado, local quando não).

### TB-003 · Navegação principal 🟢 `P`
**Como** remetente, **quero** uma navegação inferior com Início, Criar, Agenda e Perfil, **para** circular pelo app.
- **CA1:** 4 abas; "Criar" em destaque central abre o fluxo de criação.
- **CA2:** Barra visível em Home, Agenda e Perfil; oculta nas etapas de criação e na página do destinatário.

### TB-004 · Persistência do presente em criação (rascunho) 🟢 `M`
**Como** remetente, **quero** que meus dados sejam salvos ao longo das etapas, **para** não perder o progresso.
- **CA1:** Campos preenchidos em qualquer etapa persistem ao avançar/voltar.
- **CA2:** Sair e voltar retoma o rascunho do presente.
- **CA3:** Um presente só é "finalizado" após a geração.

---

## Épico A — Jornada do Remetente (criar & enviar)

### TB-010 · Home com card de criação 🟢 `M`
**Como** remetente, **quero** uma Home com atalho para criar presente, **para** começar rápido.
- **CA1:** Saudação personalizada + avatar.
- **CA2:** Card-herói "Crie um presente que emociona" inicia a Etapa 1.

### TB-011 · Lista "Seus presentes" 🟢 `M`
**Como** remetente, **quero** ver meus presentes enviados e seus status, **para** acompanhá-los.
- **CA1:** Lista com nome do destinatário, data e status **Agendado / Aberto / Entregue**.
- **CA2:** "Ver todos" abre o histórico completo.
- **CA3:** Status reflete o estado real (agendamento, abertura, entrega física).

### TB-012 · Aniversários próximos 🟡 `M`
**Como** remetente, **quero** ver aniversários próximos, **para** lembrar de presentear.
- **CA1:** Carrossel com pessoas e contagem de dias.
- **CA2:** Link leva à Agenda.
- **Notas:** depende de fonte de contatos/agenda (TB-040).

### TB-013 · Criar · Etapa 1 — Destinatário 🟢 `M`
**Como** remetente, **quero** informar para quem é o presente, **para** personalizá-lo.
- **CA1:** Campos Nome, Aniversário (data) e Relação (Amigo/Família/Colega/Amor/Outro).
- **CA2:** Botão "Continuar" desabilitado até **Nome + Relação** preenchidos.
- **CA3:** Barra de progresso mostra etapa 1/4.

### TB-014 · Criar · Etapa 2 — Mídia 🟢 `G`
**Como** remetente, **quero** adicionar fotos ou um vídeo, **para** contar a história.
- **CA1:** Grade de **até 9 fotos** ou 1 vídeo curto.
- **CA2:** Opções "Tirar foto agora" (câmera) e "Escolher da galeria" (upload).
- **CA3:** Contador X/9; upload com armazenamento seguro e validação de tamanho/formato.
- **CA4:** Possível remover/reordenar itens.
- **Notas:** upload + storage reais; limites e compressão.

### TB-015 · Criar · Etapa 3 — Tipo de presente 🟢 `G`
**Como** remetente, **quero** escolher o tipo de presente, **para** definir o que será entregue.
- **CA1:** 5 tipos: Digital (grátis), + Flores, + Bolo, + Experiência (bloqueável), + Presente físico.
- **CA2:** Cada tipo mostra preço e disponibilidade regional.
- **CA3:** Tipos indisponíveis na cidade aparecem bloqueados ("Em breve").
- **CA4:** Link "Seja um parceiro" abre o formulário (TB-050).
- **Notas:** catálogo, preços e disponibilidade vêm do backend (TB-046).

### TB-016 · Seleção de cidade / geolocalização 🟡 `M`
**Como** remetente, **quero** definir minha cidade, **para** ver as opções de entrega disponíveis.
- **CA1:** Seletor de cidade no topo da Etapa 3.
- **CA2:** Mudança de cidade re-filtra os tipos e preços disponíveis.

### TB-017 · Criar · Etapa 4a — Estilo do clipe 🟢 `M`
**Como** remetente, **quero** definir clima, música e mensagem, **para** dar tom ao clipe.
- **CA1:** Clima: Emotivo/Alegre/Engraçado/Romântico.
- **CA2:** Estilo musical: Pop/Sertanejo/Gospel/Instrumental/Surprise me.
- **CA3:** Campo de mensagem livre (opcional).
- **CA4:** "Continuar" exige clima + gênero.

### TB-018 · Criar · Etapa 4b — Entrega 🟢 `G`
**Como** remetente, **quero** definir quando e como entregar, **para** programar o momento.
- **CA1:** Modo "Enviar agora" ou "Agendar" (com seletor de data).
- **CA2:** Toggle "Notificar pelo WhatsApp" → campo WhatsApp do destinatário.
- **CA3:** Campo **senha de abertura** de 4 dígitos (numérico, exatamente 4).
- **CA4:** Para presente físico, campo de **endereço de entrega** obrigatório.
- **CA5:** CTA "Gerar meu presente com IA".

### TB-019 · Geração do clipe por IA 🟢 `GG`
**Como** remetente, **quero** que o clipe seja gerado a partir das minhas escolhas, **para** ter um presente pronto.
- **CA1:** Pipeline recebe fotos/vídeo + clima + gênero + mensagem e produz um vídeo renderizado.
- **CA2:** Tela de progresso com etapas reais (análise → música → montagem).
- **CA3:** Falha de geração mostra erro e permite re-tentar sem perder os dados.
- **CA4:** Tempo-alvo comunicado ao usuário (~60s).
- **Notas:** maior risco técnico — validar antecipadamente.

### TB-020 · Tela "Pronto" — preview + link + QR 🟢 `G`
**Como** remetente, **quero** ver o clipe pronto com link e QR, **para** compartilhar.
- **CA1:** Player de preview reproduz o clipe (9:13).
- **CA2:** Selo de agendamento mostra a data.
- **CA3:** Link único + QR code gerados e válidos.
- **CA4:** Ações: compartilhar no WhatsApp, copiar link, baixar QR.
- **CA5:** CTA para pré-visualizar a experiência do destinatário.

### TB-021 · Rastreamento de pedido físico 🟡 `M`
**Como** remetente de presente físico, **quero** acompanhar o pedido, **para** saber quando chega.
- **CA1:** Tracker Pedido → Preparo → Em rota → Entregue.
- **CA2:** Parceiro responsável identificado.
- **CA3:** Status atualizado a partir do parceiro.

### TB-022 · Agenda 🟡 `M`
**Como** remetente, **quero** uma agenda de datas, **para** não esquecer ocasiões.
- **CA1:** Lista de eventos: aniversários, lembretes e "quando alguém abre o presente".
- **CA2:** Itens linkam para a ação relacionada.

### TB-023 · Perfil & estatísticas 🟡 `M`
**Como** remetente, **quero** um perfil com meus dados e atalhos, **para** gerenciar minha conta.
- **CA1:** Avatar + estatísticas (Presentes / Pessoas / Plano).
- **CA2:** Atalhos: Upgrade Pro, Conectar WhatsApp, Ser parceiro, Histórico completo.

### TB-024 · Upgrade Pro & assinatura 🟡 `G`
**Como** remetente, **quero** assinar o plano Pro, **para** ter HD, sem marca, ilimitado e agendamento.
- **CA1:** Comparativo Free × Pro.
- **CA2:** Preço R$ 19,90/mês; cancelável.
- **CA3:** Pagamento real e ativação dos benefícios na conta.
- **Notas:** gateway de pagamento + gestão de assinatura.

### TB-025 · Pagamento de presente físico 🟡 `G`
**Como** remetente, **quero** pagar pelo presente físico, **para** concluir o pedido com o parceiro.
- **CA1:** Checkout com valor do item + entrega.
- **CA2:** Confirmação dispara o pedido ao parceiro.

---

## Épico B — Jornada do Destinatário (receber & desbloquear)

### TB-030 · Página pública do presente 🟢 `M`
**Como** destinatário, **quero** acessar o presente pelo link único sem login, **para** abri-lo facilmente.
- **CA1:** Link `mytibox.com/nome` abre a página sem autenticação.
- **CA2:** Mostra "Uma Tibox para você" + nome do destinatário.
- **CA3:** Página responsiva (mobile-first).

### TB-031 · Desbloqueio pelo disco da Tibox 🟢 `G`
**Como** destinatário, **quero** digitar a senha no disco, **para** desbloquear o presente.
- **CA1:** Disco com números, Menu/Cancelar, mostrador e botão Abrir.
- **CA2:** Senha incorreta → erro + animação de shake + limpa o campo.
- **CA3:** Senha correta → animação "Parabéns =D / Tibox desbloqueada!" → revela o clipe.
- **CA4:** Validação da senha contra o backend (não exposta no cliente).

### TB-032 · Regra de liberação por data 🟢 `M`
**Como** destinatário, **quero** que o presente só abra na data certa, **para** respeitar a surpresa.
- **CA1:** Antes da data, exibe info de liberação (data + remetente).
- **CA2:** A revelação só ocorre na/após a data agendada.

### TB-033 · Revelação e reprodução do clipe 🟢 `G`
**Como** destinatário, **quero** assistir ao clipe, **para** receber a emoção.
- **CA1:** Clipe em tela cheia com nome, mensagem e player com barra de progresso.
- **CA2:** Reprodução real com controles.

### TB-034 · Compartilhar a emoção 🟡 `P`
**Como** destinatário, **quero** compartilhar o clipe, **para** repassar o momento.
- **CA1:** CTA "Compartilhar essa emoção" gera link/compartilhamento.

---

## Épico C — Parceiro Local (B2B)

### TB-050 · Formulário "Seja parceiro" 🟡 `M`
**Como** parceiro, **quero** me cadastrar como negócio local, **para** entregar presentes pela Tibox.
- **CA1:** Bottom sheet acessível na Etapa 3 e no Perfil.
- **CA2:** Campos: Nome do negócio, Cidade, Tipo de produto/serviço, WhatsApp.
- **CA3:** Envio mostra sucesso "Recebido! Contato em até 48h".
- **CA4:** Lead é registrado e o time interno é notificado.

### TB-051 · Painel do parceiro 🔵 `GG`
**Como** parceiro, **quero** gerenciar pedidos recebidos, **para** preparar e entregar.
- **CA1:** Lista de pedidos com status editável (Preparo → Em rota → Entregue).
- **CA2:** Atualização de status reflete no rastreador do remetente (TB-021).
- **Notas:** futuro — depende do marketplace.

---

## Épico D — Integrações & Plataforma (Sistema)

### TB-040 · Modelo de dados (presentes, pessoas, agenda) 🟢 `G`
**Como** sistema, **quero** persistir presentes, destinatários, contatos e eventos, **para** sustentar o app.
- **CA1:** Entidades: usuário, presente, destinatário, mídia, pedido físico, parceiro, evento de agenda.
- **CA2:** Histórico e status consultáveis por API.

### TB-041 · Geração de link único + QR 🟢 `M`
**Como** sistema, **quero** gerar link único e QR por presente, **para** distribuição segura.
- **CA1:** Slug único e não-adivinhável.
- **CA2:** QR aponta para o link; download em alta resolução.

### TB-042 · Gestão de senha de abertura 🟢 `M`
**Como** sistema, **quero** armazenar/validar a senha de 4 dígitos com segurança, **para** proteger a abertura.
- **CA1:** Senha guardada com hash; validação server-side.
- **CA2:** Limite de tentativas / proteção contra brute-force.

### TB-043 · Integração WhatsApp 🟡 `G`
**Como** sistema, **quero** notificar pelo WhatsApp, **para** avisar destinatário e remetente.
- **CA1:** Envio do link ao destinatário (quando habilitado).
- **CA2:** Aviso ao remetente quando o presente é aberto.

### TB-044 · Armazenamento de mídia 🟢 `M`
**Como** sistema, **quero** armazenar fotos/vídeos com segurança, **para** alimentar a geração.
- **CA1:** Upload assinado, retenção e limpeza definidas.
- **CA2:** Acesso restrito por presente.

### TB-045 · Pagamentos & assinaturas 🟡 `G`
**Como** sistema, **quero** processar pagamentos e assinaturas, **para** monetizar.
- **CA1:** Gateway para itens físicos e plano Pro.
- **CA2:** Webhooks de status; gestão de ciclo de assinatura.

### TB-046 · Catálogo & disponibilidade por cidade 🟡 `G`
**Como** sistema, **quero** servir catálogo, preços e disponibilidade por região, **para** a Etapa 3.
- **CA1:** Tipos/itens configuráveis por cidade.
- **CA2:** Regras de disponibilidade e "Em breve".

---

## Sugestão de fatiamento (releases)

**MVP (🟢):** TB-001..004, TB-010/011, TB-013..015, TB-017..020, TB-030..033, TB-040..042, TB-044.
→ *Fluxo digital ponta a ponta: criar → gerar clipe → link/QR → destinatário desbloqueia e assiste.*

**Release 2 (🟡):** presentes físicos + parceiros + WhatsApp + Pro + agenda/perfil completos (TB-012, TB-016, TB-021..025, TB-034, TB-043, TB-045/046, TB-050).

**Futuro (🔵):** painel do parceiro (TB-051) e expansão do marketplace.

**Riscos a validar cedo:** TB-019 (geração por IA) e TB-046/021 (marketplace + rastreamento).
