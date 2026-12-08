-- Para tu base YA creada. Ejecútalo una sola vez en el Query Tool de pgAdmin (base bss).
CREATE TABLE IF NOT EXISTS saved_posts (
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  post_id INT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, post_id)
);
