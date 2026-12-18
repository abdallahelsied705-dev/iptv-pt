import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { siteConfig } from "@/config/site";
import { whatsappUrl } from "@/lib/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Lista IPTV Portugal Atualizada: Canais PT em M3U e Xtream",
  description:
    "Lista IPTV Portugal com mais de 60 canais portugueses e 80 de desporto: RTP, SIC, TVI, Sport TV, Eleven. Em M3U ou Xtream, com teste grátis de 3 horas.",
  path: "/lista-iptv-portugal",
});

const channelGroups = [
  { group: "Generalistas", channels: "RTP1, RTP2, SIC, TVI" },
  { group: "Informação", channels: "RTP3, SIC Notícias, CNN Portugal, CMTV" },
  { group: "Desporto", channels: "Canais Sport TV, Eleven, DAZN, Benfica TV, Sporting TV, Porto Canal" },
  { group: "Entretenimento", channels: "SIC Mulher, SIC Radical, TVI Reality, RTP Memória, canais regionais" },
  { group: "Brasil", channels: "Globo e outros canais brasileiros" },
  { group: "Filmes e séries (VOD)", channels: "Mais de 120.000 títulos, atualizados semanalmente, com legendas PT-PT" },
];

const listaFaqs = [
  {
    q: "A lista IPTV Portugal é atualizada?",
    a: "Sim. A lista é atualizada por nós no servidor: quando um canal muda de link ou entra um canal novo, a alteração chega à tua app sozinha. Não precisas de procurar uma lista nova nem de voltar a configurar nada.",
  },
  {
    q: "Existe uma lista IPTV Portugal grátis que funcione?",
    a: "As listas grátis partilhadas em fóruns e grupos costumam parar em poucos dias e não têm suporte. Os canais abertos portugueses podem ver-se de graça e legalmente na RTP Play e nas apps oficiais. Para testar a nossa lista sem pagar, pede o teste grátis de 3 horas.",
  },
  {
    q: "Em que apps funciona a lista M3U?",
    a: "A lista funciona em IPTV Smarters Pro, TiviMate, IBO Player, Smart IPTV, GSE Smart IPTV e na maioria das apps IPTV para Smart TV, Fire TV Stick, Android, iPhone, PC e Mac. O login Xtream Codes é a opção mais rápida nas apps que o aceitam.",
  },
  {
    q: "Posso usar a mesma lista em várias TVs?",
    a: "Cada plano indica quantos ecrãs podem ver ao mesmo tempo: 1, 2 ou 3. Podes instalar a lista em vários aparelhos, mas só vês em simultâneo no número de ecrãs do teu plano.",
  },
];

export default function ListaIptvPortugalPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Lista IPTV Portugal", item: `${siteConfig.url}/lista-iptv-portugal` },
    ],
  };
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: listaFaqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  const trialLink = whatsappUrl("Olá! Quero testar a lista IPTV Portugal (teste grátis de 3 horas).");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }} />
      <SiteHeader />
      <main>
        <article className="section shell article">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Início</Link> / <span>Lista IPTV Portugal</span>
          </nav>
          <p className="eyebrow">LISTA IPTV PORTUGAL</p>
          <h1 className="page-title">Lista IPTV Portugal atualizada: os canais portugueses numa só lista, em M3U ou Xtream.</h1>

          <aside className="article-answer" aria-label="Resposta rápida">
            <strong>Resposta rápida</strong>
            <p>
              A nossa lista IPTV Portugal junta mais de 60 canais portugueses (RTP, SIC, TVI, CMTV,
              CNN Portugal), mais de 80 canais de desporto (Sport TV, Eleven, DAZN, Benfica TV) e
              mais de 120.000 filmes e séries. Recebes a lista em M3U e em Xtream Codes, atualizada
              por nós, e podes testá-la grátis durante 3 horas.
            </p>
          </aside>

          <div className="article-body">
            <h2>Canais portugueses na lista IPTV Portugal</h2>
            <p>
              A lista está organizada por grupos, para encontrares os canais nacionais em segundos,
              com guia de programação (EPG) e Catch-Up nos canais que o suportam:
            </p>
            <div className="article-table-wrap">
              <table className="article-table">
                <caption>Grupos de canais da lista IPTV Portugal</caption>
                <thead>
                  <tr><th>Grupo</th><th>Exemplos de canais</th></tr>
                </thead>
                <tbody>
                  {channelGroups.map((row) => (
                    <tr key={row.group}><th>{row.group}</th><td>{row.channels}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              No total, a lista tem mais de 25.000 canais, com canais de Espanha, França, Reino
              Unido, Brasil e EUA além dos portugueses. Se queres uma confirmação de um canal em
              concreto antes de assinar, pergunta-nos por WhatsApp ou confirma durante o teste.
            </p>

            <h2>M3U ou Xtream Codes: em que formato recebes a lista</h2>
            <p>
              Recebes os dois formatos e usas o que a tua app preferir:
            </p>
            <ul>
              <li><strong>Lista M3U:</strong> um único link que funciona em quase todas as apps, incluindo Smart IPTV e IBO Player nas Smart TV Samsung e LG.</li>
              <li><strong>Xtream Codes:</strong> servidor, utilizador e palavra-passe. Carrega canais, filmes, séries e EPG mais depressa, e é o ideal para IPTV Smarters Pro e TiviMate.</li>
              <li><strong>MAG Box:</strong> ativação pelo endereço MAC do aparelho.</li>
            </ul>
            <p>
              Explicamos as diferenças em <Link href="/blog/m3u-vs-xtream-codes">M3U vs. Xtream Codes</Link>.
            </p>

            <h2>Como receber e instalar a tua lista IPTV Portugal</h2>
            <ul>
              <li><strong>1. Escolhe o plano</strong> em <Link href="/planos">preços IPTV Portugal</Link>, ou pede primeiro o teste.</li>
              <li><strong>2. Recebe os dados</strong> por WhatsApp ou e-mail, em poucos minutos.</li>
              <li><strong>3. Instala a app</strong> para o teu aparelho: vê as <Link href="/aplicacoes">aplicações compatíveis</Link> e os guias por <Link href="/dispositivos">dispositivo</Link>.</li>
              <li><strong>4. Cola o link M3U ou o login Xtream</strong> e os canais aparecem organizados por grupo.</li>
            </ul>
            <p>
              Tens uma Smart TV LG ou Samsung? Segue o passo a passo em{" "}
              <Link href="/blog/colocar-lista-iptv-smart-tv-lg">como colocar a lista IPTV na Smart TV LG</Link>.
            </p>

            <h2>Lista IPTV Portugal grátis vs. lista paga</h2>
            <p>
              Quem procura uma lista IPTV Portugal grátis encontra links M3U partilhados em fóruns,
              grupos de Telegram e no GitHub. Funcionam por uns dias, cortam quando há futebol e
              ninguém responde quando param. Uma lista paga de um fornecedor identificável tem
              servidores dimensionados para os jogos grandes, preços e termos públicos, e suporte em
              português. Lê a análise completa em{" "}
              <Link href="/blog/listas-iptv-m3u-portugal">listas IPTV M3U Portugal: a verdade</Link>.
            </p>

            <h2>Testa a lista antes de pagar</h2>
            <p>
              Podes testar a lista IPTV Portugal grátis durante 3 horas, ou um dia inteiro por €6.
              Escolhe uma hora com jogo ou horário nobre, muda de canal várias vezes e confirma os
              canais que mais vês. Se gostares, escolhe o plano: desde €15 por mês, ou cerca de
              €5,17 por mês no plano anual, sempre sem fidelização.
            </p>

            <h2>Perguntas frequentes sobre a lista IPTV Portugal</h2>
            {listaFaqs.map((item) => (
              <div key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>

          <div className="article-cta">
            <p>Experimenta a lista no teu ecrã antes de decidir.</p>
            <div className="actions">
              <a className="button primary" href={trialLink} target="_blank" rel="noopener noreferrer">Pedir teste grátis <span>→</span></a>
              <Link className="button secondary" href="/planos">Ver planos</Link>
            </div>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
