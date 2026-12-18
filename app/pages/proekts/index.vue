<script setup lang="ts">

    useSeo({
        title: 'Реализованные проекты ПК Крантехмаш',
        description: 'Проекты ПК Крантехмаш: монтаж грузоподъёмного оборудования на промышленных предприятиях РФ. Примеры выполненных работ и внедрение их на производственные площадки предприятий.',
        keywords: 'проекты крантехмаш, примеры работ ктм, кейсы крантехмаш',
        ogImage: 'https://ktmcranes.ru/files/image/opengraph/proekts.jpg'
    })

    interface Item {
        url:   string
        alt:   string
        image: string
        name:  string
    }

    const items: Item [] = [
        {
            url:   '/proekts/medvedeva',
            image: '/files/proekt/orel-medvd/01.avif',
            name:  'г. Орёл, Завод им. Медведева',
            alt:   'Монтаж мостового опорного однобалочного крана на заводе им. Медведева в Орле'
        },
        {
            url:   '/proekts/moscow-vodokanal',
            image: '/files/proekt/moscow-vodokanal/01.avif',
            name:  'г. Москва, «Мосводоканал»',
            alt:   'Установка крана консольного ручного на водохранилище Мосводоканала'
        },
        {
            url:   '/proekts/tula-splav',
            image: '/files/proekt/tula-splav/01.avif',
            name:  'г. Тула, Завод НПО «СПЛАВ»',
            alt:   'Монтаж крана консольного ручного в цеху завода НПО СПЛАВ в Туле'
        },
        {
            url:   '/proekts/kulebaki-ruspolimet',
            image: '/files/proekt/kulebaki-ruspolimet/01.avif',
            name:  'г. Кулебаки, «Русполимет»',
            alt:   'Монтаж крана козлового на предприятии Русполимет в Кулебаке'
        },
        {
            url:   '/proekts/baskunchak-russol',
            image: '/files/proekt/baskunchak-russol/01.avif',
            name:  'п. Нижний Баскунчак, «Руссоль»',
            alt:  'Монтаж мостового опорного однобалочного крана на предприятии Руссоль в Нижнем Баскунчаке'
        },
        {
            url:   '/proekts/volgograd-prom-1',
            image: '/files/proekt/volgograd-prom-1/01.avif',
            name:  'г. Волгоград, Промышленное предприятие',
            alt:   'Установка крана опорного мостового двухбалочного в новом цеху Волгограда'
        },
        {
            url:   '/proekts/volgograd-prom-2',
            image: '/files/proekt/volgograd-prom-2/01.avif',
            name:  'г. Волгоград, Промышленное предприятие',
            alt:   'Ввод в эксплуатацию крана мостового опорного однобалочного в Волгограде'
        },
        {
            url:   '/proekts/volgograd-prom-3',
            image: '/files/proekt/volgograd-prom-3/01.avif',
            name:  'г. Волгоград, Промышленное предприятие',
            alt:   'Монтаж мостового опорного однобалочного крана в промышленном цехе'
        }
    ]

</script>
<template>
    <main>
        <div class="proekt-wrap">
            <div class="proekt-heading">
                <LayoutFigureBlack />
                <h2>Реализованные проекты</h2>
            </div>
            <div class="grid-4">
                <AppProektItem
                    v-for="item in items" :key="item.url" v-bind="item"
                />
            </div>
        </div>
    </main>
</template>