import { CONTROLADOR } from "./site";
import type { Idioma } from "./idioma";

/*
 * Texto da Política de Privacidade. Descreve o que o código faz de verdade: ao mudar o formulário,
 * a medição, os convites ou a aula ao vivo, mude aqui e atualize VERSAO_POLITICA em lib/lead.ts.
 */
export type Secao = { id?: string; titulo: string; paragrafos?: string[]; itens?: [string, string][]; medicao?: boolean };

export const politica = (l: Idioma): { resumo: string[]; secoes: Secao[] } => {
  // Sem nome ou e-mail em lib/site.ts, o texto continua verdadeiro e sem espaços em branco
  const { nome, email } = CONTROLADOR;
  const doc = CONTROLADOR.documento ? `, ${CONTROLADOR.documento}` : "";
  if (l === "en")
    return {
      resumo: [
        "We collect only what you type in the forms, to let you know when Rubrika opens.",
        "We don't sell your data or use it for third-party ads.",
        "We count visits without cookies. Detailed analytics only run if you say yes.",
        `You can ask to see, correct or delete your data at any time${email ? `: ${email}` : ""}.`,
      ],
      secoes: [
        { titulo: "Who is responsible", paragrafos: [`Rubrika (rubrika.ai)${nome ? ` is run by ${nome}${doc},` : " is"} the controller of the data described here under Brazil's data protection law (LGPD, Law 13.709/2018). ${email ? `For anything about your data, including reaching the person in charge of data protection, write to ${email}.` : "We will publish the contact address for data requests on this page."}`] },
        { titulo: "What we collect and why", itens: [
          ["Waitlist", "Full name, email, mobile phone and profile (student, teacher, school leader or other). Education level and school are optional. We use this to tell you when Rubrika opens and to understand who is interested. Legal basis: your consent."],
          ["Perks list", "Full name, email and mobile phone, to unlock the list and contact you about Rubrika. Legal basis: your consent, given when you continue after reading the notice beside the button."],
          ["News", "If you tick the box, we also send news by email and WhatsApp. It is optional, and you can opt out whenever you like."],
          ["Proof of consent", "Date, time, policy version and the IP address of your sign-up, to prove the consent was given. Legal basis: compliance with legal obligations and exercise of rights."],
          ["Invitations", "Each waitlist sign-up gets a code. When someone joins through your link, we record that the invitation was yours to calculate your place in line. You see only how many people joined, never who they are."],
          ["Live class demo", "If you scan the QR code, your phone sends only which button was tapped (a reaction, a raised hand or a slide change). There is no name, text or account. The taps are cleared once they are over an hour old, the next time someone uses the demo."],
          ["Security", "We use your IP address for a few minutes to limit repeated attempts and automated abuse. We also check whether your email's domain (the part after the @) can receive messages. Legal basis: legitimate interest in protecting the site."],
        ] },
        { id: "medicao", titulo: "Analytics", medicao: true, paragrafos: [
          "We use Cloudflare Web Analytics to count visits and see which pages are opened, where visits come from, the country, the type of browser and device, and how fast the site loads. It uses no cookies, does not depend on your yes, and does not measure visitors from the European Economic Area, the United Kingdom or Switzerland. Legal basis: legitimate interest in understanding and maintaining the site.",
          "With your permission, we also use PostHog to see which sections are viewed, which buttons are clicked and where people give up on the form. PostHog only loads after you say yes, and saying no changes nothing on the site. Legal basis: your consent.",
          "We don't send your name, email, phone or invitation code to these tools, and we don't record your screen. They do receive technical data such as browser, device type, approximate region and IP address.",
        ] },
        { titulo: "What stays in your browser", itens: [
          ["Language", "A cookie that remembers your choice of Portuguese or English for one year."],
          ["Invitation and perks", "Your invitation code and the unlocked perks list, so you don't have to sign up again. The code of whoever invited you is kept only until you close the tab."],
          ["Analytics", "Your yes or no. If yes, also the identifiers PostHog uses to recognize a returning visit."],
        ] },
        { titulo: "Who we share with", paragrafos: [
          "Only with the companies that make the site work: Cloudflare (hosting, database and visit counts) and, if you allow detailed analytics, PostHog. If you choose to share your invitation on WhatsApp, the message goes through WhatsApp.",
          "These companies may process data outside Brazil, including in the United States. In those cases, the transfer follows the LGPD rules for international transfers. We may also share data if the law or a court order requires it.",
        ] },
        { titulo: "How long we keep it", paragrafos: ["We keep your sign-up until you ask us to delete it or for up to 12 months after Rubrika opens, whichever comes first. After that, we may keep only the proof of consent for as long as the law allows, to defend ourselves in any dispute."] },
        { titulo: "Children and teenagers", paragrafos: [
          "Sign-ups are for people aged 12 or older. Anyone under 18 needs permission from a parent or guardian, and middle and high school students must confirm this in the form.",
          `If you are a parent or guardian and believe a child signed up without permission, ${email ? `write to ${email}` : "tell us"} and we will delete the data.`,
        ] },
        { titulo: "Your rights", paragrafos: [
          `You can ask us to confirm whether we have your data and to access, correct, transfer, anonymize or delete it. You can also withdraw consent and ask who we shared it with. ${email ? `Write to ${email}, preferably` : "Contact us, preferably"} from the same address you signed up with, so we can confirm it's you.`,
          "If our answer doesn't solve it, you can complain to Brazil's data protection authority (ANPD) at gov.br/anpd.",
        ] },
        { titulo: "Changes", paragrafos: ["If this policy changes, we will update the date at the top. If the change affects how we use what you already gave us, we will email you first. The Portuguese version prevails if there is any difference."] },
      ],
    };
  return {
    resumo: [
      "Coletamos só o que você escreve nos formulários, para avisar quando a Rubrika abrir.",
      "Não vendemos seus dados nem os usamos em anúncios de terceiros.",
      "Contamos visitas sem cookies. A medição detalhada só liga se você disser sim.",
      `Você pode pedir para ver, corrigir ou apagar seus dados quando quiser${email ? `: ${email}` : ""}.`,
    ],
    secoes: [
      { titulo: "Quem é responsável", paragrafos: [`A Rubrika (rubrika.ai) é ${nome ? `mantida por ${nome}${doc}, controlador` : "a controladora"} dos dados descritos aqui, nos termos da Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018). ${email ? `Para qualquer assunto sobre seus dados, inclusive falar com o encarregado, escreva para ${email}.` : "O endereço de contato para assuntos sobre seus dados será publicado nesta página."}`] },
      { titulo: "O que coletamos e para quê", itens: [
        ["Lista de espera", "Nome completo, e-mail, celular e perfil (estudante, professor, gestor ou outro). Nível de ensino e escola são opcionais. Usamos para avisar quando a Rubrika abrir e entender quem tem interesse. Base legal: seu consentimento."],
        ["Lista de benefícios", "Nome completo, e-mail e celular, para liberar a lista e falar com você sobre a Rubrika. Base legal: seu consentimento, dado ao continuar depois do aviso que fica junto do botão."],
        ["Novidades", "Se você marcar a caixa, também enviamos novidades por e-mail e WhatsApp. É opcional, e você pode sair quando quiser."],
        ["Prova do consentimento", "Data, hora, versão desta política e endereço IP do cadastro, para comprovar que o consentimento foi dado. Base legal: cumprimento de obrigação legal e exercício de direitos."],
        ["Convites", "Cada cadastro na lista de espera recebe um código. Quando alguém entra pelo seu link, registramos que o convite foi seu, para calcular seu lugar na fila. Você vê apenas quantas pessoas entraram, nunca quem são."],
        ["Demonstração da aula ao vivo", "Se você ler o QR Code, seu celular envia apenas qual botão foi tocado (uma reação, a mão levantada ou a troca de slide). Não há nome, texto nem conta. Os toques com mais de uma hora são apagados na próxima vez que alguém usa a demonstração."],
        ["Segurança", "Usamos seu endereço IP por alguns minutos para limitar tentativas repetidas e abuso automatizado. Também conferimos se o domínio do seu e-mail (a parte depois do @) recebe mensagens. Base legal: legítimo interesse em proteger o site."],
      ] },
      { id: "medicao", titulo: "Medição de acessos", medicao: true, paragrafos: [
        "Usamos o Cloudflare Web Analytics para contar visitas e saber quais páginas são abertas, de onde vêm os acessos, o país, o tipo de navegador e de aparelho e a velocidade do site. Ele não usa cookies, não depende do seu sim e não mede quem acessa do Espaço Econômico Europeu, do Reino Unido ou da Suíça. Base legal: legítimo interesse em entender e manter o site.",
        "Com a sua permissão, usamos também o PostHog para saber quais seções são vistas, quais botões são clicados e em que ponto as pessoas desistem do formulário. O PostHog só é carregado depois do seu sim, e recusar não muda nada no site. Base legal: seu consentimento.",
        "Não enviamos seu nome, e-mail, telefone ou código de convite para essas ferramentas nem gravamos sua tela. Elas recebem dados técnicos, como navegador, tipo de aparelho, região aproximada e endereço IP.",
      ] },
      { titulo: "O que fica no seu navegador", itens: [
        ["Idioma", "Um cookie que lembra sua escolha entre português e inglês por um ano."],
        ["Convite e benefícios", "Seu código de convite e a lista de benefícios já liberada, para você não precisar se cadastrar de novo. O código de quem convidou você fica só até fechar a aba."],
        ["Medição", "Seu sim ou não. Se for sim, também os identificadores que o PostHog usa para reconhecer uma nova visita."],
      ] },
      { titulo: "Com quem compartilhamos", paragrafos: [
        "Só com as empresas que fazem o site funcionar: Cloudflare (hospedagem, banco de dados e contagem de visitas) e, se você permitir a medição detalhada, PostHog. Se você decidir enviar seu convite pelo WhatsApp, a mensagem passa pelo WhatsApp.",
        "Essas empresas podem tratar dados fora do Brasil, inclusive nos Estados Unidos. Nesses casos, a transferência segue as regras da LGPD para transferência internacional. Também podemos compartilhar dados se a lei ou uma ordem judicial exigir.",
      ] },
      { titulo: "Por quanto tempo guardamos", paragrafos: ["Guardamos seu cadastro até você pedir a exclusão ou por até 12 meses depois da abertura da Rubrika, o que vier primeiro. Depois disso, podemos manter apenas a prova do consentimento, pelo prazo que a lei permite, para nos defender em eventual disputa."] },
      { titulo: "Crianças e adolescentes", paragrafos: [
        "O cadastro é para pessoas com 12 anos ou mais. Quem tem menos de 18 precisa da autorização do responsável, e estudantes do ensino fundamental e médio confirmam isso no formulário.",
        `Se você é responsável e acredita que uma criança se cadastrou sem autorização, ${email ? `escreva para ${email}` : "avise a gente"} e apagaremos os dados.`,
      ] },
      { titulo: "Seus direitos", paragrafos: [
        `Você pode pedir a confirmação de que temos seus dados e também o acesso, a correção, a portabilidade, a anonimização ou a exclusão deles. Pode ainda retirar o consentimento e perguntar com quem compartilhamos. ${email ? `Escreva para ${email}` : "Fale com a gente"}, de preferência do mesmo endereço do cadastro, para confirmarmos que é você.`,
        "Se a nossa resposta não resolver, você pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD), em gov.br/anpd.",
      ] },
      { titulo: "Mudanças", paragrafos: ["Se esta política mudar, atualizaremos a data no topo. Se a mudança afetar o uso do que você já nos deu, avisaremos antes por e-mail."] },
    ],
  };
};
