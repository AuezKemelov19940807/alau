<script setup lang="ts">
const localePath = useLocalePath()



</script>

<template>
    <NuxtLink :to="localePath('/')" class="relative z-20">
        <img class="max-w-[81px] lg:w-full" src="~/assets/img/logo.svg" alt="">
    </NuxtLink>
</template>

<style scoped lang="css"></style>