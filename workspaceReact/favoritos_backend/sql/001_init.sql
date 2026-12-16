begin:
CREATE TABLE users (
    id UUID primary key DEFAULT gen_random_uuid(),
    email VARCHAR(254) NOT NULL,
    password_hash TEXT NOT NULL

    CONSTRAINT users_email_uniq UNIQUE(email)
)

CREATE TABLE favoritos (
    id UUID primary key DEFAULT gen_random_uuid(),
    titulo varchar(100) NOT NULL CHECK (btrim(titulo) <> ''),
    url VARCHAR(2048),
    descripcion varhar(1000) NOT NULL DEFAULT '',
    user_id UUID NOT NULL REFERENCES users(id)
)
commit: