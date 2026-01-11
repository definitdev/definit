import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "definit",
  head:[
    [
      'script',
      {
        async:true,
        src:'https://www.googletagmanager.com/gtag/js?id=G-CSGCQ1PMSV'
      }
    ],
    [
      'script',
      {},
      `window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-CSGCQ1PMSV');`
    ],
     ['link', { rel: 'stylesheet', href: 'https://unpkg.com/tailwindcss@2.0.4/dist/tailwind.min.css' }]
  ],
  description: "projek bersama",
  themeConfig: {
    search: {
      provider: 'local',
    },
    logo: '/logo.png',
    // https://vitepress.dev/reference/default-theme-config
    siteTitle: 'definit',
    nav: [
      { text: 'Home', link: '/' },
      {text: 'Produk Kami',
      collapsed: false,
      items: [
        { text: 'purPOS', link: '/purPOS' },
        { text: 'eQua', link: '/eQua' },
        { text: 'sifodis', link: '/sifodis' },
        { text: 'Virtual Labs', link: '/virtualLabs' },
      ]},
      { text: 'Tentang Kami', link: '/docs' },

      
    ],

    sidebar: {
      '/sifodis/': [
        {
          items:[
            {text: 'Sifodis',
            collapsed: true,
            items: [
              { text: 'Tentang', link: '/sifodis/' },
              { text: 'Fitur', link: '/sifodis/fitur' },
              { text: 'Harga', link: '/sifodis/harga' },
              { text: 'Demo & Screenshot', link: '/sifodis/demo' },
            ],
            }
          ],
        }
      ],
      '/purPOS/': [
        {
          items:[
          {
            text: 'purPOS',
            collapsed: false,
            items: [
              { text: 'Tentang purPOS', link: '/purPOS/' },
              // { text: 'Tentang purPOS', link: '/purPOS/tentang' },
              { text: 'Harga', link: '/purPOS/harga' },
              { text: 'Demo & Screenshot', link: '/purPOS/demo' },
            ]
          }],
        }
      ],
      '/eQua/': [
        {
          items:[
          {
            text: 'eQua',
            collapsed: true,
            items: [
              { text: 'Tentang eQua', link: '/eQua/' },
              { text: 'Harga', link: '/eQua/harga' },
              { text: 'Demo & Screenshot', link: '/eQua/demo' },
            ]
          }],
        }
      ],
      '/virtualLabs/': [
        {
          items:[
          {
            text: 'Virtual Labs',
            collapsed: true,
            // items: [
            //   { text: 'Tentang eQua', link: '/eQua/' },
            //   { text: 'Harga', link: '/eQua/harga' },
            //   { text: 'Demo & Screenshot', link: '/eQua/demo' },
            // ]
          }],
        }
      ],

      '/': [
        {
          items: [
            { text: 'Tentang Kami', link: '/docs' },
            {
              text: 'Produk Kami',
              collapsed: true,
              items: [
                { text: 'purPOS', link: '/purPOS' },
                { text: 'eQua', link: '/eQua' },
                { text: 'Sifodis', link: '/sifodis' },
                { text: 'Virtual Labs', link: '/virtualLabs' }
              ]
            },
            { text: 'Harga', link: '/harga' },
            { text: 'Layanan & Komitmen', link: '/sla' },
            { text: 'Butuh Bantuan?', link: '/contact-us' },
            { text: 'Kenali Tim Kami', link: '/team' }
          ]
        }
      ]
    },

      

    socialLinks: [
      // { icon: 'github', link: 'https://github.com/candragati' },
      // { icon: 'telegram', link: 'https://t.me/candragati' }
    ],

    footer: {
          message: 'Definit adalah tim kecil pengembang yang membangun solusi digital modern berbasis web & desktop.',
          copyright: 'Copyright © 2025 definit'
    },

    lastUpdated: {
          text: 'Updated at',
          formatOptions: {
            dateStyle: 'full',
            timeStyle: 'medium'
          }
        }

  }
})
