<script setup lang="ts">

    useSeo({
        title: 'Кран консольный ручной — проект для «НПО Сплав» | КТМ',
        description: 'Реализованный проект консольного ручного крана грузоподъёмностью до 0,5 тонн для предприятия «НПО Сплав имени А.Н. Ганичева» в городе Тула',
        keywords: 'нпо сплав, проекты крантехмаш, консольный ручной кран',
        ogImage: 'https://ktmcranes.ru/files/proekt/tula-splav/02.avif'
    })

</script>
<template>
    <main>
        <div class="proekt-wrap">
            <div class="proekt-inner">
                <h1>НПО Сплав имени А.Н. Ганичева</h1>
                <div class="proekt-tech">
                    <ul>
                        <li><span>Тип изделия</span>кран консольный ручной</li>
                        <li><span>Грузоподъёмность</span>до 0,5 тонн</li>
                        <li><span>Срок изготовления</span>15 рабочих дней</li>
                        <li><span>Локация заказчика</span>город Тула</li>
                    </ul>
                </div>
                <div class="proekt-content">
                    <p>Для НПО «Сплав» имени А. Н. Ганичева был разработан электрический консольный кран грузоподъёмностью до 0,5 тонны. Благодаря отлаженному производственному процессу срок изготовления оборудования составил 15 рабочих дней. После доставки на предприятие были выполнены монтажные и пусконаладочные работы с проверкой всех рабочих режимов крана. По завершении испытаний оборудование было принято заказчиком вместе с комплектом необходимой эксплуатационной и технической документации.</p>
                </div>
            </div>
            <div class="proekt-gallery">
                <GalleryItem
                    srcset="/files/proekt/tula-splav/02.avif"
                    src="/files/proekt/tula-splav/02.avif"
                    alt="Монтаж консольного ручного крана"
                />
                <GalleryItem
                    srcset="/files/proekt/tula-splav/03.avif"
                    src="/files/proekt/tula-splav/03.avif"
                    alt="Монтаж консольного ручного крана"
                />
                <GalleryItem
                    srcset="/files/proekt/tula-splav/04.avif"
                    src="/files/proekt/tula-splav/04.avif"
                    alt="Монтаж консольного ручного крана"
                />
                <GalleryItem
                    srcset="/files/proekt/tula-splav/05.avif"
                    src="/files/proekt/tula-splav/05.avif"
                    alt="Монтаж консольного ручного крана"
                />
                <GalleryItem
                    srcset="/files/proekt/tula-splav/06.avif"
                    src="/files/proekt/tula-splav/06.avif"
                    alt="Тестовый запуск консольного ручного крана"
                />
                <div class="link-back">
                    <NuxtLink to="/produce/konsole-mech">Производство консольных ручных кранов</NuxtLink>
                </div>
                <div class="link-back">
                    <NuxtLink to="/proekts">&larr; Вернуться в проекты</NuxtLink>
                </div>
            </div>
        </div>
    </main>
</template>