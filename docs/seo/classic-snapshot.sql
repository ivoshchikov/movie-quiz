-- Read-only. One row per category, with no attempt, answer or identity fields.
WITH active AS (
  SELECT c.name, coalesce(m.correct, 0) AS hits, coalesce(m.correct + m.wrong, 0) AS attempts
  FROM public.question q JOIN public.category c ON c.id = q.category_id
  LEFT JOIN hq_private.question_metrics m ON m.question_id = q.id
    AND m.revision = q.admin_revision AND m.mode = 'normal'
  WHERE q.retired_at IS NULL AND hq_private.valid_question(q.options_json, q.correct_answer)
)
SELECT name, count(*) AS bank, count(*) FILTER (WHERE attempts > 0) AS tried,
  sum(hits) AS hits, sum(attempts) AS attempts,
  count(*) FILTER (WHERE attempts >= 10) AS qualified,
  count(*) FILTER (WHERE attempts >= 10 AND hits * 2 < attempts) AS below_half
FROM active GROUP BY name ORDER BY name;
