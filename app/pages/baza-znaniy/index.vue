<script setup lang="ts">

    const route = useRoute()
    const baseUrl = 'https://ktmcranes.ru'

    useHead({
        link: [{ rel: 'canonical', href: `${baseUrl}${route.path}` }],
        title: 'База знаний',
        meta:
            [
                { name: 'description', content: 'База знаний: полезные статьи о выборе, расчёте и эксплуатации грузоподъёмных кранов. Сравнение характеристик и помощь в подборе оборудования для производства.'},
                { property: 'og:title', content: 'ПК «Крантехмаш»' },
                { property: 'og:description', content: 'База знаний: полезные статьи о выборе, расчёте и эксплуатации грузоподъёмных кранов. Сравнение характеристик и помощь в подборе оборудования для производства.' },
                { property: 'og:image', content: 'https://ktmcranes.ru/image/short/shorts-001.jpg' },
                { property: 'og:url', content: 'https://ktmcranes.ru'+`${route.path}` },
                { property: 'og:type', content: 'website' },
                { property: 'og:site_name', content: 'ПК «Крантехмаш»' },
                { property: 'og:locale', content: 'ru_RU' }
            ]
        })

</script>
<template>
    <main>
        <AppLayoutHeading 
            title="База знаний"
        />
        <CommonBaseStaticAll />
    </main>
</template>