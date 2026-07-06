-- Schema SQL generado desde entidades TypeORM
-- Ejecutar en MySQL/MariaDB. Ajustar tipos si usas PostgreSQL.

-- Usuarios
CREATE TABLE users (
  id CHAR(36) NOT NULL PRIMARY KEY,
  username VARCHAR(255) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255),
  age INT NOT NULL,
  zone VARCHAR(255) NOT NULL,
  role ENUM('user','admin') NOT NULL DEFAULT 'user',
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Hilos del foro
CREATE TABLE forum_threads (
  id CHAR(36) NOT NULL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  images LONGTEXT,
  userId CHAR(36) NOT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_forum_threads_userId (userId),
  CONSTRAINT fk_forum_threads_user FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Posts del foro
CREATE TABLE forum_posts (
  id CHAR(36) NOT NULL PRIMARY KEY,
  content TEXT NOT NULL,
  images LONGTEXT,
  userId CHAR(36) NOT NULL,
  threadId CHAR(36) NOT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_forum_posts_userId (userId),
  INDEX idx_forum_posts_threadId (threadId),
  CONSTRAINT fk_forum_posts_user FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_forum_posts_thread FOREIGN KEY (threadId) REFERENCES forum_threads(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Galería
CREATE TABLE gallery (
  id CHAR(36) NOT NULL PRIMARY KEY,
  section VARCHAR(50) NOT NULL,
  imageBase64 LONGTEXT NOT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Propuestas ciudadanas
CREATE TABLE citizen_proposals (
  id CHAR(36) NOT NULL PRIMARY KEY,
  fullName VARCHAR(255) NOT NULL,
  phone VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('unread','read','attended') NOT NULL DEFAULT 'unread',
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Respuestas de encuesta
CREATE TABLE survey_responses (
  id CHAR(36) NOT NULL PRIMARY KEY,
  channel ENUM('facebook','instagram','tiktok','propaganda') NOT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

