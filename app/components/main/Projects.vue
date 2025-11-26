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
        title: 'Fitness Tracker',
        desc: 'Разработка интерфейса для iOS приложения по отслеживанию тренировок'
    },
    {
        id: 2,
        image: img2,
        title: 'Travel Planner',
        desc: 'Создание дизайн-концепта мобильного приложения для планирования поездок'
    },
    {
        id: 3,
        image: img3,
        title: 'E-Commerce App',
        desc: 'Дизайн интерфейса онлайн-магазина для Android и iOS'
    },
    {
        id: 4,
        image: img4,
        title: 'Recipe Book',
        desc: 'Разработка визуального оформления приложения для кулинарных рецептов'
    },
    {
        id: 5,
        image: img5,
        title: 'Music Player',
        desc: 'Создание современного дизайна музыкального плеера для мобильных устройств'
    },
    {
        id: 6,
        image: img6,
        title: 'Photo Editor',
        desc: 'Интерфейс для приложения по обработке фотографий с продуманной UX'
    },
    {
        id: 7,
        image: img7,
        title: 'Meditation App',
        desc: 'Разработка дизайна спокойного и приятного интерфейса для медитаций'
    },
    {
        id: 8,
        image: img8,
        title: 'Weather Forecast',
        desc: 'Создание визуально понятного дизайна приложения прогноза погоды'
    },
    {
        id: 9,
        image: img1,
        title: 'Language Learning',
        desc: 'Интерфейс приложения для изучения иностранных языков с геймификацией'
    }
]


const activeId = ref<number | null>(null)

</script>

<template>
    <div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3">
            <div v-for="item in items" :key="item.id">
                <div class="relative h-full min-h-[200px] pb-[42%] cursor-pointer group  "
                    @click="activeId = activeId === item.id ? null : item.id">
                    <div class="absolute top-0 left-0 w-full h-full ">
                        <img class="w-full h-full left-0 top-0 object-cover " :src="item.image" alt="" />
                    </div>
                    <div class="absolute w-full h-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                        style="background: linear-gradient(105.93deg, rgba(136, 147, 243, 0.8) 14.31%, rgba(48, 23, 69, 0.8) 88.63%);"
                        :class="{ 'opacity-100': activeId === item.id }">
                        <div
                            class="absolute left-1/2 top-1/2 flex flex-col items-center justify-center  -translate-x-1/2  -translate-y-1/2 ">
                            <span class="text-center md:text-2xl font-bold text-white mb-2 md:mb-5">
                                {{ item.title }}
                            </span>
                            <span class="text-center text-sm md:text-lg text-white">
                                {{ item.desc }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <UIBtn class="flex items-center justify-center mt-7.5 sm:mt-10" />
    </div>
</template>

<style scoped lang="css"></style>