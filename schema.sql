CREATE TABLE IF NOT EXISTS greetings(id SERIAL PRIMARY KEY,slug TEXT UNIQUE NOT NULL,recipient_name TEXT NOT NULL,sender_name TEXT NOT NULL,occasion TEXT NOT NULL,tone TEXT NOT NULL,message TEXT NOT NULL,template_id TEXT NOT NULL,created_at TIMESTAMPTZ DEFAULT now(),expires_at TIMESTAMPTZ);
CREATE TABLE IF NOT EXISTS analytics_events(id BIGSERIAL PRIMARY KEY,visitor_id TEXT NOT NULL,event_name TEXT NOT NULL,page TEXT,ref_id TEXT,created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS idx_ae_time ON analytics_events(created_at);
CREATE INDEX IF NOT EXISTS idx_ae_name_time ON analytics_events(event_name,created_at);
CREATE INDEX IF NOT EXISTS idx_ae_visitor ON analytics_events(visitor_id,created_at);
CREATE INDEX IF NOT EXISTS idx_greet_exp ON greetings(expires_at);
