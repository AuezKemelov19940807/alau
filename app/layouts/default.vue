<script setup lang="ts">
import { useElementSize } from '@vueuse/core'
const headerRef = ref<HTMLElement | null>(null)
const { height: headerHeight } = useElementSize(headerRef)
</script>

<template>
    <div class="h-full flex flex-col">
        <Header ref="headerRef" />

        <main class="flex-1">
            <slot />
        </main>
        <Footer />
        <Modal />
    </div>
</template>

<style scoped lang="css"></style>