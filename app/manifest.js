export default function manifest() {
  return {
    name: 'Legal Justice Group',
    short_name: 'Legal Group',
    description: 'Advocates for criminal, family, property and civil matters.',
    start_url: '/',
    display: 'browser',
    background_color: '#FFFFFF',
    theme_color: '#FFFFFF',
    icons: [
      { src: '/icon.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
