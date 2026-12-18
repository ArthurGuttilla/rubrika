/** Levantamento de 04/11/2026. Antes de publicar, conferir cada oferta na página oficial. */
import { BENEFICIOS_EN } from "./beneficiosEn";
import type { Idioma } from "./idioma";

export const ATUALIZADO_EM = { pt: "04/11/2026", en: "Nov 4, 2026" };

export type Categoria = "ia" | "nuvem" | "produtividade" | "pesquisa" | "certificacao" | "startup";
export type Situacao = "ativa" | "encerrada" | "instituicao" | "verificar";

export type Beneficio = {
  id: string;
  empresa: string;
  programa: string;
  /** SVG em /public/logos (Simple Icons, CC0). Sem logo, mostra a inicial. */
  logo?: string;
  cor: string;
  categoria: Categoria;
  publico: string;
  descricao: string;
  situacao: Situacao;
  nota: string;
  brasil: string;
  link?: string;
};

export const CATEGORIAS: Record<Idioma, Record<Categoria, string>> = {
  pt: { ia: "Código e IA", nuvem: "Big techs e nuvem", produtividade: "Produtividade e design", pesquisa: "Pesquisa", certificacao: "Certificações para professores", startup: "Alunos fundadores" },
  en: { ia: "Code and AI", nuvem: "Big tech and cloud", produtividade: "Productivity and design", pesquisa: "Research", certificacao: "Certifications for teachers", startup: "Student founders" },
};

export const SITUACOES: Record<Idioma, Record<Situacao, string>> = {
  pt: { ativa: "Ativa", encerrada: "Encerrada", instituicao: "Via instituição", verificar: "A confirmar" },
  en: { ativa: "Active", encerrada: "Ended", instituicao: "Via institution", verificar: "Unconfirmed" },
};

/** O benefício com os textos no idioma pedido. */
export const localiza = (b: Beneficio, l: Idioma): Beneficio => (l === "en" ? { ...b, ...BENEFICIOS_EN[b.id] } : b);

/** Os cinco primeiros aparecem abertos para todo mundo. */
export const BENEFICIOS: Beneficio[] = [
  { id: "google-ai-plus", empresa: "Google", programa: "Google AI Plus para universitários", logo: "googlegemini", cor: "#8E75B2", categoria: "nuvem", publico: "Universitários de 18 a 24 anos", descricao: "12 meses de AI Plus grátis: Gemini Omni, 400 GB de armazenamento e limites de uso dobrados.", situacao: "ativa", nota: "Ativa desde agosto de 2026, em mais de 140 países.", brasil: "Sim" },
  { id: "github-education", empresa: "GitHub", programa: "GitHub Education", logo: "github", cor: "#181717", categoria: "ia", publico: "Estudantes e professores", descricao: "Student Developer Pack com mais de 100 ferramentas. Estudantes ganham Copilot Student e professores verificados, o Copilot Pro completo.", situacao: "ativa", nota: "Desde março de 2026, o plano de estudante tem menos modelos premium.", brasil: "Sim", link: "https://github.com/orgs/community/discussions/111352" },
  { id: "lovable", empresa: "Lovable", programa: "Lovable Pro para estudantes", cor: "#F4456F", categoria: "ia", publico: "Estudantes", descricao: "Plano Pro grátis até 31/12/2026 e, depois, 50% de desconto por até 12 meses. Há também um programa para instituições.", situacao: "ativa", nota: "Só pode ser resgatado no plano gratuito. Cobra automaticamente no fim se houver cartão cadastrado.", brasil: "Sim", link: "https://back-to-school.lovable.app/terms" },
  { id: "kiro", empresa: "Kiro (AWS)", programa: "Kiro para universidades", cor: "#7B3FF2", categoria: "ia", publico: "Estudantes de 132 universidades em 18 países", descricao: "1 ano grátis do editor de código com IA, com 1.000 créditos por mês e sem cartão de crédito.", situacao: "ativa", nota: "Vale perguntar à TI se a sua universidade participa.", brasil: "Se a universidade estiver na lista", link: "https://www.aboutamazon.com/md/news/aws/amazon-expands-free-kiro-access-students-universities" },
  { id: "notion", empresa: "Notion", programa: "Notion para educação", logo: "notion", cor: "#000000", categoria: "produtividade", publico: "Estudantes, professores e grupos estudantis", descricao: "Plano Plus grátis para uso individual, Plus com membros ilimitados para grupos estudantis e 50% de desconto no Notion AI.", situacao: "ativa", nota: "Basta o e-mail acadêmico.", brasil: "Sim" },

  { id: "replit", empresa: "Replit", programa: "Replit for Educators", logo: "replit", cor: "#F26207", categoria: "ia", publico: "Professores e estudantes", descricao: "Professores ganham conta grátis, créditos para a turma, onboarding individual e planos de aula. Estudantes pagam metade no plano Core.", situacao: "ativa", nota: "", brasil: "Sim" },
  { id: "claude-campus", empresa: "Anthropic", programa: "Claude Campus Ambassador", logo: "claude", cor: "#D97757", categoria: "ia", publico: "Graduação, pós e doutorado, maiores de 18", descricao: "Bolsa de US$ 3.600 para liderar a comunidade de IA no campus, de setembro de 2026 a junho de 2027.", situacao: "encerrada", nota: "Inscrições fechadas em 12/09/2026. Aberto a qualquer país.", brasil: "Sim" },
  { id: "claude-education", empresa: "Anthropic", programa: "Claude for Education", logo: "claude", cor: "#D97757", categoria: "ia", publico: "Instituições", descricao: "Claude para alunos, professores e equipe, com o modo de aprendizagem que guia o raciocínio em vez de dar a resposta.", situacao: "instituicao", nota: "Contrato institucional.", brasil: "Depende da universidade" },
  { id: "cursor", empresa: "Cursor", programa: "Cursor Pro para estudantes", logo: "cursor", cor: "#000000", categoria: "ia", publico: "Estudantes", descricao: "Um ano grátis do plano Pro do editor de código com IA.", situacao: "encerrada", nota: "Fechado a novos cadastros desde 25/06/2026. Há promoções pontuais em eventos.", brasil: "Não" },
  { id: "chatgpt-plus", empresa: "OpenAI", programa: "ChatGPT Plus para universitários", cor: "#000000", categoria: "ia", publico: "Universitários dos EUA", descricao: "4 meses de ChatGPT Plus grátis.", situacao: "encerrada", nota: "Prazo encerrado em 31/10/2026.", brasil: "Não", link: "https://help.openai.com/en/articles/20001493-chatgpt-back-to-school-offer-for-students" },
  { id: "chatgpt-edu", empresa: "OpenAI", programa: "ChatGPT Edu", cor: "#000000", categoria: "ia", publico: "Instituições", descricao: "ChatGPT para toda a comunidade do campus.", situacao: "instituicao", nota: "Contrato institucional, sem preço público.", brasil: "Depende da universidade" },

  { id: "google-cloud-faculty", empresa: "Google", programa: "Google Cloud for Faculty", logo: "googlecloud", cor: "#4285F4", categoria: "nuvem", publico: "Professores e suas turmas", descricao: "US$ 100 em créditos para o professor e US$ 50 para cada aluno da turma.", situacao: "ativa", nota: "", brasil: "Verificar elegibilidade da instituição" },
  { id: "azure-students", empresa: "Microsoft", programa: "Azure for Students", cor: "#0078D4", categoria: "nuvem", publico: "Estudantes", descricao: "US$ 100 em créditos de nuvem por ano.", situacao: "ativa", nota: "", brasil: "Sim" },
  { id: "microsoft-365", empresa: "Microsoft", programa: "Microsoft 365 com Copilot", cor: "#0078D4", categoria: "nuvem", publico: "Universitários", descricao: "12 meses grátis nos EUA, no Canadá e no Reino Unido; 50% de desconto nos demais países.", situacao: "ativa", nota: "As promoções gratuitas acabaram. No Brasil, só o desconto.", brasil: "Só o desconto" },
  { id: "aws-academy", empresa: "AWS", programa: "AWS Academy", cor: "#FF9900", categoria: "nuvem", publico: "Instituições e professores", descricao: "Currículo pronto com aulas, laboratórios e provas, formação de professores, desconto em certificação e badges.", situacao: "instituicao", nota: "A instituição precisa aderir.", brasil: "Sim, via instituição" },
  { id: "aws-educate", empresa: "AWS", programa: "AWS Educate", cor: "#FF9900", categoria: "nuvem", publico: "Estudantes", descricao: "Conteúdo de aprendizado e trilhas de carreira em nuvem.", situacao: "ativa", nota: "Não dá mais créditos desde fevereiro de 2023.", brasil: "Sim" },

  { id: "figma", empresa: "Figma", programa: "Figma para educação", logo: "figma", cor: "#F24E1E", categoria: "produtividade", publico: "Estudantes e professores", descricao: "Figma e FigJam grátis. No ensino superior, o plano Professional.", situacao: "ativa", nota: "", brasil: "Sim" },
  { id: "jetbrains", empresa: "JetBrains", programa: "JetBrains para educação", logo: "jetbrains", cor: "#000000", categoria: "produtividade", publico: "Estudantes e professores", descricao: "Todos os ambientes de programação grátis para uso educacional e 40% de desconto por 2 anos depois de formar.", situacao: "ativa", nota: "", brasil: "Sim" },
  { id: "perplexity", empresa: "Perplexity", programa: "Perplexity Education Pro", logo: "perplexity", cor: "#1FB8CD", categoria: "produtividade", publico: "Estudantes e professores", descricao: "Plano Pro pela metade do preço, a US$ 10 por mês.", situacao: "ativa", nota: "Não há mais ano grátis.", brasil: "Sim" },
  { id: "bolt", empresa: "Bolt.new (StackBlitz)", programa: "Bolt.new para estudantes", logo: "stackblitz", cor: "#1389FD", categoria: "produtividade", publico: "Estudantes", descricao: "50% de desconto no criador de apps com IA.", situacao: "verificar", nota: "Citado por agregador, ainda sem confirmação na fonte oficial.", brasil: "A confirmar" },

  { id: "ai-for-science", empresa: "Anthropic", programa: "AI for Science", logo: "anthropic", cor: "#191919", categoria: "pesquisa", publico: "Pesquisadores de universidades e ONGs", descricao: "Até US$ 20.000 em créditos de API por 6 meses, que podem ser divididos com a equipe. Prioridade para biologia e ciências da vida.", situacao: "ativa", nota: "", brasil: "Sim", link: "https://support.claude.com/en/articles/11199177" },
  { id: "anthropic-researcher", empresa: "Anthropic", programa: "External Researcher Access", logo: "anthropic", cor: "#191919", categoria: "pesquisa", publico: "Quem pesquisa o Claude ou segurança de IA", descricao: "US$ 1.000 em créditos de API.", situacao: "ativa", nota: "", brasil: "Sim" },
  { id: "openai-researcher", empresa: "OpenAI", programa: "Researcher Access", cor: "#000000", categoria: "pesquisa", publico: "Pesquisadores acadêmicos ou independentes", descricao: "Até US$ 1.000 em créditos de API, válidos por 12 meses.", situacao: "ativa", nota: "", brasil: "Sim" },
  { id: "google-research", empresa: "Google", programa: "Google Cloud Research Credits", logo: "googlecloud", cor: "#4285F4", categoria: "pesquisa", publico: "Pesquisadores com projeto", descricao: "Até US$ 5.000 em créditos de nuvem, sem teto para docentes, válidos por 1 ano.", situacao: "verificar", nota: "", brasil: "Verificar" },
  { id: "aws-research", empresa: "AWS", programa: "AWS Cloud Credit for Research", cor: "#FF9900", categoria: "pesquisa", publico: "Pós-graduação e pesquisadores", descricao: "Até US$ 5.000 em créditos de nuvem, sem teto para docentes.", situacao: "verificar", nota: "", brasil: "Verificar" },

  { id: "nvidia-ambassador", empresa: "NVIDIA", programa: "DLI University Ambassador", logo: "nvidia", cor: "#76B900", categoria: "certificacao", publico: "Professores", descricao: "Certificação de instrutor (avaliada em US$ 1.000), perfil no diretório oficial e até US$ 500 de reembolso por workshop dado no campus.", situacao: "ativa", nota: "Exige cadastro no NVIDIA Developer Program.", brasil: "Sim", link: "https://www.nvidia.com/en-gb/training/educator-programs/university-ambassador-program" },
  { id: "nvidia-kits", empresa: "NVIDIA", programa: "DLI Teaching Kits", logo: "nvidia", cor: "#76B900", categoria: "certificacao", publico: "Professores e monitores verificados", descricao: "Material de curso completo, com aulas, provas, gabaritos e laboratórios na nuvem, além de cursos online e certificação DLI grátis.", situacao: "ativa", nota: "Os alunos pedem acesso pelo professor.", brasil: "Sim", link: "https://developer.nvidia.com/educators-faq" },
  { id: "ai-fluency-educators", empresa: "Anthropic", programa: "AI Fluency for Educators", logo: "anthropic", cor: "#191919", categoria: "certificacao", publico: "Professores", descricao: "Curso de cerca de 3 horas com certificado após a avaliação final.", situacao: "ativa", nota: "Pede antes o curso AI Fluency: Framework & Foundations.", brasil: "Sim", link: "https://anthropic.skilljar.com/ai-fluency-for-educators" },
  { id: "ai-fluency", empresa: "Anthropic", programa: "AI Fluency: Framework & Foundations", logo: "anthropic", cor: "#191919", categoria: "certificacao", publico: "Qualquer pessoa", descricao: "Curso de 3 a 4 horas com certificado de conclusão.", situacao: "ativa", nota: "", brasil: "Sim" },
  { id: "teaching-ai-fluency", empresa: "Anthropic", programa: "Teaching AI Fluency", logo: "anthropic", cor: "#191919", categoria: "certificacao", publico: "Professores", descricao: "Prepara o professor para ensinar letramento em IA, com material em Creative Commons para usar em aula.", situacao: "ativa", nota: "", brasil: "Sim" },
  { id: "aws-educator", empresa: "AWS", programa: "AWS Academy Accredited Educator", cor: "#FF9900", categoria: "certificacao", publico: "Professores de instituições membro", descricao: "Formação e mentoria para dar cursos oficiais da AWS e 50% de desconto em certificações.", situacao: "instituicao", nota: "A instituição precisa ser membro do AWS Academy.", brasil: "Sim, via instituição" },
  { id: "google-educators", empresa: "Google e MIT RAISE", programa: "Generative AI for Educators", logo: "google", cor: "#4285F4", categoria: "certificacao", publico: "Professores", descricao: "Curso de cerca de 2 horas com certificado, focado nos ensinos fundamental e médio.", situacao: "ativa", nota: "Só em inglês.", brasil: "Sim", link: "https://grow.google/ai-for-educators/" },
  { id: "openai-academy", empresa: "OpenAI", programa: "OpenAI Academy", cor: "#000000", categoria: "certificacao", publico: "Quem tem conta no ChatGPT", descricao: "Três cursos grátis com certificado e badge digital.", situacao: "ativa", nota: "A certificação formal da OpenAI ainda não está aberta ao público.", brasil: "Sim" },
  { id: "microsoft-educators", empresa: "Microsoft", programa: "AI for Educators", cor: "#0078D4", categoria: "certificacao", publico: "Professores", descricao: "Trilha de 3 a 4 horas no Microsoft Learn com badges digitais.", situacao: "ativa", nota: "Útil para escolas que usam o Microsoft 365.", brasil: "Sim" },

  { id: "microsoft-startups", empresa: "Microsoft", programa: "Microsoft for Startups", cor: "#0078D4", categoria: "startup", publico: "Startups cadastradas", descricao: "Até US$ 5.000 em créditos Azure, e mais para startups de redes de investidores.", situacao: "ativa", nota: "Não exige vínculo acadêmico.", brasil: "Sim" },
  { id: "claude-startups", empresa: "Anthropic", programa: "Claude for Startups", logo: "claude", cor: "#D97757", categoria: "startup", publico: "Startups de IA que usam o Claude", descricao: "Créditos de API, limites prioritários, ferramentas e comunidade.", situacao: "ativa", nota: "Não exige vínculo acadêmico.", brasil: "Sim" },
  { id: "openai-startups", empresa: "OpenAI", programa: "OpenAI for Startups", cor: "#000000", categoria: "startup", publico: "Startups indicadas por fundo ou aceleradora", descricao: "Créditos de API.", situacao: "ativa", nota: "Precisa de indicação.", brasil: "Sim" },
  { id: "nvidia-inception", empresa: "NVIDIA", programa: "NVIDIA Inception", logo: "nvidia", cor: "#76B900", categoria: "startup", publico: "Startups de IA", descricao: "Créditos de nuvem de parceiros, preços preferenciais e treinamento, de graça.", situacao: "ativa", nota: "Não exige vínculo acadêmico.", brasil: "Sim" },
];

export const DESTAQUES = BENEFICIOS.slice(0, 5);
export const RESTANTES = BENEFICIOS.slice(5);

export const AVISOS: Record<Idioma, string[]> = {
  pt: [
    "Quase todas as ofertas verificam a matrícula pela SheerID, com e-mail acadêmico ou comprovante.",
    "Cursor, OpenAI, Microsoft, GitHub e Perplexity mudaram as regras em 2026. Confira a página oficial antes de repassar.",
    "Lovable e Google cobram automaticamente no fim do período grátis se houver cartão cadastrado.",
    "Kiro e Claude for Education dependem de a instituição participar. Pergunte à TI da sua universidade.",
  ],
  en: [
    "Almost every offer verifies enrollment through SheerID, with a school email or proof of enrollment.",
    "Cursor, OpenAI, Microsoft, GitHub and Perplexity changed their rules in 2026. Check the official page before passing it on.",
    "Lovable and Google charge automatically at the end of the free period if a card is on file.",
    "Kiro and Claude for Education depend on your institution taking part. Ask your university's IT team.",
  ],
};
