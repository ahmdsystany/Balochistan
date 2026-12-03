export interface SiteConfig {
  siteName: string
  siteDescription: string
  siteUrl: string
  defaultFont: string
  announcement: {
    enabled: boolean
    text: string
    linkText: string
    linkHref: string
  }
  nav: { label: string; href: string }[]
  footerLinks: { label: string; href: string }[]
  social: { label: string; href: string }[]
  sidebarCards: { icon: string; title: string; text: string; href: string }[]
  /** Hostnames allowed for generic embeds. Others still render, with an «external content» notice. */
  embedAllowlist: string[]
  /** false = never request the YouTube poster image (no third-party request before a click). */
  embedPoster: boolean
  /**
   * Your profile picture. Used in the header story ring and on the answer side of chat accordions.
   * `avatar`: a file inside `public/` (e.g. 'profile.jpg' → public/profile.jpg) or a full https URL.
   * Leave it '' to show a letter instead of a picture.
   */
  profile: { name: string; avatar: string }
  /** Daily story (header ring). See «استوری» in README.md. */
  story: { enabled: boolean; slideSeconds: number }
}

const siteConfig: SiteConfig = {
  siteName: 'تاریخ بلوچستان',
  siteDescription: 'مقاله‌ها برای تاریخ بلوچستان',
  siteUrl: 'https://ahmdsystany.github.io/Balochistan',
  defaultFont: 'Vazirmatn',
  announcement: {
    enabled: false,
    text: 'به وبلاگ خوش آمدید',
    linkText: 'بیشتر بدانید',
    linkHref: '/about',
  },
  nav: [
    { label: 'خانه', href: '/' },
  ],
  footerLinks: [
    { label: 'خانه', href: '/' },
  ],
  social: [
    {
      href: 'https://t.me/sanjrani_rand',
      label: 'کانال تلگرام',
    },
    {
      href: 'https://www.instagram.com/baloch._sistan?dmpr=ZHhpMXRuZGRnZ3kx',
      label: 'اینستگرام',
    },
  ],
  sidebarCards: [],
  embedAllowlist: [
    'youtube.com',
    'youtube-nocookie.com',
    'instagram.com',
    'aparat.com',
    // Add the hostnames of your hadith / reference websites here, e.g.:
    // 'hadith.example.org',
  ],
  embedPoster: true,
  profile: {
    name: 'تاریخ بلوچستان',
    avatar: 'profile.jpg',
  },
  story: {
    enabled: true,
    // Time each picture / text stays on screen.
    slideSeconds: 6,
  },
}

export default siteConfig
