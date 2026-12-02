<script setup lang="ts">

    const route = useRoute()
    const baseUrl = 'https://ktmcranes.ru'

    useHead({
        link: [{ rel: 'canonical', href: `${baseUrl}${route.path}` }],
        title: 'Контакты | ПК Крантехмаш',
        meta:
            [
                { name: 'description', content: 'Контактная информация ПК Крантехмаш. Телефон, адрес, схема проезда на предприятие.' },
                { name: 'keywords', content: 'контакты крантехмаш' },
                { property: 'og:title', content: 'Контакты | ПК Крантехмаш' },
                { property: 'og:description', content: 'Контактная информация ПК Крантехмаш. Телефон, адрес, схема проезда на предприятие.' },
                { property: 'og:image', content: 'https://ktmcranes.ru/image/short/shorts-001.jpg' },
                { property: 'og:url', content: 'https://ktmcranes.ru'+`${route.path}` },
                { property: 'og:type', content: 'website' },
                { property: 'og:site_name', content: 'ПК Крантехмаш' },
                { property: 'og:locale', content: 'ru_RU' }
            ]
        })

</script>

<template>
    <main>
        <AppLayoutHeading title="Контактная информация" />
            <div class="content-page">
                <div class="contact-items">
                    <div class="contact-cell">
                        <div class="contact-header">Адрес</div>
                        <div class="contact-content">302042 г. Орёл Кромское шоссе 8</div>
                    </div>
                    <div class="contact-cell">
                        <div class="contact-header">Телефон</div>
                        <div class="contact-content"><a href="tel:+79313787378">+7 931 378 73 78</a></div>
                    </div>
                    <div class="contact-cell">
                        <div class="contact-header">Почта</div>
                        <div class="contact-content">info@ktmcranes.ru</div>
                    </div>
                    <div class="contact-cell">
                        <div class="contact-header">График работы</div>
                        <div class="contact-content">8:00 - 18:00 : Пн. – Пт., без перерыва</div>
                    </div>
                    <div class="contact-cell">
                        <div class="contact-header">Мессенджер</div>
                        <div class="contact-content"><a href="https://t.me/krantehmash" target="_blank">Telegram | @krantehmash</a></div>
                    </div>
                    <div class="contact-cell">
                        <div class="contact-header">ОГРН / ИНН</div>
                        <div class="contact-content">1195749007453, 5752082320</div>
                    </div>
                </div>

                <div class="contact-map">
                    <div class="map-header">
                        <h2>Схема проезда</h2>
                    </div>
                        <div class="map-content map-locked">
                            <iframe 
                                id="map_905865507" 
                                frameborder="0" 
                                width="100%" 
                                height="700px" 
                                src="https://makemap.2gis.ru/widget?data=eJw1Ts1Og0AQfpfxSuqywEJJemjaSDQ9lF40Nj0QdrSbLAxZVmNLeHcH0LnN9z8AOY0OdYHUoHcGe8jPA_hbh5DDE1b-yyEE0Dnq0PmZH6AmS475BzEf8954OznEy2PZmH3Z-GIrDvvyWxc7cXg7XfUu4_9ktpsNyzX2tTOdN9SyiYH7c6vxB_JQ_N8YwOcy6jZV_i06kmk962vi4aat_Dw4UishlAwSuVqHWbwOL-w2muNUGo2XAJqqO1Jvlr4BbOUhX8QyjmUWRSqSYRKAnfg5LROpUipNs0QxfidqpjSO5eFk7esV0b7P6Edlexx_AX3mZAQ" 
                                sandbox="allow-modals allow-forms allow-scripts allow-same-origin allow-popups allow-top-navigation-by-user-activation">
                            </iframe>
                        </div>
                    </div>
                </div>
            </main>
</template>