export default defineNuxtPlugin(() => {
    
    const route = useRoute()

    useHead(() => ({
        link: [{ rel: 'canonical', href: `https://ktmcranes.ru${route.path}` }]
    }))

})