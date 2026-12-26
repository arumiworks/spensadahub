UPDATE brand_assets
SET
  title = 'SMP Negeri 1 Dawe Official Emblem',
  description = 'Official school emblem with transparent background for headers, slides, and digital publications.',
  external_font_url = '/icons/logo-smp1dawe-official.png'
WHERE external_font_url = '/api/assets/brand-default/logo';

UPDATE brand_assets
SET
  title = 'SMP Negeri 1 Dawe Official Emblem (Download)',
  description = 'High-resolution official emblem for certificates, banners, and print publications.',
  external_font_url = '/icons/logo-smp1dawe-official.png'
WHERE external_font_url = '/api/assets/brand-default/crest';
