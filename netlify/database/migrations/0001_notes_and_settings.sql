-- Notes belong to a Netlify Identity user (the JWT `sub`, stored as text).
CREATE TABLE IF NOT EXISTS notes (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     text NOT NULL,
  title       text NOT NULL DEFAULT '',
  tags        text[] NOT NULL DEFAULT '{}',
  content     text NOT NULL DEFAULT '',
  is_archived boolean NOT NULL DEFAULT false,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS notes_user_updated_idx ON notes (user_id, updated_at DESC);

-- One row per user: the color and font theme chosen in Settings.
CREATE TABLE IF NOT EXISTS user_settings (
  user_id     text PRIMARY KEY,
  color_theme text NOT NULL DEFAULT 'system' CHECK (color_theme IN ('light', 'dark', 'system')),
  font_theme  text NOT NULL DEFAULT 'sans' CHECK (font_theme IN ('sans', 'serif', 'mono')),
  updated_at  timestamptz NOT NULL DEFAULT now()
);
