export const SITE_URL = 'https://imoaaz.pages.dev';
export const SITE_NAME = 'Moaaz Afifi';
/** Bump ?v= whenever og.png changes so LinkedIn, X and WhatsApp fetch the new image instead of a cached one. */
export const OG_IMAGE = `${SITE_URL}/assets/img/og.png?v=2`;
export const EMAIL = 'imooaaz@gmail.com';
export const AVATAR = '/assets/img/moaaz-portrait.jpg';

export const SOCIALS = {
  linkedin: 'https://www.linkedin.com/in/imooaaz/',
  github: 'https://github.com/m0442',
  x: 'https://x.com/imooaaz',
  medium: 'https://imooaaz.medium.com/',
};

/** Contact channels, in display order: hero icon row and the contact section's tiles. */
export const CHANNELS = [
  { key: 'linkedin', name: 'LinkedIn', handle: '/in/imooaaz', href: SOCIALS.linkedin, icon: '<path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/>' },
  { key: 'github', name: 'GitHub', handle: '/m0442', href: SOCIALS.github, icon: '<path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/>' },
  { key: 'x', name: 'X', handle: '@imooaaz', href: SOCIALS.x, icon: '<path fill="currentColor" d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78zm-1.08 16.17h1.7L7.4 4.74H5.58z"/>' },
  { key: 'medium', name: 'Medium', handle: '@imooaaz', href: SOCIALS.medium, icon: '<path fill="currentColor" d="M13.54 12a6.8 6.8 0 1 1-6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42S14.2 15.54 14.2 12s1.52-6.42 3.38-6.42 3.38 2.88 3.38 6.42zM24 12c0 3.17-.53 5.75-1.19 5.75s-1.19-2.58-1.19-5.75.53-5.75 1.19-5.75S24 8.83 24 12z"/>' },
];

/** Envelope icon (inner markup of a 24×24 SVG) for email links. */
export const EMAIL_ICON = '<rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';

/** Which top-level page a layout is rendering; drives active nav links. */
export type Page = 'home' | 'blog' | '404';
