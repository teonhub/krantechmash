<script setup lang="ts">

    const pages = [
        {
            url: '/baza-znaniy/vybor-krana',
            image: '/files/image/baza-znaniy/vybor-krana.jpg',
            rubric: 'Выбор оборудования',
            name: 'Какой грузоподъемный кран выбрать для цеха'
        },
        {
            url: '/baza-znaniy/konsolnyj-kran-na-kolonne',
            image: '/files/image/baza-znaniy/konsolnyj-kran-na-kolonne.jpg',
            rubric: 'Выбор оборудования',
            name: 'Консольный кран на колонне с ручным или механическим поворотом консоли'
        },
        {
            url: '/baza-znaniy/raschet-konsolnogo-krana',
            image: '/files/image/baza-znaniy/raschet-konsolnogo-krana.jpg',
            rubric: 'Выбор оборудования',
            name: 'Как рассчитать параметры консольного крана'
        },
        {
            url: '/baza-znaniy/odnobalochnyj-ili-dvuhbalochnyj-kran',
            image: '/files/image/baza-znaniy/odnobalochnyj-ili-dvuhbalochnyj-kran.jpg',
            rubric: 'Выбор оборудования',
            name: 'Однобалочный или двухбалочный кран: сравнение по грузоподъемности, пролету и...'
        },
        {
            url: '/baza-znaniy/rasschitat-gruzopodemnost-krana',
            image: '/files/image/baza-znaniy/rasschitat-gruzopodemnost-krana.jpg',
            rubric: 'Выбор оборудования',
            name: 'Как рассчитать параметры грузоподъемного крана'
        },
        {
            url: '/baza-znaniy/kogda-vybrat-dvuhbalochnyj-kran',
            image: '/files/image/baza-znaniy/kogda-vybrat-dvuhbalochnyj-kran.jpg',
            rubric: 'Выбор оборудования',
            name: 'Когда выгоднее двухбалочный опорный кран, а когда хватит однобалочного'
        }
    ]

</script>
<template>
    <div class="base-static">
        <div class="grid-4">
            <CommonBaseStaticPrew
                v-for="page in pages"
                v-bind="page"
                :key="page.url"
            />
        </div>
    </div>
</template>