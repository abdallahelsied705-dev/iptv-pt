import Link from "next/link";
import { whatsappUrl } from "@/lib/site-data";

/**
 * Guia da página /lista-iptv-portugal. A pesquisa "lista iptv portugal" é sobretudo
 * informativa (listas grátis, GitHub, legal, M3U): a página responde a isso primeiro
 * e mostra a lista de canais por grupo, depois a lista paga.
 * Canais = só os que o site já anuncia (confirmar com o dono antes de acrescentar).
 */
export const channelGroups = [
  { group: "Generalistas", channels: ["RTP1", "RTP2", "SIC", "TVI"] },
  { group: "Informação", channels: ["RTP3", "SIC Notícias", "CNN Portugal", "CMTV"] },
  { group: "Desporto", channels: ["Canais Sport TV", "Eleven", "DAZN", "Benfica TV", "Sporting TV", "Porto Canal"] },
  { group: "Entretenimento", channels: ["SIC Mulher", "SIC Radical", "TVI Reality", "RTP Memória"] },
  { group: "Regionais", channels: ["Canais regionais portugueses"] },
  { group: "Brasil", channels: ["Globo e outros canais brasileiros"] },
  { group: "Filmes e séries (VOD)", channels: ["Mais de 120.000 títulos, atualizados todas as semanas, com legendas PT-PT"] },
];

const freeVsPaid = [
  ["Canais portugueses", "Só os abertos (RTP e alguns diretos gratuitos)", "Mais de 60, com desporto e informação"],
  ["Estabilidade em jogos grandes", "Cai ou some sem aviso", "Servidores dimensionados para picos"],
  ["Atualização da lista", "Depende de voluntários", "Feita por nós, chega sozinha à app"],
  ["Guia (EPG) e Catch-Up", "Raramente", "Incluídos nos canais que suportam"],
  ["Suporte", "Nenhum", "Em português, por WhatsApp e e-mail"],
  ["Preço", "Grátis", "Desde €15/mês ou €62/ano, sem fidelização"],
];

const apps = [
  ["IPTV Smarters Pro", "Telemóvel, tablet, Smart TV, PC", "M3U e Xtream"],
  ["TiviMate", "Fire TV Stick, Android TV, box", "M3U e Xtream"],
  ["IBO Player", "Smart TV Samsung e LG", "M3U (pelo endereço MAC)"],
  ["VLC", "PC e Mac", "M3U (sem guia de programação)"],
];

export function ListaGuideSection() {
  const trialLink = whatsappUrl("Olá! Quero testar a lista IPTV Portugal (teste grátis de 3 horas).");
  return (
    <section className="section shell" id="guia">
      <p className="eyebrow">GUIA DA LISTA · 2027</p>
      <aside className="article-answer" aria-label="Resposta rápida">
        <strong>Resposta rápida</strong>
        <p>
          Uma lista IPTV Portugal é um ficheiro M3U, ou um login Xtream Codes, que carrega os canais
          portugueses numa app IPTV. As listas grátis só têm de forma legal os canais abertos e param
          com frequência. A nossa lista traz mais de 60 canais portugueses, mais de 80 de desporto e
          120.000 filmes e séries, atualizada por nós, desde €15 por mês, com teste grátis de 3 horas.
        </p>
      </aside>

      <div className="article-body home-guide">
        <h2>Lista de canais IPTV Portugal por grupo</h2>
        <p>
          Esta é a lista de canais portugueses que recebes, organizada pelos mesmos grupos que vês
          na app, com guia de programação (EPG) e Catch-Up nos canais que o suportam:
        </p>
        <div className="article-table-wrap">
          <table className="article-table">
            <caption>Canais portugueses incluídos, por grupo</caption>
            <thead>
              <tr><th>Grupo</th><th>Canais</th></tr>
            </thead>
            <tbody>
              {channelGroups.map((row) => (
                <tr key={row.group}><th>{row.group}</th><td>{row.channels.join(", ")}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          No total são mais de 25.000 canais em direto, com canais de Espanha, França, Reino Unido,
          Brasil e EUA além dos portugueses. Queres confirmar um canal antes de assinar? Pergunta-nos
          por WhatsApp ou confirma-o durante o teste grátis.
        </p>

        <h2>Existe uma lista IPTV Portugal grátis e legal?</h2>
        <p>
          Sim, mas só com os canais que já são gratuitos. A RTP transmite os seus canais em direto
          de graça na RTP Play, e a SIC e a TVI têm apps próprias com alguns diretos gratuitos. Há
          listas M3U públicas, no GitHub e noutros sites, que juntam esses streams oficiais num só
          ficheiro: são legais, mas não têm canais pagos e deixam de funcionar quando um link muda.
        </p>
        <p>
          As listas &quot;grátis&quot; com canais pagos, partilhadas em grupos de Telegram, fóruns ou
          vídeos do YouTube, são outra coisa: ninguém tem direitos sobre o que distribuem, cortam
          quando há futebol e podem trazer apps com publicidade agressiva ou malware. Explicamos os
          riscos em <Link href="/blog/iptv-gratis-vale-o-risco">IPTV grátis: vale o risco?</Link> e
          o enquadramento legal em <Link href="/blog/iptv-e-legal-em-portugal">o IPTV é legal em Portugal?</Link>
        </p>

        <h2>Lista grátis vs. lista paga: o que muda na prática</h2>
        <div className="article-table-wrap">
          <table className="article-table">
            <caption>Lista IPTV grátis comparada com a nossa lista paga</caption>
            <thead>
              <tr><th>Critério</th><th>Lista grátis</th><th>Lista IPTV PT</th></tr>
            </thead>
            <tbody>
              {freeVsPaid.map(([c, free, paid]) => (
                <tr key={c}><th>{c}</th><td>{free}</td><td>{paid}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>M3U ou Xtream Codes: em que formato recebes a lista</h2>
        <p>Recebes os dois formatos e usas o que a tua app preferir:</p>
        <ul>
          <li><strong>Lista M3U:</strong> um único link que funciona em quase todas as apps, incluindo o IBO Player nas Smart TV Samsung e LG e o VLC no computador.</li>
          <li><strong>Xtream Codes:</strong> servidor, utilizador e palavra-passe. Carrega canais, filmes, séries e EPG mais depressa, e é o ideal para o IPTV Smarters Pro e o TiviMate.</li>
          <li><strong>MAG Box:</strong> ativação pelo endereço MAC do aparelho.</li>
        </ul>
        <p>
          As diferenças estão explicadas em <Link href="/blog/m3u-vs-xtream-codes">M3U vs. Xtream Codes</Link>,
          e a verdade sobre as listas que circulam na internet em{" "}
          <Link href="/blog/listas-iptv-m3u-portugal">listas IPTV M3U em Portugal</Link>.
        </p>

        <h2>Em que app abrir a lista M3U?</h2>
        <div className="article-table-wrap">
          <table className="article-table">
            <caption>Apps recomendadas para abrir a lista</caption>
            <thead>
              <tr><th>App</th><th>Aparelhos</th><th>Formato</th></tr>
            </thead>
            <tbody>
              {apps.map(([a, d, f]) => (
                <tr key={a}><th>{a}</th><td>{d}</td><td>{f}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          No VLC, abre <em>Media › Abrir fluxo de rede</em> e cola o link M3U: serve para testar, mas
          não mostra o guia de programação. Para o dia a dia, usa uma das apps acima. Vê todas as
          opções em <Link href="/aplicacoes">aplicações IPTV compatíveis</Link> e as{" "}
          <Link href="/blog/melhores-apps-iptv-smart-tv-2026">melhores apps para Smart TV</Link>.
        </p>

        <h2>Como receber e instalar a tua lista em 4 passos</h2>
        <ul>
          <li><strong>1. Escolhe o plano</strong> em <Link href="/planos">preços IPTV Portugal</Link>, ou pede primeiro o teste.</li>
          <li><strong>2. Recebe os dados</strong> por WhatsApp ou e-mail, em poucos minutos.</li>
          <li><strong>3. Instala a app</strong> no teu aparelho: vê os guias por <Link href="/dispositivos">dispositivo</Link> e para o <Link href="/blog/iptv-firestick-portugal">Fire TV Stick</Link>.</li>
          <li><strong>4. Cola o link M3U ou o login Xtream</strong> e os canais aparecem organizados por grupo.</li>
        </ul>
        <p>
          Tens uma Smart TV LG? Segue o passo a passo em{" "}
          <Link href="/blog/colocar-lista-iptv-smart-tv-lg">como colocar a lista IPTV na Smart TV LG</Link>.
        </p>

        <h2>A lista é atualizada? Guia de programação e Catch-Up</h2>
        <p>
          Sim. A lista vive no nosso servidor: quando um canal muda de link ou entra um canal novo, a
          alteração chega à tua app sozinha, sem procurares uma lista nova. O guia de programação
          vem incluído, e nos canais com Catch-Up podes ver programas e jogos que já passaram. Sabe
          mais em <Link href="/blog/epg-guia-programacao-iptv">guia de programação EPG</Link>.
        </p>

        <h2>Testa a lista IPTV Portugal antes de pagar</h2>
        <p>
          Pede o{" "}
          <a href={trialLink} target="_blank" rel="noopener noreferrer">teste grátis de 3 horas</a>,
          ou um dia inteiro por €6. Escolhe uma hora com jogo ou horário nobre, muda de canal várias
          vezes e confirma os canais que mais vês. Se gostares, os planos começam em €15 por mês, ou
          cerca de €5,17 por mês no plano anual, sempre sem fidelização. Vê como funciona o{" "}
          <Link href="/blog/teste-iptv-gratis-portugal">teste IPTV grátis</Link>.
        </p>
      </div>
    </section>
  );
}
