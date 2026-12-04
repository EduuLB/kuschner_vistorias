-- Banco do site Kurschner Vistorias.
-- Rodar como administrador do MySQL:  sudo mysql < database/schema.sql

USE site_vistorias;

-- Pedidos de cotação enviados pelo formulário do site.
CREATE TABLE IF NOT EXISTS cotacoes (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  tipo       ENUM('rapida', 'completa') NOT NULL DEFAULT 'rapida',
  nome       VARCHAR(100) NOT NULL,
  modelo     VARCHAR(100) NOT NULL,
  telefone   VARCHAR(11)  NOT NULL,
  ano        SMALLINT UNSIGNED NULL,
  cidade     VARCHAR(80)  NULL,
  status     ENUM('novo', 'respondido', 'fechado') NOT NULL DEFAULT 'novo',
  criado_em  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_cotacoes_criado_em (criado_em),
  INDEX idx_cotacoes_status (status)
);

-- Páginas do laudo de exemplo exibidas no site (imagens em backend/public/laudo).
CREATE TABLE IF NOT EXISTS laudo_paginas (
  numero     TINYINT UNSIGNED PRIMARY KEY,
  imagem     VARCHAR(255) NOT NULL,
  descricao  VARCHAR(255) NOT NULL
);

INSERT INTO laudo_paginas (numero, imagem, descricao) VALUES
  (1,  '/laudo/laudo-01.jpg', 'Resumo da vistoria e parecer técnico'),
  (2,  '/laudo/laudo-02.jpg', 'Mapa de pintura e numeração de chassi e motor'),
  (3,  '/laudo/laudo-03.jpg', 'Consultas de leilão, roubo, sinistro e restrições'),
  (4,  '/laudo/laudo-04.jpg', 'Itens de identificação do veículo'),
  (5,  '/laudo/laudo-05.jpg', 'Fotos externas'),
  (6,  '/laudo/laudo-06.jpg', 'Fotos do interior'),
  (7,  '/laudo/laudo-07.jpg', 'Fotos de vidros e identificação'),
  (8,  '/laudo/laudo-08.jpg', 'Fotos de numeração e compartimento do motor'),
  (9,  '/laudo/laudo-09.jpg', 'Fotos do porta-malas e painel'),
  (10, '/laudo/laudo-10.jpg', 'Fotos de colunas e estrutura'),
  (11, '/laudo/laudo-11.jpg', 'Fotos de rodas e pneus'),
  (12, '/laudo/laudo-12.jpg', 'Detalhes de pintura'),
  (13, '/laudo/laudo-13.jpg', 'Medição de espessura da pintura'),
  (14, '/laudo/laudo-14.jpg', 'Medição de espessura da pintura'),
  (15, '/laudo/laudo-15.jpg', 'Medição de espessura e esclarecimentos'),
  (16, '/laudo/laudo-16.jpg', 'Código de verificação do laudo')
AS nova
ON DUPLICATE KEY UPDATE imagem = nova.imagem, descricao = nova.descricao;
