interface SeoOptions {
    title:       string
    description: string
    keywords?:   string
    ogTitle?:    string
    ogImage:     string
    ogUrl?:      string
    ogType?:     'website' | 'article'
}

export const useSeo = ({
    title, description, keywords, ogTitle, ogImage, ogUrl, ogType = 'website' }: SeoOptions) => {
    const siteUrl = 'https://ktmcranes.ru'
    const route = useRoute()

    useSeoMeta({
        title,
        description,
        ogTitle: ogTitle ?? title,
        ogDescription: description,
        ogImage,
        ogUrl: ogUrl ?? `${siteUrl}${route.path}`,
        ogType,
        ogSiteName: 'ПК Крантехмаш',
        ogLocale: 'ru_RU',
        ogImageWidth: '1200',
        ogImageHeight: '630'
    })

    if (keywords) {
        useHead({
            meta: [{ name: 'keywords', content: keywords}]
        })
    }
}
