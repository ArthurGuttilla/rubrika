-- Convites: cada cadastro da lista de espera ganha um código; quem entra por ele fica ligado a quem convidou.
ALTER TABLE leads ADD COLUMN codigo TEXT;
ALTER TABLE leads ADD COLUMN indicado_por TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS leads_codigo ON leads (codigo);
CREATE INDEX IF NOT EXISTS leads_indicado_por ON leads (indicado_por);

-- Demonstração da aula ao vivo: toques do celular, sem dado pessoal, apagados depois de uma hora.
CREATE TABLE IF NOT EXISTS aula_eventos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sala TEXT NOT NULL,
  tipo TEXT NOT NULL,
  valor INTEGER NOT NULL DEFAULT 0,
  criado_em INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE INDEX IF NOT EXISTS aula_eventos_sala ON aula_eventos (sala, id);
CREATE INDEX IF NOT EXISTS aula_eventos_idade ON aula_eventos (criado_em);
