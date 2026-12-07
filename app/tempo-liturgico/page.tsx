import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs/breadcrumbs";
import JsonLd from "@/components/jsonld/JsonLd";
import { NewsletterPanel } from "@/components/newsletter-panel";
import { buildPageMetadata, DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";

const title = "O que é tempo litúrgico e quais são os tempos da Igreja";
const description =
  "Tempo litúrgico é cada período do ano da Igreja: Advento, Natal, Quaresma, Tríduo Pascal, Tempo Pascal e Tempo Comum. Veja datas, sentido e cores.";
const path = "/tempo-liturgico";

export const metadata: Metadata = buildPageMetadata({ title, description, path, type: "article" });

export default function Page() {
  return (
    <div className="reading-container space-y-8">
      <Breadcrumbs items={[{ label: title, href: path }]} className="mb-4" />
      <article className="editorial-prose">
        <h1>{title}</h1>
        <p>
          <strong>Tempo litúrgico</strong> é cada um dos períodos em que a Igreja divide o ano para celebrar, passo a passo, o mistério de Cristo: Advento, Natal, Quaresma, Tríduo Pascal, Tempo Pascal e Tempo Comum. Cada tempo tem leituras, orações e cor próprias, e todos giram em torno da Páscoa, porque o ano litúrgico é &ldquo;o desenrolar dos diferentes aspectos do único mistério pascal&rdquo; (
          <a href="https://www.vatican.va/content/dam/wss/archive/cathechism_po/index_new/p2s1cap2_1135-1209_po.html">Catecismo da Igreja Católica, n. 1171</a>).
        </p>
        <p>
          O <strong>ano litúrgico</strong> organiza a celebração cristã ao redor de todo o mistério da vida, morte, ressurreição e glorificação de Jesus Cristo. Seu ritmo não coincide simplesmente com o calendário civil de janeiro a dezembro: ele começa no Primeiro Domingo do Advento (entre o final de novembro e o início de dezembro) e encerra-se na Solenidade de Nosso Senhor Jesus Cristo, Rei do Universo, atravessando tempos sagrados com ênfases espirituais próprias.
        </p>

        <h2>Um caminho de fé ao longo do ano</h2>
        <p>
          Ao distribuir a memória dos mistérios da Redenção ao longo das semanas do ano, a Igreja não apenas recorda fatos históricos, mas abre aos fiéis a riqueza da graça salvadora de Cristo em cada etapa da existência:
        </p>
        <ul>
          <li>
            <strong>Tempo do Advento:</strong> Quatro semanas de vigilância alegre e preparação espiritual com dupla dimensão: preparar a celebração do Natal do Senhor e renovar a esperança na segunda vinda gloriosa de Cristo. Veja{" "}
            <Link href="/blog/o-que-e-o-advento">o que é o Advento</Link> e{" "}
            <Link href="/blog/como-viver-o-advento-preparacao-espiritual-para-o-natal">como viver o Advento</Link>.
          </li>
          <li>
            <strong>Tempo do Natal:</strong> Inicia-se nas Primeiras Vésperas do Natal (24 de dezembro à noite) e estende-se até a Festa do Batismo do Senhor, contemplando a Encarnação do Verbo, a Sagrada Família, Santa Maria Mãe de Deus e a Epifania do Senhor a todos os povos.
          </li>
          <li>
            <strong>Tempo da Quaresma:</strong> Quarenta dias que vão da Quarta-Feira de Cinzas até a Quinta-Feira Santa (antes da Missa da Ceia do Senhor), dedicados à conversão do coração por meio da oração, do jejum e da esmola.
          </li>
          <li>
            <strong>Sagrado Tríduo Pascal:</strong> O coração e ápice de todo o ano litúrgico, celebrando a Paixão, Morte, Sepultura e Ressurreição de Cristo desde a noite da Quinta-Feira Santa até o Domingo da Páscoa.
          </li>
          <li>
            <strong>Tempo Pascal:</strong> Cinquenta dias celebrados como um único grande domingo de alegria, da Páscoa da Ressurreição até a Solenidade de Pentecostes, com a efusão do Espírito Santo sobre a Igreja.
          </li>
          <li>
            <strong>Tempo Comum:</strong> Composto por 33 ou 34 semanas divididas em duas partes (após o Batismo do Senhor até a terça-feira antes das Cinzas, e após Pentecostes até o Advento). Percorre a vida pública, o ministério e os ensinamentos de Jesus, ajudando a fé a amadurecer na fidelidade cotidiana.
          </li>
        </ul>

        <h2>Graus das celebrações: Solenidades, Festas e Memórias</h2>
        <p>
          Enquanto caminha pelos tempos litúrgicos, a Igreja celebra também a Virgem Maria, os Apóstolos, os Mártires e os Santos, organizados segundo a importância litúrgica de cada dia:
        </p>
        <ul>
          <li>
            <strong>Solenidades:</strong> São os dias de grau mais elevado, dedicados aos maiores mistérios da fé, à Virgem Maria e a santos de relevância universal (como São José, São João Batista, São Pedro e São Paulo, Todos os Santos). Contam com três leituras bíblicas, oração do <em>Glória</em> e <em>Credo</em>.
          </li>
          <li>
            <strong>Festas:</strong> Celebram mistérios do Senhor, títulos marianos ou os Apóstolos e Evangelistas dentro dos limites do dia natural, incluindo o hino do <em>Glória</em>.
          </li>
          <li>
            <strong>Memórias (Obrigatórias ou Facultativas):</strong> Recordam o testemunho dos santos na vida cotidiana da Igreja, normalmente mantendo as leituras feriais do dia para preservar a leitura contínua da Palavra de Deus.
          </li>
        </ul>

        <h2>Por que as leituras mudam a cada dia e a cada ano?</h2>
        <p>
          As leituras bíblicas são distribuídas pela Igreja no Lecionário em um ciclo de três anos para os domingos (<strong>Anos A, B e C</strong>, dedicados respectivamente aos Evangelhos de Mateus, Marcos e Lucas) e um ciclo de dois anos para a primeira leitura dos dias de semana (<strong>Anos Pares e Ímpares</strong>). Assim, a comunidade escuta diferentes partes da Escritura e acompanha cada etapa do calendário com profundidade. No{" "}
          <Link href="/liturgia">calendário litúrgico</Link>, é possível percorrer essas datas e observar sua continuidade.
        </p>

        <h2>As Cores Litúrgicas e o seu Sentido Espiritual</h2>
        <p>
          A mudança dos tempos e celebrações ao longo do ano litúrgico torna-se visível nos paramentos do altar e das vestes sagradas segundo o capítulo VI da <em>Instrução Geral do Missal Romano</em> (n. 346):
        </p>
        <ul>
          <li>
            <strong>Branco:</strong> Utilizado no Tempo Pascal, no Tempo do Natal, nas Solenidades e Festas do Senhor (exceto as da Paixão), da Virgem Maria, dos Anjos e dos Santos não mártires. Simboliza a luz divina, a alegria da Ressurreição, a pureza e a glória celeste.
          </li>
          <li>
            <strong>Verde:</strong> Utilizado nos domingos e dias de semana do Tempo Comum. Simboliza a esperança cristã, a vitalidade da fé e o crescimento perseverante da semente do Evangelho no cotidiano.
          </li>
          <li>
            <strong>Roxo (ou Violeta):</strong> Utilizado no Tempo do Advento e no Tempo da Quaresma, bem como nas celebrações penitenciais e nas Missas pelos fiéis defuntos. Recorda a vigilância, a conversão do coração, a humildade e a expectativa confiante.
          </li>
          <li>
            <strong>Vermelho:</strong> Utilizado no Domingo de Ramos, na Sexta-Feira Santa, no Domingo de Pentecostes, nas festas da Paixão do Senhor e nas celebrações dos Apóstolos, Evangelistas e Santos Mártires. Evoca o fogo abrasador do Espírito Santo e o amor supremo testemunhado pelo sangue derramado por Cristo.
          </li>
          <li>
            <strong>Rosa:</strong> Pode ser utilizado em dois domingos específicos de alegria no meio da preparação: o 3º Domingo do Advento (<em>Gaudete</em>) e o 4º Domingo da Quaresma (<em>Laetare</em>), anunciando que a grande festa já se aproxima.
          </li>
        </ul>

        <h2>O Domingo como fundamento e núcleo de todo o Ano Litúrgico</h2>
        <p>
          Segundo a Constituição Conciliar <em>Sacrosanctum Concilium</em> (n. 106), por tradição apostólica que nasce do próprio dia da Ressurreição de Cristo, a Igreja celebra o mistério pascal a cada oitavo dia, justamente chamado <strong>Dia do Senhor</strong> ou <strong>Domingo</strong>. Por isso, o domingo é a festa primordial de preceito proposta à piedade dos fiéis, o alicerce sobre o qual se estrutura todo o calendário anual da Igreja.
        </p>

        <h2>Acompanhe o dia presente</h2>
        <p>
          A maneira mais concreta de perceber esse ritmo espiritual é acompanhar diariamente a{" "}
          <Link href="/liturgia/hoje">liturgia de hoje</Link>, praticar a{" "}
          <Link href="/lectio-divina">Lectio divina</Link> e consultar os nossos artigos de formação no{" "}
          <Link href="/blog">blog da LiturgiaNews</Link>. Se desejar criar o hábito de oração matinal,{" "}
          <Link href="#newsletter">assine a newsletter gratuita</Link> para receber a leitura de cada manhã diretamente em seu e-mail.
        </p>
        <hr />
        <p className="text-xs text-slate-600">
          <em>Referências documentais: Normas Universais sobre o Ano Litúrgico e o Calendário (nn. 1-61), Constituição Conciliar Sacrosanctum Concilium (nn. 102-111), Instrução Geral do Missal Romano (IGMR, n. 346), Catecismo da Igreja Católica (nn. 1163-1173).</em>
        </p>
      </article>
      <NewsletterPanel source="tempo_liturgico" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          image: [DEFAULT_OG_IMAGE.url],
          author: { "@type": "Organization", name: "LiturgiaNews", url: SITE_URL },
          publisher: {
            "@type": "Organization",
            name: "LiturgiaNews",
            url: SITE_URL,
            logo: { "@type": "ImageObject", url: `${SITE_URL}/images/android-chrome-192x192.png`, width: 192, height: 192 },
          },
          mainEntityOfPage: `${SITE_URL}${path}`,
          inLanguage: "pt-BR",
        }}
      />
    </div>
  );
}
