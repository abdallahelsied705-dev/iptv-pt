import Link from "next/link";
import { pricingPlans, whatsappUrl } from "@/lib/site-data";

/**
 * Guia da página /iptv-futebol-portugal: responde à pesquisa "iptv futebol portugal"
 * e às perguntas que o Google mostra para ela (onde ver, catch-up, ecrãs, app, atraso).
 * Números de preços dos canais desportivos = estudo /blog/quanto-custa-ver-futebol-portugal-estudo.
 */
const competitions = [
  ["Liga Portugal Betclic", "Sport TV; os jogos do Benfica em casa passam na BTV", "Incluída"],
  ["Liga dos Campeões e Liga Europa", "Direitos de 2026/27 divididos entre a Sport TV e a DAZN", "Incluídas"],
  ["Premier League, LaLiga e Bundesliga", "DAZN", "Incluídas"],
  ["Taça de Portugal e Taça da Liga", "Repartidas entre canais abertos e canais desportivos, conforme a eliminatória", "Incluídas"],
  ["Jogos da Seleção Nacional", "Normalmente em canal aberto (RTP, SIC ou TVI)", "Incluídos"],
];

const plan = (id: string) => pricingPlans.find((p) => p.id === id)!;

export function FootballGuideSection() {
  const mensal = plan("mensal");
  const anual = plan("anual");
  const trialLink = whatsappUrl("Olá! Quero testar o IPTV Portugal num jogo de futebol (teste grátis de 3 horas).");

  return (
    <section className="section shell" id="guia">
      <p className="eyebrow">GUIA DO FUTEBOL 2026/27</p>
      <aside className="article-answer" aria-label="Resposta rápida">
        <strong>Resposta rápida</strong>
        <p>
          Com o IPTV futebol Portugal da IPTV PT vês a Liga Portugal Betclic, a Liga dos Campeões, a
          Liga Europa e as grandes ligas europeias numa só assinatura, em Full HD ou 4K, desde €15 por
          mês ou €62 por ano, sem fidelização. Os jogos que perderes ficam disponíveis em Catch-Up, e
          podes testar grátis durante 3 horas num dia de jogo.
        </p>
      </aside>

      <div className="article-body home-guide">
        <h2>IPTV futebol Portugal: o que tens numa só assinatura</h2>
        <p>
          Em Portugal, o futebol está espalhado por vários canais pagos: a Liga num lado, parte dos
          jogos europeus noutro, as ligas estrangeiras num terceiro e os jogos do Benfica em casa num
          canal próprio. Quem quer ver tudo acaba a pagar três subscrições, além do pacote da
          operadora. Com o IPTV, recebes os canais desportivos portugueses e internacionais na mesma
          lista, organizados por categoria e com guia de programação (EPG), na Smart TV, no Fire TV
          Stick, numa box Android, no telemóvel ou no PC.
        </p>
        <p>
          Todos os planos têm os mesmos canais. Só mudam a duração e o número de ecrãs a ver ao mesmo
          tempo, por isso não há um &quot;pacote de desporto&quot; para pagar à parte.
        </p>

        <h2>Onde passa cada competição em 2026/27?</h2>
        <p>
          Esta tabela resume onde passa cada competição na televisão portuguesa esta época e se está
          disponível no IPTV Portugal:
        </p>
        <div className="article-table-wrap">
          <table className="article-table">
            <caption>Competições de futebol e canais em Portugal, época 2026/27</caption>
            <thead>
              <tr><th>Competição</th><th>Onde passa em Portugal</th><th>No IPTV Portugal</th></tr>
            </thead>
            <tbody>
              {competitions.map(([name, where, iptv]) => (
                <tr key={name}><th>{name}</th><td>{where}</td><td>{iptv}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Os horários de cada jornada estão nos nossos guias da{" "}
          <Link href="/blog/liga-portugal-iptv-2026">Liga Portugal em IPTV</Link> e da{" "}
          <Link href="/blog/champions-league-iptv-2026">Champions League 2026/27</Link>. Se queres
          confirmar um canal em concreto, como a Sport TV ou a BTV, lê{" "}
          <Link href="/blog/sport-tv-eleven-benfica-tv-iptv">o que confirmar nos canais desportivos</Link>{" "}
          ou pergunta-nos antes de assinar.
        </p>

        <h2>Quanto custa ver futebol em Portugal: canais desportivos vs. IPTV</h2>
        <p>
          Em dezembro de 2026, ver todo o futebol pelas subscrições oficiais custa 71,47 € por mês,
          ou 857,64 € por ano, antes do pacote de televisão. A tabela compara três perfis de adepto
          com o IPTV:
        </p>
        <div className="article-table-wrap">
          <table className="article-table">
            <caption>Custo mensal do futebol em Portugal (preços de dezembro de 2026)</caption>
            <thead>
              <tr><th>O que queres ver</th><th>Custo por mês</th></tr>
            </thead>
            <tbody>
              <tr><th>Só a Liga Portugal</th><td>25,99 €</td></tr>
              <tr><th>Liga e jogos europeus (duas subscrições)</th><td>59,98 €</td></tr>
              <tr><th>Todo o futebol, com a BTV</th><td>71,47 €</td></tr>
              <tr><th>IPTV Portugal, tudo incluído</th><td>€{mensal.price}, ou ≈ €5,17 no plano anual (€{anual.price})</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          A 1 de janeiro de 2027, os preços da Sport TV sobem até 2 € por mês. As contas completas,
          com fontes e metodologia, estão no estudo{" "}
          <Link href="/blog/quanto-custa-ver-futebol-portugal-estudo">quanto custa ver futebol em Portugal</Link>.
        </p>

        <h2>Perdeste o jogo? Vê-o em Catch-Up</h2>
        <p>
          No IPTV futebol Portugal, o Catch-Up funciona nos canais que o suportam: abres o guia de programação, recuas
          até à hora do jogo e vês desde o apito inicial. Serve para o jogo das 20h15 que apanhaste
          a meio, para rever um golo ou para ver de manhã o jogo da Champions que passou à noite. Os
          dias disponíveis dependem do canal; explicamos tudo em{" "}
          <Link href="/blog/catch-up-tv-iptv-explicado">Catch-Up TV no IPTV</Link>.
        </p>

        <h2>Quantos ecrãs precisas em dia de jogo?</h2>
        <p>
          Se em casa há quem queira ver o jogo na sala e outra coisa no quarto, precisas de 2 ecrãs
          em simultâneo. Em dia de clássico com família ou amigos noutra casa, 3 ecrãs. Os preços por
          número de ecrãs:
        </p>
        <div className="article-table-wrap">
          <table className="article-table">
            <caption>Preço do IPTV Portugal por número de ecrãs em simultâneo</caption>
            <thead>
              <tr><th>Plano</th><th>1 ecrã</th><th>2 ecrãs</th><th>3 ecrãs</th></tr>
            </thead>
            <tbody>
              {pricingPlans.map((p) => (
                <tr key={p.id}>
                  <th>{p.name}</th>
                  <td>€{p.devicePrices[1]}</td>
                  <td>€{p.devicePrices[2]}</td>
                  <td>€{p.devicePrices[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Que internet precisas, e há atraso em relação à TV?</h2>
        <p>
          Para ver futebol em Full HD, conta com 15 a 20 Mbps estáveis por ecrã; para 4K, 25 Mbps ou
          mais. Mais importante do que a velocidade máxima é a estabilidade: liga a TV ou a box por
          cabo de rede sempre que possas, porque o Wi-Fi é a causa mais comum de cortes em noites de
          jogo. Faz as contas para a tua casa em{" "}
          <Link href="/blog/internet-minima-iptv-mbps">internet mínima para IPTV</Link>.
        </p>
        <p>
          Qualquer transmissão pela internet chega com alguns segundos de diferença em relação à
          emissão por cabo ou satélite, e isso também acontece nas apps oficiais de streaming. Na
          prática, só notas se o vizinho festejar o golo antes de ti. Se a imagem parar ou cortar,
          segue os passos de{" "}
          <Link href="/blog/resolver-buffering-cortes-iptv">como resolver o buffering</Link>.
        </p>

        <h2>Que app descarregar para ver futebol em IPTV?</h2>
        <p>
          Para o IPTV futebol Portugal não precisas de descarregar nada da IPTV PT: usas uma app IPTV de confiança e colas os
          dados de acesso que te enviamos. As que recomendamos para futebol:
        </p>
        <ul>
          <li><strong>TiviMate</strong> (Fire TV Stick e Android TV): o melhor guia de programação e Catch-Up num toque. Lê a <Link href="/blog/tivimate-analise-completa">análise do TiviMate</Link>.</li>
          <li><strong>IPTV Smarters Pro</strong> (telemóvel, tablet, Smart TV e PC): a mais fácil para ver a bola no telemóvel. Vê <Link href="/blog/iptv-smarters-pro-como-instalar-configurar">como instalar o IPTV Smarters Pro</Link>.</li>
          <li><strong>IBO Player</strong> (Smart TV Samsung e LG): ativação pelo endereço MAC da TV, sem box extra.</li>
        </ul>
        <p>
          A lista completa, com links das lojas oficiais, está em{" "}
          <Link href="/aplicacoes">aplicações IPTV compatíveis</Link>.
        </p>

        <h2>Testa o IPTV num jogo antes de pagar</h2>
        <p>
          A melhor forma de avaliar um serviço de IPTV futebol Portugal é vê-lo à hora a que mais conta:
          pede o{" "}
          <a href={trialLink} target="_blank" rel="noopener noreferrer">teste grátis de 3 horas</a>{" "}
          para uma noite de jogo, muda entre canais desportivos durante o intervalo e confirma a
          imagem no teu ecrã. Se gostares, escolhe um <Link href="/planos">plano IPTV Portugal</Link>,
          sem fidelização. Sobre a parte legal, explicamos a diferença entre a tecnologia e o serviço
          em <Link href="/blog/iptv-e-legal-em-portugal">o IPTV é legal em Portugal?</Link>
        </p>
      </div>
    </section>
  );
}
