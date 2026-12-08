-- ==============================================================================
-- MIGRATION: 20261116000001_add_candidates_performance_indexes.sql
-- Description: Adds performance and partial indexes on public.candidates for
--              dashboard KPI queries and English proficiency filtering.
-- ==============================================================================

CREATE INDEX IF NOT EXISTS idx_candidates_has_resume
  ON public.candidates ((resume_url IS NOT NULL AND resume_url <> ''));

CREATE INDEX IF NOT EXISTS idx_candidates_has_video_pitch
  ON public.candidates ((video_pitch_url IS NOT NULL AND video_pitch_url <> ''));

CREATE INDEX IF NOT EXISTS idx_candidates_english_proficiency
  ON public.candidates(english_proficiency);
