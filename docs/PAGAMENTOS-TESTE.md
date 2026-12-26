# ASTRA • Assinaturas de teste

A versão entregue mantém os pagamentos desligados. O modo de teste é independente dos planos atuais do Supabase. Ele não grava assinaturas nem altera permissões permanentes.

## Como funciona

- O aplicativo envia a sessão autenticada e uma ação para a função `billing`. Visitantes não recebem opções de pagamento.
- A função consulta a identidade no Supabase. O cliente de teste do Stripe é identificado pelo código da conta, sem transmitir histórico de estudos.
- Os valores vêm dos dois preços recorrentes de teste em reais. O navegador não define o valor. Os dados de pagamento ficam no Checkout hospedado.
- O retorno do Checkout apenas abre Planos. A função consulta o Stripe ao abrir ou atualizar o painel. Para mostrar o Pro, exige o mesmo titular, um preço permitido, assinatura ativa, última fatura paga e período vigente. Um cancelamento agendado mantém acesso até o fim do período pago.
- Uma assinatura pendente oferece o portal para gerenciamento. O portal depende da configuração no ambiente de teste. Se uma sessão de checkout ainda estiver aberta para outro plano, a troca fica bloqueada até ela expirar.

## Configuração reservada à homologação

A função em `supabase/functions/billing` usa `SUPABASE_URL` e `SUPABASE_ANON_KEY` do ambiente da função. Os parâmetros adicionais são `STRIPE_TEST_KEY`, `STRIPE_PRICE_MONTH`, `STRIPE_PRICE_YEAR` e `ASTRA_TEST_SITE` (endereço completo do aplicativo de teste com a pasta e a barra final). A chave secreta fica exclusivamente no servidor. A função rejeita chaves de produção. A marcação `estudos-billing` em `index.html` fica em `disabled`. O valor reservado à versão de teste é `stripe-test`.

## O que foi verificado

- `node tests/billing.cjs` exercita o serviço com respostas simuladas, sem criar clientes ou cobranças.
- `deno check supabase/functions/billing/index.ts` verifica a entrada da função com o SDK do Stripe.
- A interface foi verificada com respostas fictícias em tela de 375 px.

## Limites

Ainda falta testar a função implantada em ambiente isolado, incluindo pagamento recusado, renovação, cancelamento e retorno do portal. A busca de clientes pode levar algum tempo para refletir novos registros. Se o estado ainda não mudou, use Atualizar assinatura.

A consulta é feita sob demanda. Não há processamento em segundo plano de notificações do Stripe, estornos ou disputas. O relatório continua calculado no navegador. Antes de vender assinaturas, o serviço precisa controlar o acesso aos recursos pagos no servidor e manter um vínculo persistente e único entre conta e cliente.

## Referências

- [Checkout de assinaturas](https://docs.stripe.com/api/checkout/sessions/create)
- [Portal do cliente](https://docs.stripe.com/api/customer_portal/sessions/create)
- [Eventos de assinatura](https://docs.stripe.com/billing/subscriptions/webhooks)
