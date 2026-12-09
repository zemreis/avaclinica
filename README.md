# ALVA — Saúde e Terapias

Website de portefólio para uma clínica multidisciplinar **fictícia** em Évora.
O projeto foi desenhado de raiz como peça de portefólio e não representa
qualquer clínica, equipa ou serviço real.

> **Aviso:** a ALVA é uma marca fictícia. Os nomes, contactos, morada, NIF e
> fotografias de equipa são ilustrativos. O site não presta serviços de saúde,
> não confirma marcações e não deve ser usado para obter aconselhamento médico.

## O que inclui

- Página inicial em português europeu, com hero, serviços, sobre, equipa,
  estúdio de pilates, testemunhos, FAQ, marcações e contactos.
- Página de privacidade e cookies adaptada à identidade fictícia.
- Layout responsivo, menu móvel, animações com respeito por
  `prefers-reduced-motion` e navegação por teclado.
- Identidade visual própria: marca em forma de “A”/arco, favicon, imagem Open
  Graph e paleta verde, creme e dourado.
- Tipografia local (sem pedidos ao Google Fonts).
- Fotografia de stock local, otimizada e creditada abaixo.
- Formulário de marcação **sem backend**: prepara um pedido por WhatsApp ou
  abre o cliente de email. A marcação só fica confirmada depois da resposta da
  clínica.
- Sem cookies de análise, publicidade ou perfilagem. Sem mapa incorporado.

## Estrutura

```text
ALVA_clinica_portfolio/
├─ index.html
├─ privacidade.html
├─ styles.css
├─ script.js
├─ robots.txt
├─ README.md
└─ assets/
   ├─ fonts/
   │  ├─ cormorant-garamond.woff2
   │  ├─ cormorant-garamond-italic.woff2
   │  └─ manrope.woff2
   └─ img/
      ├─ espaco.jpg
      ├─ espaco-detail.jpg
      ├─ marta.jpg
      ├─ pilates.jpg
      ├─ logo-mark.png
      ├─ logo-mark-light.png
      ├─ favicon.png
      └─ og-image.jpg
```

## Ver localmente

Não há build nem dependências. Basta servir a pasta por HTTP (os ficheiros
locais funcionam melhor assim do que com `file://`):

```powershell
cd C:\Users\jmaal\Downloads\ALVA_clinica_portfolio
python -m http.server 8000
```

Depois abrir <http://localhost:8000>.

## Personalização

| O que mudar | Onde |
| --- | --- |
| Nome, descrição, morada, telefone, email e dados legais | `index.html` e `privacidade.html` |
| Número de WhatsApp e email usados pelo formulário | `script.js` (`CLINIC_WHATSAPP`, `CLINIC_EMAIL`) |
| Cores, tipografia e espaçamento | `styles.css` (variáveis no topo) |
| Fotografias, marca, favicon e imagem social | `assets/img/` |
| Textos de serviços, equipa, FAQ e testemunhos | `index.html` |

Os contactos atuais são deliberadamente fictícios. O domínio
`alva-clinica.pt` não é utilizado pelo projeto e o email indicado não deve ser
considerado um canal real.

### Marcações

O formulário não envia dados para nenhum servidor. Ao submeter:

1. valida os campos no browser;
2. compõe uma mensagem com os dados do pedido;
3. tenta abrir o WhatsApp ou o cliente de email do visitante;
4. mostra um resumo e uma alternativa por telefone.

Para uma versão de produção seria necessário ligar o formulário a um serviço
de email ou a uma API própria, com política de privacidade e tratamento de
dados adequados.

## Fotografias e créditos

As imagens são fotografias de stock da Unsplash, utilizadas ao abrigo da
[Unsplash License](https://unsplash.com/license) (uso comercial gratuito). As
pessoas fotografadas são modelos e não membros reais de qualquer equipa.

| Uso no site | Ficheiro | Fotógrafo | Origem |
| --- | --- | --- | --- |
| Hero / espaço | `espaco.jpg` | Enio Pereira da Silva | <https://unsplash.com/photos/mISkLiMzypI> |
| Sobre / sala de espera | `espaco-detail.jpg` | Minh Pham | <https://unsplash.com/photos/OtXADkUh3-I> |
| Equipa / retrato | `marta.jpg` | Štefan Štefančík | <https://unsplash.com/photos/QXevDflbl8A> |
| Pilates clínico | `pilates.jpg` | Maverick Frame | <https://unsplash.com/photos/GQuXJnv4t60> |

A imagem Open Graph (`og-image.jpg`) reutiliza a fotografia de Minh Pham e a
marca ALVA. As fotografias foram recortadas, redimensionadas e comprimidas
para o site.

A marca, o favicon e a imagem Open Graph foram criados para este projeto. Não
reproduzem logótipos, imagens ou materiais de clínicas reais.

## Tipografia

- **Cormorant Garamond** — SIL Open Font License.
- **Manrope** — SIL Open Font License.

Ambas são servidas localmente a partir de `assets/fonts/`.

## Acessibilidade e qualidade

O site inclui texto alternativo nas imagens de conteúdo, contraste cuidado,
foco visível, ligação para saltar para o conteúdo, formulários com etiquetas e
mensagens de erro, e uma versão estática do painel de localização (sem mapas
de terceiros).

Sugestões de verificação antes de publicar:

1. Navegar por teclado em desktop e mobile.
2. Testar o formulário com WhatsApp e com email.
3. Confirmar que todos os links `tel:`, `mailto:` e externos são intencionais.
4. Rever a política de privacidade face ao alojamento escolhido.
5. Confirmar que o aviso de projeto fictício continua visível no rodapé.

## Licença e utilização

O código e a identidade visual foram produzidos para esta peça de portefólio.
Podem ser apresentados publicamente como trabalho de demonstração. As
fotografias mantêm a licença e os créditos indicados acima. A marca ALVA e os
dados da clínica são fictícios; não devem ser reutilizados como se
correspondessem a uma entidade real.
