<script setup lang="ts">
const isOpen = useState('burgerIsOpen', () => false);
</script>

<template>
    <button @click="isOpen = !isOpen"
        class="relative z-20 lg:hidden w-8 h-5 flex flex-col justify-between outline-none ">
        <!-- линия 1 -->
        <span class="block h-[3px] w-full bg-black transition-all duration-300"
            :class="isOpen ? 'translate-y-[9px] -rotate-45' : ''"></span>

        <!-- линия 2 -->
        <span class="block h-[3px] w-full bg-black transition-all duration-300"
            :class="isOpen ? 'opacity-0' : ''"></span>

        <!-- линия 3 -->
        <span class="block h-[3px] w-full bg-black transition-all duration-300"
            :class="isOpen ? '-translate-y-[9px] rotate-45' : ''"></span>
    </button>
</template>

<style scoped lang="css"></style>