<script setup lang="ts">

    const route = useRoute()
    const baseUrl = 'https://ktmcranes.ru'

    useHead({
        link: [{ rel: 'canonical', href: `${baseUrl}${route.path}` }],
        title: 'Концевые балки к подвесному крану | ПК «Крантехмаш»',
        meta:
            [
                { name: 'description', content: 'Концевые балки для подвесных кранов: грузоподъёмность до 10 тонн, монтаж на вашем объекте. Сертифицированная продукция. Гарантия и обслуживание. Собственное конструкторское бюро и производство. Отправьте запрос и получить полный расчёт и консультацию.'},
                { name: 'keywords', content: 'балки для подвесного, кран-балки, концевые тележки, тележки для подвесного' },
                { property: 'og:title', content: 'Концевые балки к подвесному крану' },
                { property: 'og:description', content: 'Концевые балки для подвесных кранов: грузоподъёмность до 10 тонн, монтаж на вашем объекте. Сертифицированная продукция. Гарантия и обслуживание. Собственное конструкторское бюро и производство. Отправьте запрос и получить полный расчёт и консультацию.' },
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
        <AppLayoutHeading title="Концевые балки к подвесному крану" />
            <div class="engineering">
                <div class="grid-4">
                    <CommonProducts />
                </div>
            </div>
        <LayoutAppShorts />
    </main>
</template>