1. Visão do produto

Branda é um CMO virtual focado em pequenos negócios e criadores que não têm tempo nem equipa para pensar em estratégia de conteúdo.

A promessa é simples:
o user responde a algumas perguntas sobre o negócio, escolhe o estilo visual que gosta, e a Branda trata do resto, desde a estratégia até imagens, textos e calendário de posts.

2. Público alvo e dor

Quem
Pequenos negócios, freelancers e criadores que:

Têm conta de Instagram, TikTok ou Facebook

Publicam pouco ou sem consistência

Não têm designer nem copywriter

Já ouviram falar de IA, mas não querem “brincar com prompts”

Principais dores

Não saber o que publicar

Falta de tempo para criar imagens e textos

Falta de consistência semanal

Falta de ideias de conteúdo adaptado ao negócio em concreto

3. Proposta de valor da Branda

A Branda funciona em três níveis:

Estratega
Cria pilares de conteúdo, ideias de posts e calendário semanal com base no tipo de negócio e objetivos.

Diretora criativa
Gera prompts de alto nível para Nano Banana Pro, aproveita referências visuais escolhidas pelo user, mantém consistência de estilo.

Estúdio de produção
Gera imagens em 2K, cria carrosséis, escreve captions, sugere CTAs e pode funcionar em autopilot várias vezes por semana.

4. Funcionalidades principais
4.1 Onboarding estratégico

Objetivo: transformar o user de “não sei bem” em “tenho uma estratégia pensada pela Branda”.

Perguntas base:

Tipo de negócio

Localização

Público alvo principal

Objetivo principal de marketing
(exemplo, gerar marcações, vender online, aumentar seguidores)

Tom de voz
(exemplo, profissional, descontraído, humor, educativo)

Frequência desejada de posts por semana

Principais serviços ou produtos

Saída da LLM:

3 a 5 pilares de conteúdo

Lista de temas para posts

Proposta de calendário semanal, por exemplo
segunda dicas, quarta bastidores, sexta prova social

Sugestões de ângulos, por exemplo
desmontar mitos, antes e depois, dicas rápidas, histórias de clientes

Gravação em base de dados por user:

{
  "strategy": {
    "contentPillars": ["Prova social", "Bastidores", "Educação", "Promoções"],
    "postingFrequencyPerWeek": 3,
    "toneOfVoice": "descontraído e próximo",
    "mainObjective": "gerar marcações"
  }
}

4.2 Onboarding visual, banco de estilo

Objetivo: garantir que as imagens têm cara de “marca” e não aspecto genérico de IA.

Fluxo:

Branda mostra uma grelha de estilos visuais baseados em um banco interno, por exemplo:

Ilustração flat pastel

Minimalista com tipografia

3D glossy

Fotografia realista com luz suave

Bold, tipo meme, cores fortes

O user escolhe 3 a 5 referências que gosta.

Opcional, o user pode fazer upload de posts que já tem.

Cada referência fica guardada com tags:

{
  "stylePresets": [
    {
      "id": "preset_1",
      "refImageUrl": "...",
      "tags": ["flat illustration", "pastel colours", "playful", "rounded shapes"]
    }
  ]
}


Depois, sempre que a Branda gera um prompt para o Nano Banana Pro, injecta algo do género:

"in a flat illustration style, pastel colours, playful mood, similar to the brand visual identity and selected references"

Mais tarde podes acrescentar feedback do user:

“Gosto” ou “Não gosto”
e refinar o perfil de gosto com base nas tags.

4.3 Geração manual de posts

Painel onde o user pode:

Escolher tipo de conteúdo
(single post ou carrossel até 5 imagens)

Escrever o tema do post em linguagem natural
(exemplo, dicas para cuidar da pele no inverno)

Opcional, escolher pilar de conteúdo específico

Clicar em “Gerar”

Pipeline:

LLM recebe:

Tema

Estratégia do user

Pilar de conteúdo

Tom de voz

Estilo visual escolhido

LLM gera:

Brief de marketing

Prompt de imagem para o Nano Banana Pro

Caption completa com hook, corpo e CTA

Sugestão de hashtags

Nano Banana Pro gera:

1 imagem 2K se single

Até 5 imagens se carrossel

A app devolve ao user:

Preview das imagens

Caption editável

Botão para fazer download do pacote, ZIP ou imagens individuais

Consumo de créditos:

Single: 1 crédito

Carrossel até 5 imagens: 4 créditos

4.4 Autopilot

Objetivo: o user escolhe o plano e a Branda trata de manter o calendário vivo.

Configuração:

Plano de posts por semana, por exemplo 2, 3 ou 5

Dias preferidos, por exemplo segunda, quarta, sexta

Redes alvo, por exemplo Instagram e Facebook

Tipo de conteúdos preferidos, por exemplo dicas, bastidores, testemunhos

Como funciona:

Um cron job ou função agendada corre diariamente.

Para cada user com autopilot ativo, verifica:

Plano atual

Quantos posts ainda faltam gerar nessa semana

Quantos créditos ainda existem

A Branda decide o tema do post do dia:

Pode usar:

pilares

datas especiais

eventos da área

perguntas frequentes típicas do sector

Gera:

Prompt de imagem

Imagens em batch via Nano Banana Pro

Caption

Sugestão de hora de publicação

Credita os créditos usados e guarda tudo em base de dados.

Nesta fase, a Branda não publica automaticamente, mas o user tem:

Aba “Posts da semana gerados”

Botão de download

Lista de posts prontos com data sugerida

4.5 Gestão de créditos e planos

Planos sugeridos:

Starter 9,99 €
30 créditos por mês

Pro 19,99 €
80 créditos por mês

Agency 49,99 €
250 créditos por mês

Regra de consumo:

1 imagem simples, 1 crédito

Carrossel até 5 imagens, 4 créditos

Autopilot gasta créditos como se o user estivesse a gerar manualmente, só que em background

Quando o user entra na app:

Vê os créditos restantes

Vê previsão aproximada de quantos posts ainda pode gerar nesse mês

Stripe:

Subscrição mensal recorrente

Webhooks para atualizar o plano no Firestore

Possibilidade de upgrade e downgrade com prorrata mais tarde

4.6 Analytics simples

Primeiro passo, muito leve:

Número de posts gerados por mês

Repartição por tipo, single vs carrossel

Uso de créditos

Quais pilares de conteúdo usados com mais frequência

Mais tarde podes ligar isto a dados reais de performance da rede social, mas não é obrigatório na v1.

5. Arquitectura técnica
5.1 Stack sugerida

Frontend: React ou Next.js, deploy em Vercel ou Firebase Hosting

Backend:

Firebase Functions ou Cloud Run para lógica de negócio

Firestore como base de dados principal

IA:

Gemini para texto, estratégia, prompts e captions

Nano Banana Pro no GCloud para imagem, usando 2K em batch sempre que fizer sentido

Crawling opcional:

Firecrawl para ler o site do cliente e extrair info, cores, contactos

Autenticação:

Firebase Auth com Google Sign In

Pagamentos:

Stripe Subscriptions

5.2 Fluxos chave

Login

User entra

Faz login com Google

Aplicação carrega plano, créditos e contexto

Onboarding inicial

Se não tiver estratégia, força o onboarding estratégico e visual

Grava tudo em Firestore em documentos por user

Geração manual

API interna /generate/post recebe:

{
  "userId": "...",
  "type": "single" ou "carousel",
  "topic": "texto do user",
  "platform": "instagram"
}


Verifica créditos

Chama Gemini para gerar:

prompt para Nano Banana Pro

caption, hashtags, CTA

Chama Nano Banana Pro

Grava resultado numa coleção posts

Devolve ao frontend

Autopilot

Cloud Scheduler chama uma função diária

A função:

percorre users com autopilot

verifica créditos e plano

gera posts em lote para o dia

atualiza créditos

6. Esquema de dados simplificado

Coleção users:

{
  "id": "userId",
  "email": "user@example.com",
  "plan": "starter",
  "credits": 24,
  "autopilotEnabled": true,
  "postingFrequency": 3,
  "preferredDays": ["monday", "wednesday", "friday"],
  "strategy": { ... },
  "stylePresets": [ ... ]
}


Coleção posts:

{
  "userId": "userId",
  "type": "single",
  "status": "generated",
  "source": "manual",
  "scheduledFor": "2025-12-10T10:00:00Z",
  "platform": "instagram",
  "prompt": "full prompt enviado ao Nano Banana Pro",
  "images": [
    {
      "url": "...",
      "width": 2048,
      "height": 2048
    }
  ],
  "caption": "texto da descrição",
  "cta": "chamada à ação"
}


Coleção plans:

{
  "id": "starter",
  "price": 9.99,
  "creditsPerMonth": 30
}