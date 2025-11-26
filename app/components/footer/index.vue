<script setup lang="ts">

import ins from '~/assets/img/ins.svg';
import tw from '~/assets/img/twitter.svg';
import facebook from '~/assets/img/facebook.svg';
import vk from '~/assets/img/vk.svg';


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


const socials = [
    { id: 2, key: "instagram", path: "https://www.instagram.com/", icon: ins },
    { id: 4, key: "twitter", path: "https://twitter.com/", icon: tw },
    { id: 1, key: "facebook", path: "https://www.facebook.com/", icon: facebook },
    { id: 3, key: "vk", path: "https://www.linkedin.com/", icon: vk },

];

</script>

<template>
    <footer class="pb-4.5 pb:mb-5">
        <div class="">
            <div class="flex flex-col gap-y-4 md:gap-y-5">
                <div class="bg-[#E7E9FD]">
                    <div class="container">
                        <div
                            class="flex justify-between flex-wrap gap-y-4 lg:gap-y-10 py-4 md:py-7.5 items-center gap-x-7 ">
                            <logo />
                            <nav>
                                <ul class="flex text-xs md:text-base flex-wrap gap-y-4 gap-x-7.5">
                                    <li v-for="item in items" :key="item.id">
                                        <NuxtLink :to="$localePath(item.path)">
                                            <span class="font-bold">
                                                {{ $t(`menu.${item.key}`) }}
                                            </span>
                                        </NuxtLink>
                                    </li>
                                </ul>
                            </nav>
                            <ul class="flex gap-x-7.5">
                                <li v-for="social in socials" :key="social.id">
                                    <a :href="social.path" target="_blank" rel="noopener noreferrer">
                                        <img :src="social.icon" :alt="social.key" />
                                    </a>
                                </li>
                            </ul>
                        </div>

                    </div>

                </div>
                <div class="container">
                    <div class="flex flex-col-reverse md:flex-row gap-y-4 md:items-center gap-x-16">
                        <p class="text-xs text-[#929292] max-w-20 ">
                            2025
                            (C) ТОО “ALAU”
                        </p>
                        <p class="max-w-54 text-sm flex items-center gap-x-3">
                            <span>
                                <img src="~/assets/img/pin.svg" alt="">
                            </span>
                            <span>
                                050000, Алматы, Казахстан
                                ул.Абая
                            </span>
                        </p>
                    </div>
                </div>

            </div>
        </div>
    </footer>
</template>

<style scoped lang="css"></style>