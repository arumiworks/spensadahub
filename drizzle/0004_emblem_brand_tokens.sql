UPDATE settings
SET value_json = json_set(
  value_json,
  '$.primaryColorHex', '#3D82AB',
  '$.secondaryColorHex', '#2C6284',
  '$.accentColorHex', '#F68D10'
)
WHERE key = 'school_brand';

UPDATE themes
SET
  primary_hex = '#3D82AB',
  secondary_hex = '#2C6284',
  accent_hex = '#F68D10',
  bg_soft_hex = '#E8F3F8'
WHERE slug = 'dawe-blue';

UPDATE themes
SET
  name = 'Emblem Formal',
  primary_hex = '#3D82AB',
  secondary_hex = '#2C6284',
  accent_hex = '#F68D10',
  bg_soft_hex = '#F4F7F8'
WHERE slug = 'navy-gold';

DELETE FROM brand_assets
WHERE external_font_url = '/api/assets/brand-default/pattern'
   OR title = 'SPENSADA Academic Geometric Pattern'
   OR title = 'SMP Negeri 1 Dawe Official Emblem (Download)';

UPDATE templates
SET
  title = 'National Teachers'' Day Tribute — Emblem Formal',
  slug = 'tpl-dawe-009-national-teachers-day-tribute-emblem-formal',
  description = 'Formal emblem-color graphic celebrating National Teachers'' Day (November 25) and honoring dedicated faculty members.'
WHERE code = 'TPL-DAWE-009';
