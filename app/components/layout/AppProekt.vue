<template>
    <div class="proekt-wrap">
        <div class="proekt-heading">
            <LayoutFigureBlack />
                <h2>Реализованные проекты</h2>
            </div>
        <div class="grid-4">
            <AppProektItem 
                url="/proekts/medvedeva"
                image="/files/proekt/orel-medvd/01.avif"
                name="г.Орёл, Завод им.Медведева"
                alt="Монтаж мостового опорного однобалочного крана на заводе им. Медведева в Орле"
            />
            <AppProektItem 
                url="/proekts/baskunchak-russol"
                image="/files/proekt/baskunchak-russol/01.avif"
                name="г.н.Баскунчак, «Руссоль»"
                alt="Монтаж мостового опорного однобалочного крана на предприятии Руссоль в Нижним Баскунчаке"
            />
            <AppProektItem 
                url="/proekts/kulebaki-ruspolimet"
                image="/files/proekt/kulebaki-ruspolimet/01.avif"
                name="г.Кулебаки, «Русполимет»"
                alt="Монтаж крана козлового на предприятии Русполимет в Кулебаке"
            />
            <AppProektItem 
                url="/proekts/moscow-vodokanal"
                image="/files/proekt/moscow-vodokanal/01.avif"
                name="г.Москва, «Мосводоканал»"
                alt="Установка крана консольного ручного на водохранилище Мосводоканала"
            />
        </div>
        <div class="proekt-footer">
            <NuxtLink to="/proekts">Смотреть еще</NuxtLink>
        </div>
    </div>
</template>