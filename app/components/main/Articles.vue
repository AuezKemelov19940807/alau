<script setup lang="ts">
import img1 from '@/assets/img/project-1.png'
import img2 from '@/assets/img/project-2.png'
import img3 from '@/assets/img/project-3.png'
import img4 from '@/assets/img/project-4.png'
import img5 from '@/assets/img/project-5.png'
import img6 from '@/assets/img/project-6.png'
import img7 from '@/assets/img/project-7.png'
import img8 from '@/assets/img/project-8.png'

const items = [
    {
        id: 1,
        image: img1,

        desc: 'Разработка интерфейса для iOS приложения по отслеживанию тренировок'
    },
    {
        id: 2,
        image: img2,

        desc: 'Создание дизайн-концепта мобильного приложения для планирования поездок'
    },
    {
        id: 3,
        image: img3,

        desc: 'Дизайн интерфейса онлайн-магазина для Android и iOS'
    },
    {
        id: 4,
        image: img4,

        desc: 'Разработка визуального оформления приложения для кулинарных рецептов'
    },
    {
        id: 5,
        image: img5,

        desc: 'Создание современного дизайна музыкального плеера для мобильных устройств'
    },
    {
        id: 6,
        image: img6,

        desc: 'Интерфейс для приложения по обработке фотографий с продуманной UX'
    },

]

</script>

<template>
    <div>
        <div class="container">
            <UITitle title="СТАТЬИ" class="mb-4 md:mb-7.5" />
            <div>
                <div
                    class="grid sm:grid-cols-2 md:grid-cols-3 gap-x-4 lg:gap-x-6 2xl:gap-x-12 gap-y-4 md:gap-y-10 lg:gap-y-12.5">
                    <div v-for="item in items" :key="item.id" class="relative pb-[19%] rounded-lg overflow-hidden">
                        <div class="absolute top-0 left-0 bg-[#000] opacity-90 w-full h-full">
                            <img class=" absolute -z-10  left-0 top-0 w-full h-full object-cover" :src="item.image"
                                alt="" />
                        </div>
                        <p class="text-white font-bold text-base lg:text-2xl py-5 relative z-20 px-4 md:px-8">
                            {{ item.desc }}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang="css"></style>