-- Visões só para consulta, com horário de Brasília. Para corrigir ou apagar alguém, use a tabela leads.
CREATE VIEW IF NOT EXISTS lista_de_espera AS
SELECT id, datetime(criado_em, '-3 hours') AS cadastro, nome, email, telefone_e164 AS telefone, perfil, nivel, instituicao,
  CASE WHEN consentimento_marketing IS NULL THEN 'não' ELSE 'sim' END AS aceita_novidades
FROM leads WHERE origem = '/';

CREATE VIEW IF NOT EXISTS beneficios AS
SELECT id, datetime(criado_em, '-3 hours') AS cadastro, nome, email, telefone_e164 AS telefone
FROM leads WHERE origem = '/beneficios';

-- Uma linha por e-mail, dizendo em qual lista a pessoa está.
CREATE VIEW IF NOT EXISTS contatos AS
SELECT email, max(nome) AS nome, max(telefone_e164) AS telefone, max(perfil) AS perfil,
  CASE WHEN count(DISTINCT origem) = 2 THEN 'as duas' WHEN max(origem) = '/' THEN 'lista de espera' ELSE 'benefícios' END AS classificacao,
  CASE WHEN max(consentimento_marketing) IS NULL THEN 'não' ELSE 'sim' END AS aceita_novidades,
  datetime(min(criado_em), '-3 hours') AS primeiro_cadastro
FROM leads GROUP BY email;
