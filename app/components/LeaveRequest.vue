<script setup lang="ts">
const { open } = useModal()
</script>

<template>
    <button
        class="bg-light-violet py-2.5 px-5 rounded-full cursor-pointer  border-4 border-[#C4C9F9]  hidden xl:block  "
        @click="open">
        <span class="text-sm font-extrabold text-white">
            {{ $t('request') }}
        </span>
    </button>
    <span class="hidden  lg:block xl:hidden" @click="open">
        <img src="~/assets/img/request.svg" alt="Request Icon">
    </span>
</template>

<style scoped lang="css"></style>