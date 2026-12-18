<script setup lang="ts">

    useSeo({
        title: 'Контакты | ПК Крантехмаш',
        description: 'Контактная информация ПК Крантехмаш. Телефон, адрес, график работы, схема проезда на предприятие.',
        keywords: 'контакты крантехмаш, телефон крантехмаш, контакты ктм',
        ogImage: 'https://ktmcranes.ru/files/image/opengraph/main.jpg'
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
                        <div class="contact-content"><a href="tel:+79313787378" target="_blank" rel="noopener noreferrer">+7 931 378 73 78</a></div>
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
                        <div class="contact-content"><a href="https://t.me/krantehmash" target="_blank" rel="noopener noreferrer">Telegram | @krantehmash</a></div>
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