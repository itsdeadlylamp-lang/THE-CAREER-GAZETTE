-- Supabase Row-Level Security (RLS) policies for THE CAREER GAZETTE
-- Run in Supabase SQL Editor or automatically via Alembic migration on PostgreSQL.

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE roadmaps ENABLE ROW LEVEL SECURITY;
ALTER TABLE roadmap_steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE career_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_careers ENABLE ROW LEVEL SECURITY;
ALTER TABLE career_paths ENABLE ROW LEVEL SECURITY;
ALTER TABLE career_sources ENABLE ROW LEVEL SECURITY;

-- Profiles: student owns their own profile row
DROP POLICY IF EXISTS "profiles_owner_all" ON profiles;
CREATE POLICY "profiles_owner_all" ON profiles
  FOR ALL
  USING (auth.uid()::text = user_id)
  WITH CHECK (auth.uid()::text = user_id);

-- Skills: student owns their own skill rows
DROP POLICY IF EXISTS "skills_owner_all" ON skills;
CREATE POLICY "skills_owner_all" ON skills
  FOR ALL
  USING (auth.uid()::text = user_id)
  WITH CHECK (auth.uid()::text = user_id);

-- Roadmaps: student owns their own roadmaps
DROP POLICY IF EXISTS "roadmaps_owner_all" ON roadmaps;
CREATE POLICY "roadmaps_owner_all" ON roadmaps
  FOR ALL
  USING (auth.uid()::text = user_id)
  WITH CHECK (auth.uid()::text = user_id);

-- Roadmap Steps: access permitted only via owning roadmap
DROP POLICY IF EXISTS "roadmap_steps_owner_all" ON roadmap_steps;
CREATE POLICY "roadmap_steps_owner_all" ON roadmap_steps
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM roadmaps r
      WHERE r.id = roadmap_steps.roadmap_id
      AND r.user_id = auth.uid()::text
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM roadmaps r
      WHERE r.id = roadmap_steps.roadmap_id
      AND r.user_id = auth.uid()::text
    )
  );

-- Conversations: student owns their own conversations
DROP POLICY IF EXISTS "conversations_owner_all" ON conversations;
CREATE POLICY "conversations_owner_all" ON conversations
  FOR ALL
  USING (auth.uid()::text = user_id)
  WITH CHECK (auth.uid()::text = user_id);

-- Chat Messages: access permitted only via owning conversation
DROP POLICY IF EXISTS "chat_messages_owner_all" ON chat_messages;
CREATE POLICY "chat_messages_owner_all" ON chat_messages
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM conversations c
      WHERE c.id = chat_messages.conversation_id
      AND c.user_id = auth.uid()::text
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM conversations c
      WHERE c.id = chat_messages.conversation_id
      AND c.user_id = auth.uid()::text
    )
  );

-- Career Recommendations: student owns their own recommendation records
DROP POLICY IF EXISTS "career_recommendations_owner_all" ON career_recommendations;
CREATE POLICY "career_recommendations_owner_all" ON career_recommendations
  FOR ALL
  USING (auth.uid()::text = user_id)
  WITH CHECK (auth.uid()::text = user_id);

-- Saved Careers: student owns their bookmarks
DROP POLICY IF EXISTS "saved_careers_owner_all" ON saved_careers;
CREATE POLICY "saved_careers_owner_all" ON saved_careers
  FOR ALL
  USING (auth.uid()::text = user_id)
  WITH CHECK (auth.uid()::text = user_id);

-- Public read access for verified career catalog & sources (writes via backend service role only)
DROP POLICY IF EXISTS "career_paths_public_read" ON career_paths;
CREATE POLICY "career_paths_public_read" ON career_paths
  FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "career_sources_public_read" ON career_sources;
CREATE POLICY "career_sources_public_read" ON career_sources
  FOR SELECT
  USING (true);
