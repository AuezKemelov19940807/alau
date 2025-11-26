<script setup lang="ts">
import icon1 from '@/assets/img/brand.svg'

const items = [
    {
        id: 1,
        icon: icon1
    },
    {
        id: 2,
        icon: icon1
    },
    {
        id: 3,
        icon: icon1
    },
    {
        id: 4,
        icon: icon1
    },
    {
        id: 5,
        icon: icon1
    },
    {
        id: 6,
        icon: icon1
    },
    {
        id: 7,
        icon: icon1
    },
    {
        id: 8,
        icon: icon1
    },
    {
        id: 9,
        icon: icon1
    },
    {
        id: 10,
        icon: icon1
    }
]

</script>

<template>
    <div class="bg-gray-100 py-4 md:py-10 lg:py-16">
        <div class="container">
            <div class="grid w-full place-items-center grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-y-4 md:gap-y-11">
                <div v-for="item in items" :key="item.id">
                    <img class="svg-icon" :src="item.icon" alt="">
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang="css">
.svg-icon {
    filter: brightness(0) saturate(100%) invert(0%) sepia(3%) saturate(4%) hue-rotate(351deg) brightness(104%) contrast(101%);
    transition: all .3s ease;
    cursor: pointer;
}

.svg-icon:hover {
    filter: invert(63%) sepia(12%) saturate(2479%) hue-rotate(205deg) brightness(95%) contrast(97%);
    transition: all .3s ease;
}
</style>