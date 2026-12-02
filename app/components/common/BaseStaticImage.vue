<script setup lang="ts">

    defineProps<{
        src: string,
        alt: string
    }>();
 
</script>
<template>
    <div class="base-image">
        <img :src="src" :alt="alt">
    </div>
</template>