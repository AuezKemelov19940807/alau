<script setup lang="ts">
const props = defineProps<{
    title: string;
}>()


</script>

<template>
    <h2
        class="text-2xl lg:text-4xl xl:text-5xl font-black text-black pb-4 lg:pb-5 relative before:bottom-0 before:rounded-full  before:absolute before:w-[60px] before:h-2 before:bg-light-violet   ">
        {{ title }}
    </h2>
</template>

<style scoped lang="css"></style>