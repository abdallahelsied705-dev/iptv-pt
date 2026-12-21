/**
 * Texto alternativo (alt) das capas do blog: descreve o que a imagem mostra, com a palavra-chave do artigo.
 * Chave = caminho da capa (post.cover). Sem entrada, usa-se o título do artigo.
 */
const capa = (titulo: string) => `Capa do guia «${titulo}» do IPTV PT, título em letras brancas sobre fundo verde`;

export const coverAlts: Record<string, string> = {
  "/images/melhor-iptv-portugal-2026.webp":
    "Melhor IPTV em Portugal 2026: Smart TV com jogos de futebol em direto numa sala acolhedora, com comando e café",
  "/images/iptv-e-legal-em-portugal.webp":
    "IPTV é legal em Portugal? Martelo de juiz e balança da justiça ao lado de um comando e de uma TV com canais desportivos",
  "/images/como-instalar-iptv-smart-tv.webp":
    "Como instalar IPTV na Smart TV: mão com comando a abrir o menu de apps numa televisão da sala",
  "/images/iptv-firestick-portugal.webp":
    "IPTV no Firestick em Portugal: mão com o comando Fire TV e o stick ligado à parte de trás da televisão",
  "/images/sport-tv-eleven-benfica-tv-iptv.webp":
    "Sport TV, Eleven e Benfica TV por IPTV: estádio de futebol iluminado numa TV curva, com pipocas na mesa",
  "/images/iptv-vs-streaming-netflix-disney.webp":
    "IPTV vs. streaming como Netflix e Disney+: mosaico de filmes e séries ao lado de um ícone verde de emissão em direto",
  "/images/quanto-custa-iptv-portugal-2026.webp":
    "Quanto custa IPTV em Portugal em 2026: calculadora, moedas de euro, bloco de notas e comando numa mesa de madeira",
  "/images/resolver-buffering-cortes-iptv.webp":
    "Resolver buffering e cortes no IPTV: televisão com o ícone de carregamento a rodar a meio de um jogo",
  "/images/iptv-gratis-vale-o-risco.webp":
    "IPTV grátis vale o risco? Cadeado verde iluminado sobre fundo escuro, símbolo de segurança",
  "/images/ibo-player-vs-smart-iptv.webp":
    "IBO Player vs. Smart IPTV: código de ativação do dispositivo no ecrã da TV e mão com comando",
  "/images/iptv-portugueses-no-estrangeiro.webp": capa("IPTV para Portugueses no Estrangeiro"),
  "/images/instalar-iptv-android-tv-box.webp": capa("Como Instalar IPTV numa Android TV Box"),
  "/images/iptv-vs-meo-nos-vodafone.webp": capa("IPTV vs. MEO, NOS e Vodafone TV"),
  "/images/quanto-custa-ver-futebol-portugal-estudo.webp":
    "Gráfico de barras do estudo de preços de dezembro de 2026: custo anual de ver futebol e TV em Portugal, de 311,88 € só com a Liga Portugal a 1.265,28 € com todo o futebol e três plataformas de streaming",
  "/images/m3u-vs-xtream-codes.webp": capa("M3U ou Xtream Codes? A Diferença Explicada"),
  "/images/champions-league-iptv-2026.webp": capa("Ver a Champions League 2026/27 em IPTV"),
  "/images/instalar-iptv-iphone-ipad.webp": capa("Como Configurar IPTV no iPhone e iPad"),
  "/images/epg-guia-programacao-iptv.webp": capa("O Que é o EPG e Como Aproveitar o Guia de Canais"),
  "/images/internet-minima-iptv-mbps.webp": capa("Que Velocidade de Internet Precisas para IPTV"),
  "/images/tivimate-analise-completa.webp": capa("TiviMate: Análise Completa da App"),
  "/images/iptv-mag-box-configuracao.webp": capa("Como Configurar IPTV numa MAG Box"),
  "/images/cancelar-trocar-fornecedor-iptv.webp": capa("Como Cancelar ou Trocar de Fornecedor IPTV"),
  "/images/sinais-fornecedor-iptv-vai-fechar.webp": capa("5 Sinais de Que o Teu Fornecedor Vai Fechar"),
  "/images/iptv-multiplas-tvs-casa.webp": capa("IPTV em Várias Televisões ao Mesmo Tempo"),
  "/images/formula1-iptv-portugal.webp": capa("Ver Fórmula 1 em Portugal via IPTV"),
  "/images/router-wifi-configuracao-iptv.webp": capa("Configurar o Router e Wi-Fi para IPTV"),
  "/images/catch-up-tv-iptv-explicado.webp": capa("O Que é Catch-up TV no Teu Serviço IPTV"),
  "/images/vod-filmes-series-iptv.webp": capa("Catálogo VOD: Filmes e Séries no IPTV"),
  "/images/iptv-criancas-controlo-parental.webp": capa("IPTV para Famílias: Canais Infantis"),
  "/images/liga-portugal-iptv-2026.webp": capa("Liga Portugal 2026/27 na IPTV"),
  "/images/android-vs-ios-iptv-apps.webp": capa("IPTV no Android vs. iOS"),
  "/images/pagamento-metodos-iptv-portugal.webp": capa("Métodos de Pagamento IPTV em Portugal"),
  "/images/gse-smart-iptv-vs-smarters-pro.webp": capa("GSE Smart IPTV vs. IPTV Smarters Pro"),
  "/images/iptv-chromecast-google-tv.webp": capa("Como Usar IPTV no Chromecast com Google TV"),
  "/images/nba-iptv-portugal.webp": capa("Ver a NBA em Portugal via IPTV"),
  "/images/iptv-viagens-estrangeiro-hotel.webp": capa("Como Usar o Teu IPTV em Viagem"),
  "/images/vpn-iptv-portugal-verdade.webp": capa("Precisas de VPN para Usar IPTV?"),
  "/images/erro-nao-autorizado-iptv.webp": capa("Erro 'Não Autorizado' no IPTV: Como Resolver"),
  "/images/melhores-apps-iptv-smart-tv-2026.webp": capa("Melhores Apps IPTV para Samsung e LG"),
  "/images/black-friday-iptv-portugal.webp": capa("Black Friday IPTV Portugal: Vale a Pena?"),
  "/images/guia-definitivo-iptv-portugal-2026.webp": capa("Guia Definitivo IPTV Portugal 2026"),
  "/images/iptv-smarters-pro-como-instalar-configurar.webp":
    "IPTV Smarters Pro: ecrã de login da app na Smart TV, com campos de utilizador e palavra-passe e comando na mão",
  "/images/listas-iptv-m3u-portugal.webp":
    "Listas IPTV M3U em Portugal: portátil com uma lista de canais em código, comando e telemóvel na secretária",
  "/images/melhor-iptv-player-2026.webp":
    "Melhor IPTV player 2026: telemóvel, tablet, Firestick e comando com apps de filmes e séries abertas",
  "/images/teste-iptv-gratis-portugal.webp":
    "Teste IPTV grátis em Portugal: lista de verificação num bloco de notas em frente a uma TV com futebol em direto",
  "/images/o-que-e-iptv-como-funciona.webp":
    "O que é IPTV e como funciona: router de internet com o sinal a chegar à Smart TV da sala por cabos de luz",
  "/images/melhor-box-iptv-2026.webp":
    "Melhor box IPTV 2026: Android TV Box, Firestick e comandos lado a lado numa mesa em frente à TV",
  "/images/iptv-4k-portugal-o-que-precisas.webp":
    "IPTV 4K em Portugal: paisagem de montanha em ultra alta definição numa TV grande ligada a uma box por cabo de rede",
  "/images/iptv-kodi-como-configurar.webp":
    "IPTV no Kodi: homem com comando a configurar a app Kodi na Smart TV, com portátil ao lado",
  "/images/ver-iptv-no-pc-windows-mac.webp":
    "Ver IPTV no PC Windows e Mac: portátil e monitor a mostrar o mesmo jogo de futebol em direto numa secretária",
  "/images/comprar-iptv-portugal-seguranca.webp":
    "Comprar IPTV em Portugal com segurança: telemóvel com página de pagamento protegida por cadeado e cartão bancário",
  "/images/smart-iptv-siptv-ativar-samsung-lg.webp":
    "Ativar Smart IPTV (SIPTV) na Samsung e LG: endereço MAC da TV no ecrã e mão com comando",
  "/images/iptv-para-ver-futebol-portugal.webp":
    "IPTV para ver futebol em Portugal: amigos com cachecóis da seleção a festejar um golo em frente à TV",
  "/images/set-iptv-net-iptv-duplex-hot-iptv.webp":
    "SET IPTV, Net IPTV, Duplex e Hot IPTV: menu de apps com ícones de filmes, TV, séries e jogos numa Smart TV",
  "/images/iptv-brasil-canais-brasileiros-portugal.webp":
    "IPTV Brasil em Portugal: família no sofá a ver uma novela brasileira na TV, com Lisboa vista da janela",
  "/images/iptv-org-github-playlists-publicas.webp":
    "iptv-org no GitHub: portátil com o repositório de playlists públicas e monitor com um canal de notícias",
  "/images/ver-tv-online-portugal-opcoes.webp":
    "Ver TV online em Portugal: portátil com futebol, tablet com filme e telemóvel com desenhos animados na mesa",
  "/images/tivimate-vs-iptv-smarters-pro.webp":
    "TiviMate vs. IPTV Smarters Pro: Smart TV com guia de canais frente a frente com um tablet com filmes",
  "/images/colocar-lista-iptv-smart-tv-lg.webp":
    "Colocar lista IPTV na Smart TV LG: mensagem com os dados da lista no telemóvel e confirmação verde no ecrã da TV",
};

export function coverAlt(cover: string | undefined, fallback: string): string {
  return (cover && coverAlts[cover]) || fallback;
}
