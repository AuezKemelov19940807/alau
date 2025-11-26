<script setup lang="ts">
const items = [
    {
        id: 1,
        number: '100+',
        title: 'Проектов Завершено',
        desc: 'Мы успешно завершили более 100 проектов для различных отраслей и бизнесов.'
    },
    {
        id: 2,
        number: '25',
        title: 'Сертифицированных Специалистов',
        desc: 'Наша команда состоит из 25 профессиональных специалистов, получивших сертификаты в области веб-разработки.'
    },
    {
        id: 3,
        number: '500+',
        title: 'Разработанных Страниц',
        desc: 'Наша команда разработала более 500 уникальных и креативных веб-страниц для наших клиентов.'
    },
    {
        id: 4,
        number: '95%',
        title: 'Мобильная Совместимость',
        desc: 'Все наши разработанные сайты обладают высокой степенью мобильной совместимости.'
    },
    {
        id: 5,
        number: '80%',
        title: 'Повторные Заказы',
        desc: 'Мы гордимся тем, что 80% наших клиентов обращаются к нам снова для разработки проектов или обновлений.'
    }
]
</script>

<template>
    <div class="container">
        <UITitle title="ПРЕИМУЩЕСТВА" class="mb-4 lg:mb-16" />
        <div class="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 lg:gap-y-8">
            <div v-for="item in items" :key="item.id"
                class="flex items-center justify-center h-full flex-col gap-y-4 lg:gap-y-5 max-w-md ">
                <span class="flex font-black text-7xl space-x-1 text-gradient-number"> {{ item.number }}
                </span>
                <h5 class="text-black font-bold text-base lg:text-2xl tracking-wide text-center flex-1"> {{ item.title
                    }} </h5>
                <p class="text-center text-sm lg:text-base"> {{ item.desc }} </p>
            </div>
        </div>

    </div>
</template>

<style scoped lang="css">
.text-gradient-number {
    display: inline-block;
    background: linear-gradient(232.4deg, #952AE9 0%, #020288 100%);
    background-size: 200%;
    background-position: center;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}
</style>