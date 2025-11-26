<script setup lang="ts">
import icon1 from '@/assets/img/what-we-do-1.svg'
import icon2 from '@/assets/img/what-we-do-2.svg'
import icon3 from '@/assets/img/what-we-do-3.svg'
import icon4 from '@/assets/img/what-we-do-4.svg'
import icon5 from '@/assets/img/what-we-do-5.svg'
import icon6 from '@/assets/img/what-we-do-6.svg'

const items = [
    {
        id: 1,
        icon: icon1,
        title: 'Web Разработка',
        desc: 'Создаём расширяемую архитектуру, пишем чистый и стабильный код. Интегрируемся с технологиями заказчика.'
    },
    {
        id: 2,
        icon: icon2,
        title: 'UX/UI Дизайн',
        desc: 'Создаём расширяемую архитектуру, пишем чистый и стабильный код. Интегрируемся с технологиями заказчика.'
    },
    {
        id: 3,
        icon: icon3,
        title: 'Приложения',
        desc: 'Создаём расширяемую архитектуру, пишем чистый и стабильный код. Интегрируемся с технологиями заказчика.'
    },
    {
        id: 4,
        icon: icon4,
        title: 'Web Прототипы',
        desc: 'Создаём расширяемую архитектуру, пишем чистый и стабильный код. Интегрируемся с технологиями заказчика.'
    },
    {
        id: 5,
        icon: icon5,
        title: 'Маркетплейсы',
        desc: 'Создаём расширяемую архитектуру, пишем чистый и стабильный код. Интегрируемся с технологиями заказчика.'
    },
    {
        id: 6,
        icon: icon6,
        title: 'CRM Системы',
        desc: 'Создаём расширяемую архитектуру, пишем чистый и стабильный код. Интегрируемся с технологиями заказчика.'
    }
]
</script>

<template>
    <div>
        <div class="container">
            <div class="flex flex-col xl:flex-row gap-x-18 mb-10">
                <UITitle title="ЧЕМ МЫ ЗАНИМАЕМСЯ?" class="mb-4 xl:mb-16" />
                <p class="lg:text-light-violet lg:font-semibold text-sm lg:text-lg max-w-2xl ">Прорабатываем
                    пользовательские
                    сценарии,
                    проектируем
                    логику
                    приложения,
                    скечируем основные экраны.
                </p>
            </div>
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6 lg:gap-y-10 ">
                <div v-for="item in items" :key="item.id" class="flex gap-x-4 md:gap-x-8 md:max-w-96">
                    <div class="max-w-10 md:max-w-16 max-h-10 md:max-h-16">
                        <img class="min-w-10 md:min-w-16 min-h-10 md:min-h-16" :src="item.icon" alt="Icon">
                    </div>
                    <div>
                        <h6 class="text-black font-bold md:text-2xl mb-2 md:mb-5">{{ item.title }}</h6>
                        <p class="text-black text-sm md:text-base"> {{ item.desc }} </p>
                    </div>
                </div>
            </div>

        </div>
    </div>
</template>

<style scoped lang="css"></style>