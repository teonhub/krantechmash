<script setup lang="ts">

    import { computed } from 'vue'
    import { useProduceStoreBP } from '~/stores/products-bp'

    interface Props { limit?: number }

    const props = withDefaults(defineProps<Props>(), { limit: undefined})
    const store = useProduceStoreBP()
    const items = computed(() => {
        return props.limit ? store.balki.slice(0, props.limit) : store.balki
    })

</script>

<template>
    <div v-for="item in items" :key="item.id" class="engin-wrap">
        <NuxtLink :to="`/produce/balki-podvesnye/${item.url}`">
            <picture>
                <source :srcset="`/image/engineering/${item.image_a.replace('.jpg', '.avif')}`" type="image/avif" />
                <source :srcset="`/image/engineering/${item.image_a}`" type="image/jpeg" />
                <img :src="`/image/engineering/${item.image_a}`" :alt="item.name" loading="lazy" />
            </picture>
            <div class="engin-name">{{ item.name }}</div>
            <div class="engin-price">До {{ item.load }} т.</div>
            <div class="engin-price">Пролет {{ item.length }} м.</div>
            <div class="engin-more">
                <div>Подробнее</div>
                <div class="arrow-right">
                    <svg width="16" height="16" viewBox="0 0 22 22" fill="none" aria-hidden="true" focusable="false">
                        <path d="M20.3319 10.4129H0" stroke="#ffffff" stroke-width="2" />
                        <path d="M10.4335 20.3071L20.3341 10.4061L10.6355 0.707092" stroke="#ffffff" stroke-width="2" />
                    </svg>
                </div>
            </div>
        </NuxtLink>
    </div>
</template>
