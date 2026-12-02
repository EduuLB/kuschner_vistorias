-- Usuário do banco para desenvolvimento local (a mesma senha está em backend/.env.example).
-- Em produção, crie um usuário com senha própria e coloque no backend/.env do servidor.
-- Rodar como administrador do MySQL:  sudo mysql < database/usuario-dev.sql

CREATE USER IF NOT EXISTS 'kurschner'@'localhost' IDENTIFIED BY 'kurschner_dev';
GRANT SELECT, INSERT, UPDATE, DELETE ON site_vistorias.* TO 'kurschner'@'localhost';
FLUSH PRIVILEGES;
