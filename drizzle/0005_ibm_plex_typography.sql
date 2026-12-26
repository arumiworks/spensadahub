UPDATE settings
SET value_json = json_set(
  value_json,
  '$.headingFont', 'IBM Plex Sans (SemiBold)',
  '$.bodyFont', 'IBM Plex Sans (Regular / Medium)',
  '$.captionFont', 'IBM Plex Sans (Medium)'
)
WHERE key = 'school_brand'
  AND (
    COALESCE(json_extract(value_json, '$.headingFont'), '') LIKE '%Plus Jakarta%'
    OR COALESCE(json_extract(value_json, '$.bodyFont'), '') LIKE '%Plus Jakarta%'
    OR COALESCE(json_extract(value_json, '$.bodyFont'), '') LIKE '%Inter%'
    OR COALESCE(json_extract(value_json, '$.captionFont'), '') LIKE '%Plus Jakarta%'
  );
