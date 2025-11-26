<script setup lang="ts">
import { onClickOutside } from '@vueuse/core'
const { locale, locales, setLocale } = useI18n()

const toggle = ref(false)

const langDropdown = ref<HTMLElement | null>(null)

const toggleLang = () => {
    toggle.value = !toggle.value
}

onClickOutside(langDropdown, () => {
    toggle.value = false
})



const activeLocale = computed<any>(() =>
    locales.value.find(l => l.code === locale.value)
)

const otherLocales = computed(() =>
    locales.value.filter(l => l.code !== locale.value)
)

</script>


<template>
    <div class="relative text-lg hidden lg:block ">
        <div class="flex items-center gap-x-1.5 cursor-pointer" @click="toggleLang" ref="langDropdown">
            <span
                class="font-semibold relative before:absolute pl-5 before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-2.5 before:h-2.5 before:bg-light-violet before:rounded-full ">
                {{
                    activeLocale.name }}
            </span>
            <span class="transition-all duration-300 ease-in-out" :class="{ 'rotate-180  ': toggle }">
                <img src="~/assets/img/arrow-lang.svg" alt="Arrow">
            </span>
        </div>
        <Transition name="slide-fade">
            <div class="absolute pt-2.5 flex flex-col w-fit h-full left-1/2 -translate-x-1/2" v-if="toggle">
                <ul class="bg-white shadow-2xl py-3 flex flex-col gap-y-4 px-6 rounded-2xl">
                    <li v-for="item in otherLocales" :key="item.code" class="">
                        <span
                            class="cursor-pointer text-[#959595] relative before:absolute pl-5 before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-2.5 before:h-2.5 before:bg-light-violet before:rounded-full "
                            @click="setLocale(item.code)"> {{ item.name
                            }}</span>
                    </li>
                </ul>
            </div>
        </Transition>
    </div>
</template>

<style scoped lang="css">
.slide-fade-enter-active {
    transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
    transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
    transform: translateY(20px);
    opacity: 0;
}
</style>