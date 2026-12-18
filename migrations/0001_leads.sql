-- Cadastros da lista de espera e da vitrine de benefícios.
CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  criado_em TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  origem TEXT NOT NULL,
  nome TEXT NOT NULL,
  email TEXT NOT NULL,
  telefone_e164 TEXT NOT NULL,
  perfil TEXT,
  nivel TEXT,
  instituicao TEXT,
  responsavel INTEGER,
  consentimento_privacidade TEXT NOT NULL,
  consentimento_marketing TEXT,
  status TEXT NOT NULL DEFAULT 'pendente'
);
-- Uma pessoa pode estar nas duas listas, mas só uma vez em cada.
CREATE UNIQUE INDEX IF NOT EXISTS leads_email_origem ON leads (email, origem);
CREATE UNIQUE INDEX IF NOT EXISTS leads_telefone_origem ON leads (telefone_e164, origem);
