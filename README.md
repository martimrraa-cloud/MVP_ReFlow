# ReFlow — Doação Circular de Artigos Parados (MVP)

O **ReFlow** é uma camada de economia circular pensada para integrar marketplaces de artigos em segunda mão. Quando um anúncio fica ativo durante mais de **60 dias** sem ser vendido, a plataforma notifica o vendedor e permite encaminhar o artigo diretamente para uma Organização Não Governamental (ONG) parceira, evitando o desperdício e gerando impacto social e ambiental mensurável.

Este repositório contém o **protótipo funcional (MVP)** desenvolvido em HTML, CSS e JavaScript puro, sem dependências externas.

---

## Como Testar a Demonstração (Passo a Passo)

A aplicação arranca com 15 anúncios distribuídos por 3 contas de vendedor (5 artigos cada), todos abaixo dos 60 dias de publicação. Para experimentar o fluxo completo:

1. **Simular a passagem do tempo:** Clica no botão verde **`Simular passagem do tempo (+30 dias)`** na barra superior. Os anúncios que ultrapassarem os 60 dias mudam para o estado *Parado* e exibem a notificação **ReFlow** (*"Queres doá-lo?"*).
2. **Alternar entre vendedores:** Usa os botões em **`Escolher Vendedor`** para navegar entre as contas privadas de *Mariana Costa*, *Tiago Almeida* e *Beatriz Ferreira* (cada vendedor vê apenas os seus próprios artigos).
3. **Submeter uma doação (específica ou aberta):**
   * **Para todas as ONGs:** Deixa a lista na opção *"Qualquer ONG parceira (apresentar a todas)"* e clica em **`Doar artigo`**. O pedido fica visível para todas as organizações e é atribuído à primeira que aceitar.
   * **Para uma ONG específica:** Escolhe uma organização na lista antes de clicar em **`Doar artigo`**. Apenas essa instituição terá acesso ao pedido.
4. **Avaliar doações no Portal da Organização:** Muda para a **`Vista Organização`** e seleciona a instituição pretendida em **`Escolher Organização`**. Podes navegar pelas fotografias do produto, clicar na imagem principal para a ampliar em ecrã grande e **`Aceitar doação`** (gerando um código de envio `RF-XXXXXX`) ou **`Recusar doação`**.
5. **Acompanhar o impacto:** Os 3 contadores no topo (**Artigos**, **ONGs** e **kg evitados**) atualizam automaticamente sempre que uma doação é aceite. Para voltar ao início, clica em **`Repor`**.

---

## Funcionalidades Implementadas

* **Contas Privadas de Vendedor:** Simulação da área *"Os Meus Anúncios"* de um marketplace, com filtros por estado (*Todos*, *Parados +60 dias*, *Em processo de doação*), estatísticas de visualizações/favoritos e notificações contextuais.
* **Encaminhamento Flexível de Doações:** Possibilidade de direcionar um artigo a uma instituição específica ou abrir o pedido a toda a rede de ONGs parceiras em regime de primeira aceitação.
* **Privacidade entre Organizações:** Cada ONG acede exclusivamente aos pedidos dirigidos a si ou aos pedidos abertos que ainda não foram reclamados por outra entidade.
* **Galeria Multi-Foto e Ampliação (Lightbox):** Suporte para múltiplas fotografias por artigo, com miniaturas interativas e janela de ampliação no portal das ONGs para inspeção do estado do bem antes da aceitação.
* **Logística e Métricas de Impacto:** Geração automática de código de envio após aceitação e cálculo acumulado de artigos doados, instituições apoiadas e quilogramas de resíduos evitados.

---

## Estrutura do Projeto

```text
├── index.html         # Interface completa (HTML + CSS) e gestão de vistas, galeria e lightbox
├── logicaReFlow.js    # Regras de negócio, estados dos anúncios, dados simulados e cálculos de impacto
└── README.md          # Documentação do projeto e guião de utilização
