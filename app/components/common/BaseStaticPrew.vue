<script setup lang="ts">

    defineProps<{
        url:     string,
        image:   string,
        rubric:  string,
        name:    string
    }>();

</script>
<template>
    <div class="static-prew">
        <NuxtLink :to="url">
            <img :src="image" :alt="name">
            <div class="static-box">
                <div class="static-rubric">{{ rubric }}</div>
                <div class="static-name">{{ name }}</div>
            </div>
        </NuxtLink>
    </div>
</template>