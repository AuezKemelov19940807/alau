<script setup lang="ts">
const { open } = useModal()
</script>

<template>
    <div class="pt-14 pb-10 lg:h-screen relative z-20">
        <div class="-z-10 left-0 top-0 w-full h-full object-cover  absolute ">
            <img class="w-full h-full" src="~/assets/img/rectangle.png" alt="">
        </div>
        <div class="container h-full ">
            <div class="flex flex-col-reverse lg:flex-row justify-between w-full h-full items-center ">
                <div class="lg:max-w-lg">
                    <h1 class="font-black  flex flex-col mb-4">
                        <span class="text-light-violet text-center lg:text-left text-2xl lg:text-4xl">МЫ</span>
                        <span class="text-black text-4xl text-center lg:text-left lg:text-6xl  ">
                            КРЕАТИВНЫЕ
                        </span>
                    </h1>
                    <p class="text-black text-center lg:text-left text-sm lg:text-base mb-10">
                        Сайт рыбатекст поможет дизайнеру, верстальщику, вебмастеру сгенерировать несколько абзацев более
                        менее
                        осмысленного текста рыбы на русском языке
                    </p>
                    <div class="flex items-center lg:items-start justify-center lg:justify-start">
                        <button
                            class="btn-gradient  py-4 px-7.5 lg:px-8 rounded-full border-4 border-[#C4C9F9] cursor-pointer"
                            @click="open">
                            <span class="text-lg font-semibold text-white">
                                Связаться с нами
                            </span>
                        </button>
                    </div>

                </div>
                <div>
                    <div class="ellipse">
                        <img src="~/assets/img/banner.png" alt="">
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang="css">
.ellipse {
    position: relative;
}


@media (min-width: 1280px) {
    .ellipse::before {
        content: '';
        background: url('~/assets/img/ellipse.png');
        z-index: 10;
        position: absolute;
        width: 608px;
        height: 608px;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
    }
}
</style>