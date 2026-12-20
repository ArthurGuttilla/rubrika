/** Textos do blog. Para publicar um novo, acrescente um item no começo de POSTS: a lista e a página saem daqui. */
import { ATUALIZADO_EM, AVISOS, DESTAQUES, localiza } from "./beneficios";
import { EPOCAS, foto } from "./epocas";
import type { DesenhoBlog } from "./desenhos";
import type { Idioma } from "./idioma";

export type Parte = { titulo?: string; paragrafos: string[]; imagem?: { src: string; prop: number; alt: string; legenda: string } };
type Texto = { tema: string; titulo: string; resumo: string; partes: Parte[] };
export type Post = { slug: string; /** AAAA-MM-DD */ data: string; autor: string; /** Ilustração a tinta, feita em lib/desenhos.ts. */ desenho: DesenhoBlog; capa?: string; pt: Texto; en: Texto };

const sala = (ano: number, l: Idioma) => {
  const e = EPOCAS.find((x) => x.ano === ano)!;
  const legenda = l === "en" ? e.legendaEn : e.legenda;
  return { src: foto(ano), prop: e.prop, alt: legenda, legenda };
};
const ofertas = (l: Idioma): Parte[] => DESTAQUES.map((b) => localiza(b, l)).map((b) => ({ titulo: b.programa, paragrafos: [`${l === "en" ? "Who it's for" : "Para quem"}: ${b.publico}.`, b.descricao, b.nota].filter(Boolean) }));

export const POSTS: Post[] = [
  {
    slug: "como-a-ia-ajudou-a-formar-o-campeao-de-xadrez",
    data: "2026-12-20",
    autor: "Arthur Guttilla",
    desenho: "xadrez",
    pt: {
      tema: "Aprendizagem",
      titulo: "Como a IA ajudou a formar o novo campeão mundial de xadrez",
      resumo: "Javokhir Sindarov chegou ao topo aos 21 anos com um estudo feito sob medida para ele. A história diz muito sobre o futuro da sala de aula.",
      partes: [
        { paragrafos: [
          "Em 10 de dezembro, em Genebra, Javokhir Sindarov empatou a 13ª partida contra o indiano Gukesh Dommaraju e fechou o placar em 7,5 a 5,5. O uzbeque tinha completado 21 anos dois dias antes. É o 19º campeão mundial de xadrez.",
          "Por muito tempo, o caminho até esse título passou por uma estante. Quem queria chegar ao topo estudava em livros as partidas dos campeões anteriores. Sindarov aprendeu de outro jeito. “É muito raro eu ler livros”, disse ao jornal El País neste ano.",
          "Ele é de uma geração que cresceu com a inteligência artificial como parceira de estudo. E a história dele ajuda a entender o que muda quando o ensino deixa de ser igual para todo mundo.",
        ] },
        { titulo: "Um parceiro de estudo que nunca para de melhorar", paragrafos: [
          "Em 1997, o computador Deep Blue venceu Garry Kasparov, então campeão mundial. Muita gente achou que era o começo do fim do xadrez. Aconteceu o contrário: os programas viraram parte do treino, e os jogadores ficaram mais fortes.",
          "Os melhores programas de hoje usam redes neurais, que aprendem a avaliar uma posição a partir de milhões de exemplos. Com eles, um jovem em Tashkent pode testar uma ideia e descobrir em segundos se ela funciona, com uma análise mais profunda do que a de qualquer mestre.",
          "E esse parceiro evolui. Antes da final, Sindarov contou que os programas mudaram muito em seis anos: jogadas antes consideradas muito ruins hoje recebem outra avaliação. Na opinião dele, o xadrez ficou mais forte. Gukesh concordou, e disse que trabalhar com o computador ensina ideias novas, melhora a defesa e elevou o nível dos jogadores.",
        ] },
        { titulo: "Do estudo igual para todos ao estudo sob medida", paragrafos: [
          "Um livro traz a mesma página para todos os leitores. Ele não sabe onde cada um trava, nem o que cada um já domina. Com a IA, o estudo pode partir da dúvida do aluno: a posição que ele não entendeu, o erro que cometeu ontem, a ideia que acabou de ter.",
          "O treino de Sindarov leva a personalização a sério. O treinador, Roman Vidonyak, dividiu o que um grande mestre precisa dominar em 17 habilidades e dá nota ao aluno em cada uma. Quando uma chega ao nível desejado, o treino passa para as outras.",
          "São cerca de 40 mil exercícios. Vidonyak diz que os programas o ajudaram muito a criá-los, com uma precisão que os treinadores de antes dificilmente alcançavam. A tecnologia dá escala e precisão, e o treinador, que conhece o aluno, decide o que ele precisa treinar agora.",
        ] },
        { titulo: "O resultado apareceu rápido", paragrafos: [
          "Os dois começaram a trabalhar juntos em janeiro de 2025. Em novembro, Sindarov venceu a Copa do Mundo. Em abril de 2026, ganhou o Torneio de Candidatos, que define o desafiante ao título, com a melhor campanha desde que o formato atual foi criado. Em dezembro, era campeão mundial.",
          "Um exemplo mostra como isso funciona. Defender posições difíceis não era o forte dele. Os dois trabalharam quase 200 posições desse tipo. No Torneio de Candidatos, ele passou boa parte de uma partida contra Fabiano Caruana na defensiva e segurou o empate. O treinador disse que, um ano antes, aquele não era o tipo de posição dele.",
          "Talento e muitas horas de treino explicam boa parte dessa trajetória. O estudo sob medida, com a inteligência artificial como apoio, trouxe um jeito melhor de usar essas horas: menos tempo no que ele já sabia, mais tempo no que faltava aprender.",
        ] },
        { titulo: "O que isso diz sobre a sala de aula", paragrafos: [
          "Até pouco tempo atrás, um estudo assim só era possível com um professor dedicado a um único aluno. Numa turma de 40, ninguém consegue preparar 40 aulas diferentes. É aí que a IA pode ajudar: o professor prepara o conteúdo uma vez, e cada aluno estuda do jeito que funciona para ele.",
          "O formato pode mudar. Um aluno entende lendo, outro ouvindo, outro respondendo perguntas. O que não muda é que ele precisa se esforçar para resolver o problema, e que alguém que o conhece precisa ter escolhido bem esse problema.",
          "É nisso que acreditamos na Rubrika. O material é do professor, o formato se adapta ao aluno, e a IA dá pistas em vez de fazer a tarefa. Sindarov teve um estudo feito para ele e chegou ao topo do mundo. Queremos que cada aluno tenha a chance de estudar assim.",
        ] },
      ],
    },
    en: {
      tema: "Learning",
      titulo: "How AI helped shape the new world chess champion",
      resumo: "Javokhir Sindarov reached the top at 21 with training tailored to him. His story says a lot about the future of the classroom.",
      partes: [
        { paragrafos: [
          "On December 10, in Geneva, Javokhir Sindarov drew the 13th game against India's Gukesh Dommaraju and closed the match at 7.5 to 5.5. The Uzbek had turned 21 two days earlier. He is the 19th world chess champion.",
          "For a long time, the road to that title ran through a bookshelf. Anyone who wanted to reach the top studied the games of earlier champions in books. Sindarov learned another way. “It's very rare that I read books,” he told the newspaper El País this year.",
          "He belongs to a generation that grew up with artificial intelligence as a study partner. And his story helps us see what changes when teaching stops being the same for everyone.",
        ] },
        { titulo: "A study partner that keeps getting better", paragrafos: [
          "In 1997, the computer Deep Blue beat Garry Kasparov, then the world champion. Many people thought it was the beginning of the end for chess. The opposite happened: engines became part of training, and players got stronger.",
          "Today's best engines use neural networks, which learn to judge a position from millions of examples. With them, a young player in Tashkent can test an idea and find out in seconds whether it works, with deeper analysis than any master could offer.",
          "And this partner evolves. Before the final, Sindarov said engines had changed a lot in six years: moves once judged very bad now get a different evaluation. In his view, chess has become stronger. Gukesh agreed, saying that working with computers teaches new ideas, improves defense and has raised the level of the players.",
        ] },
        { titulo: "From one-size-fits-all to made to measure", paragrafos: [
          "A book shows every reader the same page. It doesn't know where each one gets stuck, or what each one has already mastered. With AI, studying can start from the student's own question: the position they didn't understand, the mistake they made yesterday, the idea they just had.",
          "Sindarov's training takes personalization seriously. His coach, Roman Vidonyak, split what a grandmaster needs to master into 17 skills and grades his student on each one. When one reaches the desired level, training moves on to the others.",
          "There are about 40,000 exercises. Vidonyak says engines helped him a lot in creating them, with a precision earlier coaches could hardly reach. Technology brings scale and precision, and the coach, who knows the student, decides what he needs to practice now.",
        ] },
        { titulo: "Results came fast", paragrafos: [
          "The two began working together in January 2025. In November, Sindarov won the World Cup. In April 2026, he won the Candidates Tournament, which decides the challenger for the title, with the best score since the current format was created. By December, he was world champion.",
          "One example shows how this works. Defending difficult positions was not his strength. The two worked through almost 200 positions of that kind. At the Candidates, he spent much of a game against Fabiano Caruana on the defensive and held the draw. His coach said that, a year earlier, it had not been his kind of position.",
          "Talent and many hours of training explain much of this path. Tailored training, supported by artificial intelligence, brought a better way to use those hours: less time on what he already knew, more time on what he still had to learn.",
        ] },
        { titulo: "What this says about the classroom", paragrafos: [
          "Until recently, studying like this was only possible with a teacher devoted to a single student. In a class of 40, no one can prepare 40 different lessons. That is where AI can help: the teacher prepares the content once, and each student studies in the way that works for them.",
          "The format can change. One student understands by reading, another by listening, another by answering questions. What doesn't change is that they need to work at solving the problem, and that someone who knows them needs to have chosen that problem well.",
          "That is what we believe at Rubrika. The material belongs to the teacher, the format adapts to the student, and the AI gives hints instead of doing the homework. Sindarov had training made for him and reached the top of the world. We want every student to have the chance to study that way.",
        ] },
      ],
    },
  },
  {
    slug: "ava-obrigatorio-mec",
    data: "2026-12-20",
    autor: "Arthur Guttilla",
    desenho: "ava",
    pt: {
      tema: "Instituições",
      titulo: "Sua faculdade precisa de um AVA? O que dizem as regras do MEC",
      resumo: "Depende da modalidade do curso. Veja o que a portaria e o decreto de 2025 pedem, e o prazo para se adaptar.",
      partes: [
        { paragrafos: ["AVA é a sigla de Ambiente Virtual de Aprendizagem, o nome que o MEC dá ao que o mercado chama de LMS: o lugar onde ficam os materiais, as atividades e a comunicação da turma.", "Duas normas de 2025 tratam do assunto: o Decreto nº 12.456 e a Portaria MEC nº 506. O que elas pedem muda conforme a modalidade do curso."] },
        { titulo: "EaD e semipresencial: obrigatório", paragrafos: ["O artigo 13 da portaria pede AVA, sistema de gestão educacional, videoconferência e repositório digital de materiais. Todos precisam ter acessibilidade e inclusão."] },
        { titulo: "Presencial com parte a distância: na prática, sim", paragrafos: ["Um curso presencial pode ter até 30% da carga horária a distância. Para essa parte, o artigo 26 do decreto pede plataformas digitais de ensino, comunicação e avaliação."] },
        { titulo: "100% presencial: sem exigência de AVA", paragrafos: ["O decreto cobra equipamentos de acesso e internet estável na sede, mas não um AVA. Mesmo assim, muitas faculdades usam um para organizar materiais e registros."] },
        { titulo: "O prazo", paragrafos: ["O decreto é de maio de 2025 e deu dois anos para as instituições se adequarem. Ou seja, até maio de 2027."] },
        { titulo: "Por onde começar", paragrafos: ["Liste os cursos por modalidade e a carga a distância de cada um. Depois, compare o que a instituição já tem com os itens pedidos: ambiente virtual, gestão, videoconferência, repositório e acessibilidade.", "Este texto é um resumo e não substitui a leitura das normas nem a orientação do setor regulatório da sua instituição."] },
      ],
    },
    en: {
      tema: "Institutions",
      titulo: "Does your college need a VLE? What Brazil's MEC rules say",
      resumo: "It depends on how the program is taught. Here is what the 2025 ordinance and decree require, and the deadline to adapt.",
      partes: [
        { paragrafos: ["AVA, or Virtual Learning Environment, is what MEC, Brazil's Ministry of Education, calls an LMS: the place that holds a class's materials, activities and communication.", "Two 2025 rules cover it: Decree No. 12.456 and MEC Ordinance No. 506. What they require depends on how the program is taught."] },
        { titulo: "Distance and hybrid: required", paragrafos: ["Article 13 of the ordinance requires a VLE, an academic management system, video conferencing and a digital materials repository. All must be accessible and inclusive."] },
        { titulo: "On-site with some distance hours: required in practice", paragrafos: ["An on-site program can have up to 30% of its workload at a distance. For that part, article 26 of the decree requires digital platforms for teaching, communication and assessment."] },
        { titulo: "Fully on-site: no VLE requirement", paragrafos: ["The decree requires access equipment and stable internet on campus, but not a VLE. Even so, many colleges use one to organize materials and records."] },
        { titulo: "The deadline", paragrafos: ["The decree dates from May 2025 and gave institutions two years to comply. That means May 2027."] },
        { titulo: "Where to start", paragrafos: ["List your programs by type and the distance hours in each. Then compare what you already have with what is required: virtual environment, management, video conferencing, repository and accessibility.", "This is a summary. It does not replace reading the rules or advice from your institution's regulatory team."] },
      ],
    },
  },
  {
    slug: "a-sala-de-aula-em-cinco-imagens",
    data: "2026-12-20",
    autor: "Arthur Guttilla",
    desenho: "sala",
    capa: foto(1350),
    pt: {
      tema: "História",
      titulo: "A sala de aula em cinco imagens, de 1350 a hoje",
      resumo: "Mudaram as roupas, os móveis e a luz. A posição de quem ensina e de quem escuta, quase nada.",
      partes: [
        { paragrafos: ["As cinco imagens da abertura do nosso site foram escolhidas por um motivo: olhe para onde está o professor e para onde estão os alunos em cada uma."] },
        { titulo: "1350, Bolonha", imagem: sala(1350, "pt"), paragrafos: ["Na iluminura do século XIV, o mestre lê do alto de uma cátedra. Os alunos estão em fileiras: alguns acompanham no livro, outros conversam, e um parece dormir."] },
        { titulo: "1665, a escola da aldeia", imagem: sala(1665, "pt"), paragrafos: ["Na pintura de Jan Steen, o mestre castiga um aluno com a palmatória enquanto os outros olham, leem ou escrevem. Crianças de idades diferentes dividem a atenção de uma só pessoa."] },
        { titulo: "1899, Hampton", imagem: sala(1899, "pt"), paragrafos: ["Frances Benjamin Johnston fotografou uma aula de História Antiga no Hampton Institute, nos Estados Unidos. Alguém explica as pirâmides em pé, e a turma escuta sentada em bancos, um atrás do outro."] },
        { titulo: "1974, New Ulm", imagem: sala(1974, "pt"), paragrafos: ["Em Minnesota, a foto já é colorida. As carteiras agora são individuais, mas todas continuam viradas para o quadro."] },
        { titulo: "Hoje", imagem: sala(2026, "pt"), paragrafos: ["O quadro virou projeção. Alguém ainda fala na frente, e todos recebem o mesmo material, no mesmo ritmo.", "É essa parte que a Rubrika quer mudar: o professor continua no centro da aula, e cada aluno recebe o conteúdo do jeito que aprende melhor."] },
      ],
    },
    en: {
      tema: "History",
      titulo: "The classroom in five images, from 1350 to today",
      resumo: "Clothes, furniture and light have changed. Where the teacher stands and where students listen, hardly at all.",
      partes: [
        { paragrafos: ["We chose the five images that open our site for one reason: look at where the teacher is, and where the students are, in each of them."] },
        { titulo: "1350, Bologna", imagem: sala(1350, "en"), paragrafos: ["In this 14th-century illumination, the master reads from a raised chair. Students sit in rows: some follow along in a book, others chat, and one seems to be asleep."] },
        { titulo: "1665, the village school", imagem: sala(1665, "en"), paragrafos: ["In Jan Steen’s painting, the teacher punishes one pupil with a wooden ferule while the others watch, read or write. Children of different ages share the attention of a single person."] },
        { titulo: "1899, Hampton", imagem: sala(1899, "en"), paragrafos: ["Frances Benjamin Johnston photographed an Ancient History class at the Hampton Institute, in the United States. Someone stands to explain the pyramids, and the class listens from benches set one behind the other."] },
        { titulo: "1974, New Ulm", imagem: sala(1974, "en"), paragrafos: ["In Minnesota, the photo is now in color. The desks are now individual, but they all still face the board."] },
        { titulo: "Today", imagem: sala(2026, "en"), paragrafos: ["The board became a projection. Someone still talks at the front, and everyone gets the same material, at the same pace.", "That is the part Rubrika wants to change: the teacher stays at the center of the class, and each student gets the content in the way they learn best."] },
      ],
    },
  },
  {
    slug: "cinco-beneficios-para-quem-estuda-e-ensina",
    data: "2026-12-20",
    autor: "Arthur Guttilla",
    desenho: "presente",
    pt: {
      tema: "Benefícios",
      titulo: "Cinco benefícios de tecnologia para quem estuda e ensina",
      resumo: "Google, GitHub, Lovable, Kiro e Notion têm planos grátis ou com desconto para educação. Veja quem pode pedir.",
      partes: [
        { paragrafos: [`Separamos os cinco programas em destaque no nosso levantamento de ${ATUALIZADO_EM.pt}. As regras mudam com frequência, então confira a página oficial antes de pedir.`] },
        ...ofertas("pt"),
        { titulo: "Antes de pedir", paragrafos: [AVISOS.pt[0], AVISOS.pt[2]] },
      ],
    },
    en: {
      tema: "Perks",
      titulo: "Five tech perks for people who study and teach",
      resumo: "Google, GitHub, Lovable, Kiro and Notion offer free or discounted plans for education. See who can apply.",
      partes: [
        { paragrafos: [`These are the five featured programs from our list, compiled on ${ATUALIZADO_EM.en}. Rules change often, so check the official page before applying.`] },
        ...ofertas("en"),
        { titulo: "Before you apply", paragrafos: [AVISOS.en[0], AVISOS.en[2]] },
      ],
    },
  },
];

export const dataDoPost = (p: Post, l: Idioma) => new Date(`${p.data}T12:00:00Z`).toLocaleDateString(l === "en" ? "en-US" : "pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Minutos de leitura, a 200 palavras por minuto, arredondando para cima. */
export function minutos({ titulo, resumo, partes }: Texto) {
  const tudo = [titulo, resumo, ...partes.flatMap((p) => [p.titulo ?? "", p.imagem?.legenda ?? "", ...p.paragrafos])].join(" ");
  return Math.max(1, Math.ceil(tudo.split(/\s+/).filter(Boolean).length / 200));
}
