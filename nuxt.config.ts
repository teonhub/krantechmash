export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: {
        enabled: true
    },
    plugins: [
        '~/plugins/fancybox.client.ts'
    ],
    build: {
        transpile: [
            '@fancyapps/ui'
        ],
    },
    modules: [
        '@pinia/nuxt',
        'yandex-metrika-module-nuxt3',
        '@nuxtjs/sitemap'
    ],
    css: [
        '~/assets/css/normalize.css',
        '~/assets/css/typeface.css',
        '~/assets/css/layout.main.css',
        '~/assets/css/layout.mscr.css',
        '@fancyapps/ui/dist/fancybox/fancybox.css'
    ],
    app: {
        pageTransition: {
            name: 'page', mode: 'out-in'
        },
        head: {
            htmlAttrs: {
                lang: 'ru'
            },
            charset: 'utf-8',
            viewport: 'width=device-width, initial-scale=1',
            meta: [
                { name: 'format-detection', content: 'telephone=no' }
            ],
            link: [
                { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
                { rel: 'preload', href: '/files/font/condens/condens-bold.woff2', as: 'font', type: 'font/woff2', crossorigin: 'anonymous' },
            ],
            script: [
                { src: '/files/js/dialog-polyfill.min.js', defer: true },
                { src: '/files/js/sender.form.js', defer: true }    
            ],
        }
    },
    yandexMetrika: {
        id: '69875563',
        ignoreBots: true,
        clickmap: true,
        trackLinks: true,
        accurateTrackBounce: true,
        webvisor: true,
        defer: true
    },
    site: {
        url: 'https://ktmcranes.ru',
        name: 'Крантехмаш'
    },
    sitemap: {
        autoLastmod: true
    },
})