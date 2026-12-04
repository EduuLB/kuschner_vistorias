-- Adiciona a situação do pedido, usada no painel /admin.
-- Rodar uma vez em bancos criados antes do painel:  sudo mysql < database/migracoes/001_status_cotacoes.sql

USE site_vistorias;

ALTER TABLE cotacoes
  ADD COLUMN status ENUM('novo', 'respondido', 'fechado') NOT NULL DEFAULT 'novo' AFTER cidade,
  ADD INDEX idx_cotacoes_status (status);
