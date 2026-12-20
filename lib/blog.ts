/** Textos do blog. Para publicar um novo, acrescente um item no começo de POSTS: a lista e a página saem daqui. */
import { ATUALIZADO_EM, AVISOS, DESTAQUES, localiza } from "./beneficios";
import { EPOCAS, foto } from "./epocas";
import type { DesenhoBlog } from "./desenhos";
import type { Idioma } from "./idioma";

export type Parte = { titulo?: string; paragrafos: string[]; imagem?: { src: string; prop: number; alt: string; legenda: string } };
/** Categorias do blog, na ordem do filtro. A chave vai no endereço: /blog?category=news. */
export const CATEGORIAS = {
  news: { pt: "Notícias", en: "News" },
  learning: { pt: "Aprendizagem", en: "Learning" },
  institutions: { pt: "Instituições", en: "Institutions" },
  history: { pt: "História", en: "History" },
  perks: { pt: "Benefícios", en: "Perks" },
} satisfies Record<string, Record<Idioma, string>>;
export type Categoria = keyof typeof CATEGORIAS;
export const ehCategoria = (x: unknown): x is Categoria => typeof x === "string" && Object.hasOwn(CATEGORIAS, x);

type Texto = { titulo: string; resumo: string; partes: Parte[] };
export type Post = { /** Um endereço por idioma. Depois de publicado, não mude: os links já compartilhados param de abrir. */ slug: Record<Idioma, string>; /** AAAA-MM-DD */ data: string; categoria: Categoria; autor: string; /** Ilustração a tinta, feita em lib/desenhos.ts. */ desenho: DesenhoBlog; capa?: string; /** Botão do fim do texto. Sem isto, leva à lista de espera. */ chamada?: { href: string; pt: string; en: string }; pt: Texto; en: Texto };

const sala = (ano: number, l: Idioma) => {
  const e = EPOCAS.find((x) => x.ano === ano)!;
  const legenda = l === "en" ? e.legendaEn : e.legenda;
  return { src: foto(ano), prop: e.prop, alt: legenda, legenda };
};
const ofertas = (l: Idioma): Parte[] => DESTAQUES.map((b) => localiza(b, l)).map((b) => ({ titulo: b.programa, paragrafos: [`${l === "en" ? "Who it's for" : "Para quem"}: ${b.publico}.`, b.descricao, b.nota].filter(Boolean) }));

export const POSTS: Post[] = [
  {
    slug: { pt: "ia-ja-passa-na-prova", en: "ai-already-passes-the-exam" },
    data: "2026-12-20",
    categoria: "news",
    autor: "Arthur Guttilla",
    desenho: "engrenagens",
    chamada: { href: "/institutions", pt: "Ver a Rubrika para instituições", en: "See Rubrika for institutions" },
    pt: {
      titulo: "A IA já passa na prova. E agora, o que vale um diploma?",
      resumo: "Uma das maiores redes de ensino do Brasil começou a repensar o que significa aprender. Quem esperar para ver pode formar alunos para um mundo que já mudou.",
      partes: [
        { paragrafos: [
          "Durante décadas, o acordo foi simples. O aluno estudava, fazia a prova, recebia o diploma, e o diploma dizia ao mundo que ele sabia. A inteligência artificial quebrou esse acordo em menos de quatro anos.",
          "A Universidade de Sydney, na Austrália, fez a conta em casa. Concluiu que até 85% das suas avaliações poderiam ser concluídas, com resultado ao menos satisfatório, por um leigo com alguma familiaridade com tecnologia e a ajuda da IA. Se uma máquina passa, o que a aprovação ainda prova?",
        ] },
        { titulo: "Quando um gigante se mexe", paragrafos: [
          "No Brasil, o sinal mais forte veio da Ânima Educação. São quase 400 mil alunos, 15 mil educadores e 18 instituições de ensino. Uma estrutura desse tamanho não muda de rumo por modismo.",
          "E ela decidiu mexer no centro de tudo: a avaliação. Quer medir menos o que o aluno sabe e mais o que ele consegue fazer com o que sabe. Estuda até abandonar a escala tradicional de notas.",
          "“Nós não vendemos diplomas”, disse a CEO, Paula Harraca, em setembro. Vinda de quem comanda uma das maiores redes de ensino superior do país, a frase diz muito sobre para onde o setor está indo.",
        ] },
        { titulo: "O conhecimento ficou barato", paragrafos: [
          "Por séculos, a escola foi o lugar onde o conhecimento estava. Hoje ele cabe no bolso e responde em segundos. Decorar uma fórmula ou resumir um capítulo vale cada vez menos, porque qualquer pessoa com um celular consegue.",
          "O que ficou raro é outra coisa: enxergar o problema certo, desconfiar de uma resposta bonita, decidir com informação incompleta, trabalhar com gente diferente. Nada disso aparece em uma questão de múltipla escolha.",
          "É por isso que a mudança vai além de uma ferramenta nova na sala de aula. A IA está obrigando a educação a responder de novo a pergunta mais antiga de todas: ensinar para quê?",
        ] },
        { titulo: "O relógio já está correndo", paragrafos: [
          "Quem entrar em um curso de quatro anos em 2027 vai se formar no fim de 2030. Até lá, segundo o Fórum Econômico Mundial, 39% das habilidades que os trabalhadores têm hoje devem mudar ou ficar ultrapassadas. A estimativa vem de empregadores do mundo todo.",
          "A conta é desconfortável. O currículo que esse aluno vai receber está sendo decidido agora. E mudar um currículo, formar professores e refazer avaliações leva anos. A tecnologia não espera por esse calendário.",
          "Sydney deu a si mesma um prazo: ter as mudanças de avaliação e currículo prontas até o fim deste ano. A Ânima já está treinando seus 15 mil educadores em IA. Elas não têm todas as respostas. Só entenderam que ficar parado também é uma escolha, e das mais arriscadas.",
        ] },
        { titulo: "Quem fica para trás", paragrafos: [
          "O maior risco não é da instituição que tenta e erra. É da que segue igual, com a mesma prova e o mesmo trabalho final, entregando um diploma que já não prova o que promete.",
          "Quem paga essa conta é o aluno. Ele investe anos e dinheiro, faz tudo o que pediram e pode descobrir, na primeira entrevista, que aprendeu a fazer o que a máquina já faz.",
          "As grandes redes têm equipe e dinheiro para se reinventar. Escolas e faculdades menores não têm a mesma folga, mas têm uma vantagem: conseguem mudar mais rápido. Podem começar por um curso, uma turma, uma avaliação.",
        ] },
        { titulo: "A hora é esta", paragrafos: [
          "A educação já passou por outras revoluções, do livro impresso à internet. Nenhuma chegou tão depressa, nem mexeu tão fundo no que significa aprender.",
          "A Rubrika nasceu para esse momento, e para que nenhuma instituição precise atravessá-lo sozinha. Queremos que a IA ajude o professor a enxergar como cada aluno pensa, e não só o que ele entrega. A pergunta já não é se a educação vai mudar. É quem vai chegar a tempo.",
        ] },
      ],
    },
    en: {
      titulo: "AI already passes the exam. So what is a degree worth now?",
      resumo: "One of Brazil's largest education groups has started to rethink what learning means. Those who wait and see may be preparing students for a world that has already changed.",
      partes: [
        { paragrafos: [
          "For decades, the deal was simple. Students studied, took the exam and got a degree, and the degree told the world that they knew. Artificial intelligence broke that deal in less than four years.",
          "The University of Sydney, in Australia, did the math at home. It concluded that up to 85% of its assessments could be completed, at least satisfactorily, by a novice with some tech skills and the help of AI. If a machine can pass, what does passing still prove?",
        ] },
        { titulo: "When a giant moves", paragrafos: [
          "In Brazil, the strongest signal came from Ânima Educação. It has almost 400,000 students, 15,000 educators and 18 institutions. An organization that size doesn't change course to follow a trend.",
          "And it decided to change the heart of it all: assessment. It wants to measure less of what students know and more of what they can do with it. It is even considering dropping the traditional grading scale.",
          "“We don't sell diplomas,” CEO Paula Harraca said in September, in Portuguese. Coming from the head of one of the country's largest higher education groups, the line says a lot about where the sector is going.",
        ] },
        { titulo: "Knowledge became cheap", paragrafos: [
          "For centuries, school was the place where knowledge lived. Today it fits in a pocket and answers in seconds. Memorizing a formula or summarizing a chapter is worth less and less, because anyone with a phone can do it.",
          "What became rare is something else: spotting the right problem, doubting an answer that sounds good, deciding with incomplete information, working with different people. None of that shows up in a multiple-choice question.",
          "That is why this change goes beyond a new tool in the classroom. AI is forcing education to answer the oldest question of all over again: what are we teaching for?",
        ] },
        { titulo: "The clock is already running", paragrafos: [
          "Someone who starts a four-year course in Brazil in 2027 will graduate at the end of 2030. By then, according to the World Economic Forum, 39% of the skills workers have today are expected to change or become outdated. The estimate comes from employers around the world.",
          "The math is uncomfortable. The curriculum that student will get is being decided now. And changing a curriculum, training teachers and rebuilding assessments takes years. Technology doesn't wait for that calendar.",
          "Sydney gave itself a deadline: to have its assessment and curriculum changes in place by the end of this year. Ânima is already training its 15,000 educators in AI. They don't have all the answers. They just understood that standing still is also a choice, and one of the riskiest.",
        ] },
        { titulo: "Who gets left behind", paragrafos: [
          "The biggest risk is not for the institution that tries and gets it wrong. It is for the one that carries on as before, with the same exam and the same final paper, handing out a degree that no longer proves what it promises.",
          "The student pays the price. They invest years and money, do everything they were asked to, and may find out in their first interview that they learned to do what the machine already does.",
          "Large groups have the teams and the money to reinvent themselves. Smaller schools and colleges don't have the same room, but they have one advantage: they can change faster. They can start with one course, one class, one assessment.",
        ] },
        { titulo: "The time is now", paragrafos: [
          "Education has been through other revolutions, from the printed book to the internet. None arrived this fast, or reached this deep into what it means to learn.",
          "Rubrika was born for this moment, and so that no institution has to go through it alone. We want AI to help teachers see how each student thinks, and not only what they hand in. The question is no longer whether education will change. It is who will get there in time.",
        ] },
      ],
    },
  },
  {
    slug: { pt: "como-a-ia-ajuda-a-aprender", en: "how-ai-helps-students-learn" },
    data: "2026-12-20",
    categoria: "news",
    autor: "Arthur Guttilla",
    desenho: "degraus",
    pt: {
      titulo: "A IA ajuda a aprender quando explica, não quando faz por você",
      resumo: "Três estudos mostram que a diferença está no jeito de usar. Com pistas, explicações e o material certo, a IA vira uma boa parceira de estudo.",
      partes: [
        { paragrafos: [
          "Usar inteligência artificial atrapalha o aprendizado? A pergunta voltou com força neste ano, depois de um estudo com 26.811 alunos na China. A resposta mais honesta é: depende do que o aluno pede para ela.",
          "Pedir a resposta pronta é uma coisa. Pedir que explique um conceito difícil, ou que ajude a destravar um passo do problema, é outra. As pesquisas mais recentes mostram que os resultados também são bem diferentes.",
        ] },
        { titulo: "Quando a IA ensina de verdade", paragrafos: [
          "Em Harvard, pesquisadores criaram um tutor de IA para uma disciplina de física e compararam com a aula presencial da mesma matéria. Participaram 194 estudantes. Com o tutor, o ganho de aprendizado foi mais que o dobro, em menos tempo: 49 minutos, na mediana, contra 60 da aula.",
          "O segredo estava no preparo. O tutor levava o aluno passo a passo, dava retorno na hora e deixava cada um seguir no próprio ritmo. As soluções usadas por ele tinham sido escritas antes pelos professores, para evitar erros.",
          "O teste cobriu só duas aulas, e os próprios autores dizem que a IA não deve substituir o professor. A sugestão deles é usá-la para apresentar a matéria antes, e guardar o tempo em sala para debates, projetos e problemas mais difíceis.",
        ] },
        { titulo: "Quando ela só entrega a resposta", paragrafos: [
          "O estudo da China acompanhou alunos de 12 a 18 anos que usavam, por conta própria, ferramentas comuns de IA. Em seis meses, a nota da lição de casa subiu 18%, e o tempo por tarefa caiu de 64 para 45 minutos. Nas provas sem consulta, a nota caiu 20%.",
          "O detalhe mais importante vem depois. A perda se concentrou nos alunos que terminavam a lição rápido demais, sinal de que a IA fazia o trabalho por eles. Era o caso de quatro em cada cinco. Já os que usavam IA e continuavam dedicando o mesmo tempo ao estudo foram tão bem nas provas quanto quem não usava.",
        ] },
        { titulo: "Pistas em vez de respostas", paragrafos: [
          "Outro experimento, com quase mil alunos do ensino médio na Turquia, testou dois tipos de IA nas aulas de matemática. Uma funcionava como um chat comum. A outra dava pistas, com orientações preparadas por professores.",
          "Quem usou o chat comum foi 17% pior na prova do que os colegas sem IA. Com a versão que dava pistas, esse prejuízo praticamente desapareceu. A tecnologia por trás era a mesma. O que mudou foi a forma de ajudar.",
        ] },
        { titulo: "Como usar bem no dia a dia", paragrafos: [
          "Para entender um conceito difícil, peça outra explicação: “explique com um exemplo do dia a dia” ou “qual parte as pessoas costumam confundir?”. Depois, feche a tela e explique com as suas palavras. Se travar, você achou o que falta estudar.",
          "Para resolver um problema específico, tente primeiro e mostre até onde chegou. Peça só o próximo passo, ou que ela aponte onde está o erro. No fim, refaça um exercício parecido sem ajuda.",
          "Para quem ensina, vale oferecer o material certo, combinar o que a IA pode fazer em cada tarefa e conferir o aprendizado com perguntas rápidas em sala. A nota da lição, sozinha, já não mostra quem aprendeu.",
        ] },
        { titulo: "A ferramenta certa faz diferença", paragrafos: [
          "É nessa ideia que a Rubrika se apoia. A IA trabalha com o material do professor, mostra de onde tirou cada explicação e dá pistas em vez de fazer a tarefa. O aluno continua sendo quem pensa, com alguém por perto quando trava.",
        ] },
      ],
    },
    en: {
      titulo: "AI helps you learn when it explains, not when it does the work for you",
      resumo: "Three studies show that what matters is how it is used. With hints, explanations and the right material, AI becomes a good study partner.",
      partes: [
        { paragrafos: [
          "Does using artificial intelligence get in the way of learning? The question came back strongly this year, after a study of 26,811 students in China. The most honest answer is: it depends on what the student asks for.",
          "Asking for the finished answer is one thing. Asking it to explain a difficult concept, or to help with the step where you got stuck, is another. The latest research shows that the results are also very different.",
        ] },
        { titulo: "When AI really teaches", paragrafos: [
          "At Harvard, researchers built an AI tutor for a physics course and compared it with an in-person class on the same content. The study included 194 students. With the tutor, learning gains were more than double, in less time: a median of 49 minutes, against 60 in class.",
          "The secret was in the preparation. The tutor led students step by step, gave feedback right away and let each one move at their own pace. The solutions it relied on had been written beforehand by the teachers, to avoid mistakes.",
          "The test covered only two lessons, and the authors themselves say AI should not replace teachers. They suggest using it to introduce the content beforehand, and saving class time for discussions, projects and harder problems.",
        ] },
        { titulo: "When it just hands over the answer", paragrafos: [
          "The study in China followed students aged 12 to 18 who used common AI tools on their own. Within six months, homework scores rose 18%, and time per assignment fell from 64 to 45 minutes. In closed-book exams, scores fell 20%.",
          "The most important detail comes next. The loss was concentrated among students who finished their homework too fast, a sign that AI was doing the work for them. That was four in every five. Those who used AI and kept spending the same time studying did as well in exams as those who didn't use it.",
        ] },
        { titulo: "Hints instead of answers", paragrafos: [
          "Another experiment, with nearly a thousand high school students in Turkey, tested two kinds of AI in math classes. One worked like an ordinary chat. The other gave hints, with guidance prepared by teachers.",
          "Students who used the ordinary chat did 17% worse on the exam than classmates without AI. With the version that gave hints, that loss practically disappeared. The technology behind both was the same. What changed was the way it helped.",
        ] },
        { titulo: "How to use it well every day", paragrafos: [
          "To understand a difficult concept, ask for another explanation: “explain it with an everyday example” or “which part do people usually mix up?”. Then close the screen and explain it in your own words. If you get stuck, you have found what you still need to study.",
          "To solve a specific problem, try it first and show how far you got. Ask only for the next step, or for it to point out where the mistake is. At the end, redo a similar exercise without help.",
          "For those who teach, it helps to provide the right material, agree on what AI can do in each assignment, and check learning with quick questions in class. The homework grade alone no longer shows who learned.",
        ] },
        { titulo: "The right tool makes a difference", paragrafos: [
          "That is the idea behind Rubrika. The AI works with the teacher's material, shows where each explanation came from and gives hints instead of doing the homework. The student is still the one thinking, with support close by when they get stuck.",
        ] },
      ],
    },
  },
  {
    slug: { pt: "ia-na-faculdade-regras-cne", en: "ai-in-college-brazil-rules" },
    data: "2026-12-20",
    categoria: "news",
    autor: "Arthur Guttilla",
    desenho: "capelo",
    chamada: { href: "/institutions#ai-policy", pt: "Criar a política de IA da instituição", en: "Create your institution's AI policy" },
    pt: {
      titulo: "A IA já entrou na faculdade. Agora cada uma precisa dizer como usar",
      resumo: "Uma resolução nacional publicada em novembro exige que as instituições de ensino superior criem regras próprias e proíbe punir aluno só com base em detector de IA.",
      partes: [
        { paragrafos: [
          "A discussão sobre inteligência artificial na faculdade mudou de pergunta. Antes era se o aluno podia usar. Agora é como usar, e quem define isso.",
          "No Brasil, a resposta começou a ganhar forma em 12 de novembro, com a publicação da Resolução nº 1/2026 do Conselho Nacional de Educação (CNE). Ela traz as diretrizes para o uso de IA em todos os níveis de ensino, em instituições públicas e privadas.",
        ] },
        { titulo: "O que muda na faculdade", paragrafos: [
          "Cada instituição de ensino superior terá que criar sua própria política de IA para ensino, pesquisa, extensão e gestão. Ela precisa tratar de autoria, integridade acadêmica e transparência. O prazo de adaptação é de 12 meses, até novembro de 2027.",
          "Algumas proibições já estão valendo. Uma instituição não pode punir um aluno só porque um detector apontou texto feito por IA. O detector pode ajudar na análise, mas não decide. Também é proibido deixar a IA dar sozinha a nota de redações e provas dissertativas.",
          "A responsabilidade continua sendo das pessoas. Quem entrega um trabalho feito com apoio de IA responde pelo que está escrito nele. E nenhum sistema pode substituir o professor.",
        ] },
        { titulo: "Os alunos já usam", paragrafos: [
          "Nos Estados Unidos, a Kogod, escola de negócios da American University, pergunta isso aos seus alunos há três anos. Em 2026, mais de 80% disseram ter usado IA em atividades acadêmicas nos seis meses anteriores. Os que usam 11 vezes ou mais por semana passaram de 6% em 2024 para 29%.",
          "O mercado de trabalho acompanha. Em 2024, 11,6% dos alunos contaram que possíveis empregadores perguntaram se eles sabiam usar IA. Em 2026, foram 42,6%. A pesquisa ouviu alunos de uma única escola, por isso não representa todos os universitários americanos.",
          "Quem chega à faculdade no Brasil também já traz o hábito. Segundo o Cetic.br, sete em cada dez alunos do ensino médio que usam a internet recorrem à IA generativa em pesquisas escolares. Só 32% dizem ter recebido orientação da escola sobre isso.",
        ] },
        { titulo: "Um caminho sem volta", paragrafos: [
          "Não existe mais uma faculdade sem IA para onde voltar. Ela está no celular, no buscador e no editor de texto. O aluno que não usa na aula usa em casa, e muitas vezes sozinho, sem ninguém para dizer quando ela erra.",
          "E boa parte desse uso é para aprender. Na Kogod, 66,2% usam a IA para estudar para provas e 58,5% para entender melhor um conceito. Quando a instituição só proíbe, perde a chance de orientar justamente esse aluno.",
          "Por isso, a decisão que resta não é se a IA entra. É se ela entra com orientação. Cabe às instituições e aos professores mostrar o uso consciente: fazer boas perguntas, desconfiar da resposta, conferir a fonte e dizer quando usou. E cuidar para que ele seja útil, ou seja, para que o aluno saia sabendo mais do que sabia antes.",
        ] },
        { titulo: "Proibir não resolveu", paragrafos: [
          "Em julho, um professor universitário americano ficou conhecido por esconder um comando no enunciado de uma prova. Quem copiou a pergunta para uma IA entregou uma resposta com uma palavra sem sentido. Dos 35 alunos, 32 caíram.",
          "O caso mostra quanta gente usa, mas não ensina ninguém a usar melhor. Nas escolas brasileiras de ensino fundamental e médio, a proibição ainda é maioria: 37% permitem que os alunos usem IA em atividades educacionais, e só 22% têm um guia de orientação.",
          "Os próprios alunos têm dúvidas. Na Kogod, 43,5% admitiram já ter usado IA como atalho no lugar do próprio trabalho. E a preocupação mais citada por eles foi a perda de aprendizado e de capacidade de pensar.",
        ] },
        { titulo: "O que fazer agora", paragrafos: [
          "Para as instituições, o primeiro passo é escrever a política com a participação dos professores. Ela precisa deixar claro o que é autoria, como o uso deve ser declarado e que a nota é sempre decisão de uma pessoa.",
          "Para quem ensina, vale combinar com a turma, em cada atividade, o que pode e o que não pode. Para quem estuda, a melhor regra é simples: se a IA fez a parte em que você ia aprender, ela atrapalhou.",
          "A Rubrika ajuda instituições a definir essa política junto com os professores. E, na nossa plataforma, a IA trabalha com o material do professor e dá pistas em vez de entregar a resposta. Aceitar a IA na faculdade é só o começo. O que importa é o que o aluno aprende com ela.",
        ] },
      ],
    },
    en: {
      titulo: "AI is already in college. Now each school has to say how to use it",
      resumo: "A national resolution published in Brazil in November requires colleges to write their own rules and bans punishing students based only on an AI detector.",
      partes: [
        { paragrafos: [
          "The debate about artificial intelligence in college has moved to a new question. It used to be whether students could use it. Now it is how to use it, and who decides.",
          "In Brazil, the answer started to take shape on November 12, when the National Education Council (CNE) published Resolution 1/2026. It sets the guidelines for using AI at every level of education, in public and private institutions.",
        ] },
        { titulo: "What changes in college", paragrafos: [
          "Every higher education institution will have to create its own AI policy for teaching, research, outreach and administration. It must cover authorship, academic integrity and transparency. Institutions have 12 months to adapt, until November 2027.",
          "Some bans already apply. An institution cannot punish a student just because a detector flagged a text as written by AI. The detector can support the analysis, but it does not decide. Letting AI alone grade essays and written exams is also banned.",
          "Responsibility stays with people. Whoever hands in work done with AI support answers for what it says. And no system can replace the teacher.",
        ] },
        { titulo: "Students already use it", paragrafos: [
          "In the United States, Kogod, American University's business school, has been asking its students about this for three years. In 2026, more than 80% said they had used AI for academic work in the previous six months. Those using it 11 or more times a week went from 6% in 2024 to 29%.",
          "The job market is moving too. In 2024, 11.6% of students said potential employers had asked about their ability to use AI. In 2026, it was 42.6%. The survey covers students from a single school, so it does not represent all American college students.",
          "Students arriving at college in Brazil already have the habit. According to the research center Cetic.br, seven in ten high school students who use the internet turn to generative AI for school research. Only 32% say they got guidance from their school about it.",
        ] },
        { titulo: "No going back", paragrafos: [
          "There is no longer a college without AI to go back to. It is in phones, search engines and text editors. Students who don't use it in class use it at home, often alone, with no one to tell them when it gets things wrong.",
          "And much of that use is for learning. At Kogod, 66.2% use AI to study for exams and 58.5% to have concepts explained. When an institution only bans it, it loses the chance to guide exactly those students.",
          "So the decision left is not whether AI comes in. It is whether it comes in with guidance. It is up to institutions and teachers to show what conscious use looks like: asking good questions, doubting the answer, checking the source and saying when AI was used. And to make sure it is useful, meaning that students come out knowing more than they did before.",
        ] },
        { titulo: "Banning it didn't work", paragrafos: [
          "In July, an American college professor became known for hiding a command in an exam question. Students who copied the question into an AI handed in an answer containing a word that made no sense. Of 35 students, 32 were caught.",
          "The case shows how many people use AI, but it doesn't teach anyone to use it better. In Brazilian primary and secondary schools, bans are still the majority: 37% allow students to use AI in educational activities, and only 22% have a set of guidelines.",
          "Students have doubts of their own. At Kogod, 43.5% admitted to having used AI as a shortcut in place of their own work. And the concern they raised most was losing learning and the ability to think.",
        ] },
        { titulo: "What to do now", paragrafos: [
          "For institutions, the first step is to write the policy together with teachers. It needs to make clear what authorship means, how AI use should be disclosed, and that grades are always a person's decision.",
          "For those who teach, it helps to agree with the class, for each activity, on what is allowed and what isn't. For those who study, the best rule is simple: if AI did the part where you were going to learn, it got in the way.",
          "Rubrika helps institutions define that policy together with their teachers. And on our platform, AI works with the teacher's material and gives hints instead of handing over the answer. Accepting AI in college is only the beginning. What matters is what students learn with it.",
        ] },
      ],
    },
  },
  {
    slug: { pt: "instituto-nacional-de-ia-recife", en: "brazil-national-ai-institute-recife" },
    data: "2026-12-20",
    categoria: "news",
    autor: "Arthur Guttilla",
    desenho: "farol",
    pt: {
      titulo: "Brasil terá um Instituto Nacional de Inteligência Artificial, no Recife",
      resumo: "O Inia nasce com R$ 120,65 milhões em recursos públicos e a meta inicial de formar 500 profissionais. As atividades começam em janeiro.",
      partes: [
        { paragrafos: [
          "O Ministério da Ciência, Tecnologia e Inovação (MCTI) e o Porto Digital, parque tecnológico do Recife, lançaram em 14 de dezembro o Instituto Nacional de Inteligência Artificial, o Inia. As atividades devem começar na primeira semana de janeiro.",
          "O investimento inicial é de R$ 120,65 milhões. O dinheiro vem do Fundo Nacional de Desenvolvimento Científico e Tecnológico (FNDCT), operado pela Finep. O Porto Digital vai administrar o instituto nos primeiros cinco anos.",
        ] },
        { titulo: "Pesquisa", paragrafos: [
          "O Inia foi desenhado em parceria com instituições de ensino e pesquisa de Pernambuco. A proposta é fazer pesquisa aplicada, aquela que parte de um problema concreto. Entre as áreas de interesse estão saúde digital, cibersegurança, computação quântica, ciência de dados e futuro do trabalho.",
          "A escolha do Recife também tem um motivo: levar ciência de ponta para fora do Sudeste, onde se concentra a produção científica do país. Segundo a ministra Luciana Santos, o Brasil é o 13º do mundo em produção científica, mas ainda está longe dessa posição em inovação.",
        ] },
        { titulo: "Formação", paragrafos: [
          "A meta inicial é formar 500 profissionais em IA. O instituto também quer manter no país cem especialistas de alto nível, com programas de residência tecnológica, em que a pessoa aprende trabalhando em projetos reais.",
          "A ministra citou a educação entre as áreas que a IA brasileira deve atender, ao lado da saúde, da indústria e dos serviços públicos. O anúncio do ministério, porém, não detalha projetos para escolas e universidades, nem como será a seleção para as vagas.",
        ] },
        { titulo: "Tecnologia feita aqui", paragrafos: [
          "O instituto terá supercomputação, laboratórios e uma aceleradora de empresas de base científica. A ideia é que empresas brasileiras dividam essa estrutura e treinem modelos de IA no país, a partir de código aberto, sem depender só de servidores estrangeiros.",
          "O trabalho começa em um espaço de 400 m² no Porto Digital. Depois, o Inia terá sede própria de 2,5 mil m² no centro histórico, em imóveis desapropriados pela prefeitura. O projeto faz parte do Plano Brasileiro de Inteligência Artificial, que prevê R$ 23 bilhões entre 2024 e 2028.",
        ] },
        { titulo: "Por que importa para quem estuda e ensina", paragrafos: [
          "Para estudantes e pesquisadores, o Inia pode abrir um novo caminho para trabalhar com IA sem sair do Brasil. Para quem ensina, é um sinal de que a demanda por essa formação vai crescer. O próximo passo a acompanhar é a abertura das seleções.",
        ] },
      ],
    },
    en: {
      titulo: "Brazil is getting a National Artificial Intelligence Institute, in Recife",
      resumo: "Inia starts with R$120.65 million in public funding and an initial goal of training 500 professionals. Work begins in January.",
      partes: [
        { paragrafos: [
          "On December 14, Brazil's Ministry of Science, Technology and Innovation (MCTI) and Porto Digital, a technology park in Recife, launched the National Artificial Intelligence Institute, known as Inia. Work is expected to begin in the first week of January.",
          "The initial investment is R$120.65 million. The money comes from the national science and technology fund (FNDCT), run by the public agency Finep. Porto Digital will manage the institute for its first five years.",
        ] },
        { titulo: "Research", paragrafos: [
          "Inia was designed together with teaching and research institutions in the state of Pernambuco. The plan is to do applied research, the kind that starts from a concrete problem. Areas of interest include digital health, cybersecurity, quantum computing, data science and the future of work.",
          "There is also a reason for choosing Recife: taking leading science beyond the Southeast, where the country's scientific output is concentrated. According to the minister, Luciana Santos, Brazil ranks 13th in the world in scientific output but is still far from that position in innovation.",
        ] },
        { titulo: "Training", paragrafos: [
          "The initial goal is to train 500 AI professionals. The institute also wants to keep one hundred top specialists in the country through technology residencies, in which people learn by working on real projects.",
          "The minister named education among the areas Brazilian AI should serve, alongside health, industry and public services. The ministry's announcement, however, gives no details on projects for schools and universities, or on how people will be selected.",
        ] },
        { titulo: "Technology made in Brazil", paragrafos: [
          "The institute will have supercomputing, laboratories and an accelerator for science-based companies. The idea is for Brazilian companies to share this infrastructure and train AI models in the country, starting from open source, without relying only on foreign servers.",
          "Work starts in a 400 m² space at Porto Digital. Later, Inia will have its own 2,500 m² home in the historic center, in buildings expropriated by the city. The project is part of the Brazilian Artificial Intelligence Plan, which foresees R$23 billion between 2024 and 2028.",
        ] },
        { titulo: "Why it matters to people who study and teach", paragrafos: [
          "For students and researchers, Inia could open a new way to work with AI without leaving Brazil. For those who teach, it is a sign that demand for this training will grow. The next thing to watch is when selections open.",
        ] },
      ],
    },
  },
  {
    slug: { pt: "como-a-ia-ajudou-a-formar-o-campeao-de-xadrez", en: "how-ai-helped-shape-the-chess-champion" },
    data: "2026-12-20",
    categoria: "learning",
    autor: "Arthur Guttilla",
    desenho: "xadrez",
    pt: {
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
    slug: { pt: "ava-obrigatorio-mec", en: "vle-requirements-brazil-mec" },
    data: "2026-12-20",
    categoria: "institutions",
    autor: "Arthur Guttilla",
    desenho: "ava",
    pt: {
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
    slug: { pt: "a-sala-de-aula-em-cinco-imagens", en: "the-classroom-in-five-images" },
    data: "2026-12-20",
    categoria: "history",
    autor: "Arthur Guttilla",
    desenho: "sala",
    capa: foto(1350),
    pt: {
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
    slug: { pt: "cinco-beneficios-para-quem-estuda-e-ensina", en: "five-tech-perks-for-students-and-teachers" },
    data: "2026-12-20",
    categoria: "perks",
    autor: "Arthur Guttilla",
    desenho: "presente",
    pt: {
      titulo: "Cinco benefícios de tecnologia para quem estuda e ensina",
      resumo: "Google, GitHub, Lovable, Kiro e Notion têm planos grátis ou com desconto para educação. Veja quem pode pedir.",
      partes: [
        { paragrafos: [`Separamos os cinco programas em destaque no nosso levantamento de ${ATUALIZADO_EM.pt}. As regras mudam com frequência, então confira a página oficial antes de pedir.`] },
        ...ofertas("pt"),
        { titulo: "Antes de pedir", paragrafos: [AVISOS.pt[0], AVISOS.pt[2]] },
      ],
    },
    en: {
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

/** Acha o texto pelo endereço, que também diz o idioma. */
export function peloSlug(slug: string): { post: Post; lingua: Idioma } | null {
  for (const post of POSTS) for (const lingua of ["pt", "en"] as const) if (post.slug[lingua] === slug) return { post, lingua };
  return null;
}
