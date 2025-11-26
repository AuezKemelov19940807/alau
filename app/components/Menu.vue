<script setup lang="ts">
const items = [
    { id: 1, key: "home", path: "/" },
    { id: 2, key: "about", path: "/about" },
    { id: 3, key: "services", path: "/services" },
    { id: 4, key: "portfolio", path: "/portfolio" },
    { id: 5, key: "blog", path: "/blog" },
    { id: 6, key: "vacancies", path: "/vacancies" },
    { id: 7, key: "recommendations", path: "/recommendations" },
    { id: 8, key: "contacts", path: "/contacts" }
];

const isOpen = useState('burgerIsOpen', () => false);
const { open, show } = useModal()

watch(() => show.value, (val) => {
    if (val) isOpen.value = false
})

const { locale, locales, setLocale } = useI18n()

const otherLocales = computed(() =>
    locales.value.filter(l => l.code !== locale.value)
)

</script>

<template>
    <nav class="bg-menu lg:block  z-10 bg-white pt-16 lg:pt-0 -top-full left-0 transition-all lg:transition-none duration-300 w-full lg:w-fit h-fit   lg:px-0 lg:bg-transparent fixed lg:relative"
        :class="isOpen ? 'top-0' : '-top-full'">
        <ul class=" flex flex-col lg:flex-row gap-x-4 xl:gap-x-7">
            <li class="border-b border-[#E0E0E0] lg:border-none first:pt-0 py-4 lg:py-0 " v-for="item in items"
                :key="item.id">
                <NuxtLink :to="$localePath(item.path)">
                    <span class="font-bold px-4 lg:px-0 ">
                        {{ $t(`menu.${item.key}`) }}
                    </span>
                </NuxtLink>
            </li>
        </ul>

        <div class="flex flex-col gap-y-4 items-center justify-center py-4 lg:hidden">
            <button type="button"
                class="bg-light-violet py-2.5 px-5 rounded-full cursor-pointer  border-4 border-[#C4C9F9]"
                @click="open">
                <span class="text-sm font-extrabold text-white">
                    {{ $t('request') }}
                </span>
            </button>
            <ul class="flex gap-x-6 ">
                <li v-for="item in otherLocales" :key="item.code" class="">
                    <span
                        class="cursor-pointer text-[#959595] text-sm relative before:absolute pl-4.5 before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-2.5 before:h-2.5 before:bg-light-violet before:rounded-full "
                        @click="setLocale(item.code)"> {{ item.name
                        }}</span>
                </li>
            </ul>
        </div>
    </nav>
</template>

<style scoped lang="css">
@media(max-width: 1024px) {
    .bg-menu::before {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 56px;
        background: #fff;
        z-index: 30;
    }
}
</style>