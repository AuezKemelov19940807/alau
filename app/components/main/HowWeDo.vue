<script setup lang="ts">
import img1 from '@/assets/img/project-1.png'
import img2 from '@/assets/img/project-2.png'
import img3 from '@/assets/img/project-3.png'
import img4 from '@/assets/img/project-4.png'
import img5 from '@/assets/img/project-5.png'
import img6 from '@/assets/img/project-6.png'
import img7 from '@/assets/img/project-7.png'
import img8 from '@/assets/img/project-8.png'
import { useDebounceFn } from '@vueuse/core'

const items = [
    {
        id: 1,
        title: 'Исследование',
        desc: 'Мы изучаем рынок, аудиторию и задачу проекта, чтобы заложить точное понимание цели и будущего продукта.',
        image: img1
    },
    {
        id: 2,
        title: 'Планирование',
        desc: 'Определяем приоритеты, формируем дорожную карту и разрабатываем стратегию реализации проекта.',
        image: img2
    },
    {
        id: 3,
        title: 'Прототипирование',
        desc: 'Создаём прототип интерфейса, тестируем пользовательские сценарии и формируем основу будущего дизайна.',
        image: img3
    },
    {
        id: 4,
        title: 'Дизайн',
        desc: 'Разрабатываем UI/UX-решения, визуальный стиль и интерфейсы, которые делают продукт удобным и современным.',
        image: img4
    },
    {
        id: 5,
        title: 'Разработка',
        desc: 'Пишем чистый, оптимизированный код и внедряем функционал, опираясь на лучшие практики.',
        image: img5
    },
    {
        id: 6,
        title: 'Тестирование',
        desc: 'Проверяем стабильность, устраняем ошибки и гарантируем качественную работу всех функций.',
        image: img6
    },
    {
        id: 7,
        title: 'Запуск проекта',
        desc: 'Настраиваем окружение, подготавливаем продукт к релизу и обеспечиваем плавный запуск.',
        image: img7
    },
    {
        id: 8,
        title: 'Поддержка и рост',
        desc: 'Анализируем результаты, улучшаем продукт и помогаем ему развиваться с учётом новых потребностей.',
        image: img8
    }
]



const containerRef = ref<any>(null)

const swiper = useSwiper(containerRef)


const activeIndex = ref<number>(1)

const swiperItems = items.length


const realIndex = ref(0)

onMounted(() => {
    const instance = containerRef.value?.swiper
    if (!instance) return

    realIndex.value = instance.realIndex

    instance.on('slideChange', () => {
        realIndex.value = instance.realIndex
    })
})


const activeId = ref<number | null>(null)

</script>

<template>
    <div>
        <div class="container">
            <div class="flex flex-col lg:flex-row justify-between mb-6 md:mb-7.5">
                <UITitle title="КАК МЫ ЭТО ДЕЛАЕМ?" class="mb-4 lg:mb-10" />
                <div
                    class="bg-light-violet px-6 md:px-10 py-4 rounded-3xl rounded-br-none w-full  max-w-[550px] shadow-custom">
                    <p class="text-white max-w-[470px] text-sm md:text-base lg:text-lg">
                        Создание качественного продукта - очень кропотливая работа но вы не ошибетесь, если закажете
                        работу у нас 🇰🇿
                    </p>
                </div>
            </div>

            <div>
                <ClientOnly>
                    <swiper-container ref="containerRef" :slides-per-view="3" :breakpoints="{
                        0: { slidesPerView: 1.2, spaceBetween: 16 },
                        550: { slidesPerView: 2, spaceBetween: 20 },
                        850: { slidesPerView: 2.5, spaceBetween: 40 },
                        1024: { slidesPerView: 3, spaceBetween: 60 },
                        1470: { slidesPerView: 3, spaceBetween: 80 },
                    }">
                        <swiper-slide v-for="(item, idx) in items" :key="idx" class="h-auto">
                            <div class="group rounded-lg relative border-light-violet border h-full min-h-[200px] overflow-hidden px-4 py-4 md:py-6 md:px-7 flex flex-col gap-y-2 md:gap-y-4 "
                                @click="activeId = activeId === idx ? null : idx">

                                <div
                                    class="absolute  -z-10 bg-linear-to-br from-light-violet/80 to-dark-violet/80 left-0 top-0 w-full h-full opacity-0 group-hover:opacity-100 transition-all duration-300">
                                </div>

                                <div class=" absolute top-0 left-0  -z-20 opacity-0  transition-all duration-300  group-hover:opacity-100 w-full h-full"
                                    :class="{ 'opacity-100': activeId === idx }">
                                    <img class="w-full h-full object-cover" :src="item.image" alt="">
                                </div>
                                <span class="text-light-violet text-lg font-bold group-hover:text-white relative z-50 "
                                    :class="{ 'text-white': activeId === idx }">
                                    {{ String(idx
                                        + 1).padStart(2, '0')
                                    }}</span>
                                <h5 class="text-xl md:text-2xl font-bold text-[#370A5D] group-hover:text-white"
                                    :class="{ 'text-white': activeId === idx }"> {{
                                        item.title }}
                                </h5>
                                <p class="text-black text-sm md:text-base group-hover:text-white"
                                    :class="{ 'text-white': activeId === idx }"> {{ item.desc }} </p>
                            </div>
                        </swiper-slide>
                    </swiper-container>
                    <!-- кастомный прогрессбар -->
                    <!-- <div class="mt-6 h-2 w-full bg-light-violet/20 rounded">
                        <div ref="progressBar" class="h-full bg-light-violet rounded transition-all duration-300"
                            :style="{ width: `${((activeIndex) / swiperItems) * 100}%` }">
                        </div>
                    </div> -->
                </ClientOnly>
                <!-- {{ realIndex }} -->
            </div>
        </div>
    </div>

</template>

<style lang="css" scoped>
.shadow-custom {
    box-shadow: 0px 14px 17px 0px #7E66E06E;
}

.bg {
    background: linear-gradient(105.93deg, rgba(136, 147, 243, 0.8) 14.31%, rgba(48, 23, 69, 0.8) 88.63%);
}
</style>
