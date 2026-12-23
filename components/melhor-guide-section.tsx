import Link from "next/link";
import { whatsappUrl } from "@/lib/site-data";

/**
 * Guia da página /melhor-iptv-portugal (substitui o artigo /blog/melhor-iptv-portugal-2026, 301).
 * Tabela = dados públicos lidos nas páginas iniciais de cada serviço a 23/12/2026 (1 ecrã).
 * Atualizar a data e os valores quando se refizer a recolha. Sem opiniões sobre terceiros.
 */
export const COMPARISON_DATE = "23 de dezembro de 2026";

export const providers = [
  { name: "IPTV PT (nós)", month: "15 €", year: "62 €", trial: "3 horas grátis (24 h por 6 €)", refund: "7 dias", screens: "1 a 3" },
  { name: "TugaOtt", month: "15 €", year: "60 €", trial: "Teste grátis", refund: "Página de reembolso", screens: "1 a 4" },
  { name: "iptvportugal.com.pt", month: "15 €", year: "60 €", trial: "Teste de 24 h", refund: "7 dias", screens: "1 a 4" },
  { name: "IPTV Portugal (iptvportugal.best)", month: "14,99 €", year: "69,99 €", trial: "24 h grátis", refund: "14 dias", screens: "1 a 5" },
  { name: "Komunica IPTV", month: "9,90 €", year: "79,90 €", trial: "24 h grátis", refund: "7 dias", screens: "1 a 3" },
  { name: "TV Portugal (tvportugal.ch)", month: "9,99 €", year: "79,99 € (15 meses)", trial: "12 h por 2,99 €", refund: "Página de reembolso", screens: "Não indicado" },
  { name: "iptvportugals.com", month: "9,86 €", year: "44,63 €", trial: "24 h grátis", refund: "24 horas", screens: "1 ou 2" },
  { name: "SRS IPTV", month: "10 €", year: "45 €", trial: "1.º mês por 10 €", refund: "Não indicado", screens: "1 ou 2" },
  { name: "Broadcasting Empire", month: "10 €", year: "45 €", trial: "Não indicado", refund: "Não indicado", screens: "1 ou 2" },
  { name: "IPTV Portugal 4K (iptv-portugal-4k.com)", month: "8,99 €", year: "49,99 €", trial: "24 h por 2 €", refund: "Não indicado", screens: "1 a 4" },
  { name: "IPTV Premium (iptv-premium.pt)", month: "Sem plano mensal na página", year: "44,99 € (+3 meses)", trial: "24 h grátis", refund: "Página de reembolso", screens: "1 a 4" },
];

const criteria = [
  ["Canais portugueses e desporto", "RTP, SIC, TVI, CMTV e os canais desportivos confirmados por nome", "Só \"+20.000 canais\", sem lista"],
  ["Estabilidade", "Sem cortes num jogo grande ao sábado à noite", "Cortes sempre que há futebol"],
  ["Teste antes de pagar", "Teste grátis ou barato, no teu ecrã", "Pagar um ano sem experimentar"],
  ["Reembolso", "Política escrita, com prazo", "Nada publicado"],
  ["Suporte", "Português, por WhatsApp, em minutos", "Só formulário, resposta em dias"],
  ["Preço", "Dentro da média: 9 € a 15 € por mês, 45 € a 80 € por ano", "Vitalício, ou anual muito abaixo da média"],
];

export function MelhorGuideSection() {
  const trialLink = whatsappUrl("Olá! Quero pedir o teste grátis de 3 horas do IPTV PT.");
  return (
    <section className="section shell" id="guia">
      <p className="eyebrow">COMPARAÇÃO · DEZEMBRO 2026</p>
      <aside className="article-answer" aria-label="Resposta rápida">
        <strong>Resposta rápida</strong>
        <p>
          O melhor IPTV em Portugal é o que mantém os canais portugueses e o futebol estáveis nas
          horas de pico, deixa testar antes de pagar, publica uma política de reembolso e responde
          em português. Comparámos 11 serviços: os preços vão de 8,99 € a 15 € por mês e de 44,63 €
          a 79,99 € por ano, e só 5 publicam um prazo de reembolso em dias na página principal.
        </p>
      </aside>

      <div className="article-body home-guide">
        <h2>Melhor IPTV Portugal: comparámos 11 serviços</h2>
        <p>
          Lemos a página principal de 11 serviços de IPTV que aparecem nas pesquisas em Portugal,
          a {COMPARISON_DATE}, e registámos só o que cada um publica: preço de 1 mês e de 12 meses
          para 1 ecrã, teste antes de pagar, prazo de reembolso e número de ecrãs. Não avaliámos a
          estabilidade dos outros serviços, porque isso só se mede com um teste na tua casa. A IPTV
          PT é um dos serviços da tabela: lê-a com isso em mente.
        </p>
        <div className="article-table-wrap">
          <table className="article-table">
            <caption>Serviços de IPTV em Portugal: dados publicados a {COMPARISON_DATE} (1 ecrã)</caption>
            <thead>
              <tr><th>Serviço</th><th>1 mês</th><th>12 meses</th><th>Teste antes de pagar</th><th>Reembolso</th><th>Ecrãs</th></tr>
            </thead>
            <tbody>
              {providers.map((p) => (
                <tr key={p.name}><th>{p.name}</th><td>{p.month}</td><td>{p.year}</td><td>{p.trial}</td><td>{p.refund}</td><td>{p.screens}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>O que a tabela mostra:</p>
        <ul>
          <li><strong>O preço anual quase não diz nada sobre a qualidade:</strong> a diferença entre o mais barato e o mais caro é de 35 €, e todos anunciam milhares de canais em 4K.</li>
          <li><strong>O teste é o melhor filtro:</strong> 10 dos 11 serviços deixam experimentar antes de pagar, de graça ou por 2 € a 10 €.</li>
          <li><strong>O reembolso é onde mais diferem:</strong> 5 publicam um prazo (de 24 horas a 14 dias), 3 têm uma página de reembolso sem prazo na página principal e 3 não indicam nada.</li>
        </ul>

        <h2>Como escolher o melhor IPTV Portugal: 6 critérios</h2>
        <p>
          Quase todos os serviços compram acesso às mesmas fontes, por isso o número de canais é o
          critério menos útil. Estes são os que fazem a diferença no dia a dia:
        </p>
        <div className="article-table-wrap">
          <table className="article-table">
            <caption>Critérios para escolher um serviço de IPTV em Portugal</caption>
            <thead>
              <tr><th>Critério</th><th>Bom sinal</th><th>Sinal de alerta</th></tr>
            </thead>
            <tbody>
              {criteria.map(([c, good, bad]) => (
                <tr key={c}><th>{c}</th><td>{good}</td><td>{bad}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Como testar o melhor IPTV Portugal para ti antes de pagar</h2>
        <ul>
          <li><strong>Testa à hora certa:</strong> num jogo grande ou em horário nobre, quando os servidores têm mais gente.</li>
          <li><strong>Muda de canal várias vezes:</strong> os canais portugueses e desportivos devem abrir em poucos segundos.</li>
          <li><strong>Faz uma pergunta ao suporte:</strong> a rapidez da resposta agora é a que vais ter quando houver um problema.</li>
          <li><strong>Começa com 1 ou 3 meses:</strong> paga um plano longo só depois de confirmares tudo no teu ecrã.</li>
        </ul>
        <p>
          Na IPTV PT, o <a href={trialLink} target="_blank" rel="noopener noreferrer">teste grátis de 3 horas</a>{" "}
          serve exatamente para isto, e tens 7 dias de reembolso depois da ativação. Vê como funciona o{" "}
          <Link href="/blog/teste-iptv-gratis-portugal">teste IPTV grátis</Link>.
        </p>

        <h2>Melhor IPTV para futebol, melhor app e melhor box</h2>
        <ul>
          <li><strong>Para futebol:</strong> o que importa é a estabilidade à hora dos jogos e o Catch-Up. Vê onde passa cada competição em <Link href="/iptv-futebol-portugal">IPTV futebol Portugal</Link>.</li>
          <li><strong>Melhor app:</strong> TiviMate na Fire TV Stick e Android TV, IPTV Smarters Pro no telemóvel, IBO Player nas Smart TV Samsung e LG. Comparamos todas em <Link href="/blog/melhor-iptv-player-2026">melhor IPTV player</Link>.</li>
          <li><strong>Melhor box:</strong> um Fire TV Stick 4K ou uma Android TV Box com Wi-Fi 5 e cabo de rede chegam para 4K. Vê <Link href="/blog/melhor-box-iptv-2026">a melhor box IPTV</Link>.</li>
        </ul>

        <h2>Melhor IPTV Portugal segundo o Reddit e os fóruns</h2>
        <p>
          Quem pergunta pelo melhor IPTV Portugal no Reddit e no Zwame não encontra um vencedor consensual: os
          utilizadores mudam de serviço quando a qualidade cai. Os conselhos repetem-se: testar
          antes de pagar, desconfiar de planos &quot;vitalícios&quot; e anuais muito baratos, não pagar
          um ano de uma vez a um serviço que acabaste de conhecer e preferir quem responde depressa
          por WhatsApp. São os mesmos critérios da tabela acima.
        </p>

        <h2>Quanto custa um bom IPTV em Portugal?</h2>
        <p>
          Pelos preços publicados, o melhor IPTV Portugal não é o mais caro: um serviço custa entre 8,99 € e 15 € por mês, ou entre
          44,63 € e 79,99 € por ano para 1 ecrã. Na IPTV PT, o plano mensal custa 15 € e o anual
          62 €, cerca de 5,17 € por mês, sem fidelização; para 2 ou 3 ecrãs, vê os{" "}
          <Link href="/planos">planos e preços</Link>. Antes de escolher, lê também{" "}
          <Link href="/blog/iptv-e-legal-em-portugal">o que diz a lei sobre IPTV em Portugal</Link>.
        </p>
      </div>
    </section>
  );
}
