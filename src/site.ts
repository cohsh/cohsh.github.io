// Shared description of the site's structure.

export type Lang = 'en' | 'ja'
export type PageKey = 'top' | 'research' | 'cv' | 'publication' | 'presentation' | 'works'

export interface Page {
    key: PageKey
    slug: string
    nav: Record<Lang, string>
}

export const LANGS: Lang[] = ['en', 'ja']
export const OTHER: Record<Lang, Lang> = { en: 'ja', ja: 'en' }

export const SITE = 'https://cohsh.github.io'

// The site name is the same on the English and Japanese pages.
export const SITE_NAME = "Kohei Ishii's Website"

export const FONT = '/fonts/NotoSansJP-Thin-subset.woff2'
export const ROUTER = '/dist/router.js'

// Inline the same localStorage key in the router and the top-page redirect
// without making the browser fetch the page generator's configuration.
export const enum StorageKey {
    PreferredLanguage = 'preferred-language',
}

export const PAGES: Page[] = [
    { key: 'top', slug: '', nav: { en: 'Top', ja: 'トップ' } },
    { key: 'research', slug: 'research', nav: { en: 'Research', ja: '研究' } },
    { key: 'cv', slug: 'cv', nav: { en: 'CV', ja: '略歴' } },
    { key: 'publication', slug: 'publication', nav: { en: 'Publication', ja: '論文' } },
    { key: 'presentation', slug: 'presentation', nav: { en: 'Presentation', ja: '発表' } },
    { key: 'works', slug: 'works', nav: { en: 'Works', ja: '制作' } },
]

// Root-absolute URL of a page (the site is served from the domain root).
export const url = (lang: Lang, slug: string): string => {
    const parts = [lang === 'en' ? '' : 'ja', slug].filter(Boolean)
    return '/' + (parts.length ? parts.join('/') + '/' : '')
}
