import Link from "next/link";
import { whatsappUrl } from "@/lib/site-data";
import { currentYear } from "@/lib/year";

/**
 * Guia rápido na homepage: responde às pesquisas à volta de "iptv portugal"
 * (preço, barato, melhor, canais portugueses, lista m3u, download, teste grátis)
 * e às perguntas que o Google mostra em "Outras perguntas".
 */
export function HomeGuideSection() {
  const year = currentYear();
  return (
    <section className="section shell" id="guia">
      <p className="eyebrow">GUIA RÁPIDO {year}</p>
      <aside className="article-answer" aria-label="Resposta rápida">
        <strong>Resposta rápida</strong>
        <p>
          O IPTV Portugal é televisão pela internet com mais de 60 canais portugueses (RTP, SIC, TVI,
          CMTV), mais de 80 canais de desporto (Sport TV, Eleven, DAZN, Benfica TV) e mais de 120.000
          filmes e séries. Custa €15 por mês ou €62 por ano, sem fidelização, funciona em Smart TV,
          Fire TV Stick, box, telemóvel e PC, e tem teste grátis de 3 horas.
        </p>
      </aside>
      <div className="article-body home-guide">
        <h2>IPTV Portugal: o que é e como funciona</h2>
        <p>
          O IPTV é televisão entregue pela internet em vez de cabo ou satélite. Em vez de uma
          box da operadora, usas uma aplicação na Smart TV, no Fire TV Stick, numa Android TV Box, no
          telemóvel ou no computador. Depois de assinares, recebes os teus dados de acesso (uma lista
          M3U ou um login Xtream Codes), colas esses dados na app e os canais aparecem organizados por
          categoria, com guia de programação (EPG) e Catch-Up.
        </p>
        <p>
          A grande diferença para a televisão tradicional é a liberdade: não há técnico, não há
          fidelização e podes ver no ecrã que já tens em casa. Basta uma ligação estável de 15 a 20
          Mbps por ecrã para ver em Full HD, e 25 Mbps ou mais para 4K. Se tiveres dúvidas sobre a velocidade,
          vê o nosso guia sobre a <Link href="/blog/internet-minima-iptv-mbps">internet mínima para IPTV</Link>.
        </p>

        <h2>Canais portugueses incluídos no IPTV Portugal</h2>
        <p>
          Os canais nacionais são a razão principal para escolher um serviço feito para Portugal em vez
          de um serviço genérico. Na nossa lista tens mais de 60 canais portugueses e mais de 80 canais de desporto,
          organizados por categoria:
        </p>
        <ul>
          <li><strong>Generalistas:</strong> RTP1, RTP2, SIC e TVI, em HD.</li>
          <li><strong>Informação:</strong> RTP3, SIC Notícias, CNN Portugal e CMTV.</li>
          <li><strong>Desporto:</strong> canais Sport TV, Eleven, DAZN, Benfica TV, Sporting TV e Porto Canal.</li>
          <li><strong>Entretenimento:</strong> SIC Mulher, SIC Radical, TVI Reality, RTP Memória e canais regionais.</li>
          <li><strong>Para portugueses e brasileiros:</strong> canais do Brasil, como a Globo, e milhares de canais internacionais.</li>
        </ul>
        <p>
          A lista completa, com todos os canais por grupo, está na página{" "}
          <Link href="/lista-iptv-portugal">lista IPTV Portugal</Link>. Para o futebol, vê o que
          confirmar antes de assinar em{" "}
          <Link href="/blog/sport-tv-eleven-benfica-tv-iptv">Sport TV, Eleven e Benfica TV no IPTV</Link>.
        </p>

        <h2>Quanto custa o IPTV Portugal em {year}?</h2>
        <p>
          A assinatura custa €15 por mês no plano mensal e fica mais barata quanto
          maior for a duração: €32 por 3 meses, €42 por 6 meses e €62 por ano, o que dá cerca de
          €5,17 por mês. Todos os planos têm os mesmos canais, filmes e séries; só muda a duração.
        </p>
        <div className="article-table-wrap">
          <table className="article-table">
            <caption>Preço por plano para 1 ecrã (2 ou 3 ecrãs: ver planos)</caption>
            <thead>
              <tr><th>Plano</th><th>Preço</th><th>Custo por mês</th></tr>
            </thead>
            <tbody>
              <tr><th>Mensal</th><td>€15</td><td>€15,00</td></tr>
              <tr><th>Trimestral</th><td>€32</td><td>≈ €10,67</td></tr>
              <tr><th>Semestral</th><td>€42</td><td>€7,00</td></tr>
              <tr><th>Anual</th><td>€62</td><td>≈ €5,17</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Para comparar: um pacote de televisão das operadoras custa normalmente entre €35 e €90 por
          mês, com fidelização de 12 a 24 meses, e os canais de desporto pagam-se à parte. Vê todos
          os detalhes e as opções para várias TVs em <Link href="/planos">preços IPTV Portugal</Link>.
        </p>

        <h2>IPTV Portugal barato ou grátis: onde está a diferença</h2>
        <p>
          O IPTV mais barato que funciona bem é um plano anual, a cerca de €5 por mês; as listas
          grátis custam zero mas param em poucos dias. Procurar um IPTV barato faz sentido, mas há um
          limite: as listas grátis que
          circulam em fóruns e grupos de Telegram param em poucos dias, cortam nos jogos grandes e não
          têm ninguém a quem pedir ajuda. Preços muito abaixo de €5 por mês costumam significar
          servidores sobrecarregados. O plano anual é a forma mais barata de ter um serviço estável,
          com suporte em português. Explicamos os riscos em{" "}
          <Link href="/blog/iptv-gratis-vale-o-risco">IPTV grátis vale o risco?</Link>
        </p>

        <h2>Qual é o melhor IPTV em Portugal? 5 critérios para comparar</h2>
        <p>
          O melhor IPTV em Portugal em {year} é o que junta canais portugueses em HD, estabilidade nas
          noites de futebol, teste antes de pagar e suporte em português, não o que promete mais
          canais. Antes de escolher, compara estes cinco pontos:
        </p>
        <ul>
          <li><strong>Canais portugueses reais:</strong> RTP, SIC, TVI e Sport TV em HD, não apenas números grandes.</li>
          <li><strong>Estabilidade em horário nobre:</strong> testa numa noite de futebol, não numa tarde calma.</li>
          <li><strong>Teste antes de pagar:</strong> um fornecedor sério deixa-te experimentar no teu próprio ecrã.</li>
          <li><strong>Suporte em português:</strong> resposta rápida por WhatsApp quando algo falha.</li>
          <li><strong>Preço claro e sem fidelização:</strong> preços públicos, política de reembolso e termos escritos.</li>
        </ul>
        <p>
          Fizemos uma comparação completa em{" "}
          <Link href="/melhor-iptv-portugal">melhor IPTV Portugal {year}</Link>.
        </p>

        <h2>Lista IPTV Portugal em M3U ou Xtream Codes</h2>
        <p>
          A lista IPTV Portugal é o acesso pessoal aos canais que recebes depois de assinar, em M3U
          ou em Xtream Codes. Recebes a tua lista nos dois formatos: um link M3U, que
          funciona em quase todas as apps, e um login Xtream Codes (servidor, utilizador e
          palavra-passe), que carrega os canais, os filmes e o guia de programação de forma mais rápida.
          A lista é pessoal, atualizada por nós, e não precisas de procurar links novos quando um canal
          muda. Vê a diferença entre os dois em <Link href="/blog/m3u-vs-xtream-codes">M3U vs. Xtream Codes</Link>.
        </p>

        <h2>Descarregar a app e começar a ver</h2>
        <p>
          Não precisas de descarregar uma app própria nossa: o serviço funciona em
          apps conhecidas como IPTV Smarters Pro, TiviMate, IBO Player ou Smart IPTV. Escolhe a app
          para o teu aparelho em <Link href="/aplicacoes">aplicações IPTV</Link>, segue o guia do{" "}
          <Link href="/dispositivos">teu dispositivo</Link> e, se quiseres experimentar primeiro,{" "}
          <a href={whatsappUrl("Olá! Quero pedir o teste grátis de 3 horas.")} target="_blank" rel="noopener noreferrer">
            pede o teste grátis de 3 horas
          </a>{" "}
          por WhatsApp.
        </p>
      </div>
    </section>
  );
}
