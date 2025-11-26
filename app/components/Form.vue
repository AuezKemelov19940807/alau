<script setup lang="ts">
const files = ref<File[]>([])

const handleFileChange = (event: Event) => {
    event.preventDefault()
    const target = event.target as HTMLInputElement
    const selectedFiles = target.files
    if (selectedFiles) {
        for (let i = 0; i < selectedFiles.length; i++) {
            files.value.push(selectedFiles[i])
        }
    }
}


const handleUploadButtonClick = (event: Event) => {
    event.preventDefault()
    const input = document.createElement('input')
    input.type = 'file'
    input.multiple = true // Позволить выбрать несколько файлов
    input.accept = `
    image/jpeg,
    image/png,
    image/gif,
    application/pdf,
    application/vnd.ms-excel,
    application/vnd.openxmlformats-officedocument.wordprocessingml.document,
    application/vnd.openxmlformats-officedocument.presentationml.presentation,
    application/docx`
    input.addEventListener('change', handleFileChange)
    input.click()


}



const removeFile = (index: number) => {
    files.value.splice(index, 1)
}
</script>

<template>
    <div class="bg-white py-6 lg:py-7 px-4 lg:px-12 lg:rounded-3xl">
        <h3 class="text-light-violet text-xl font-bold uppercase text-center mb-4 lg:mb-5">
            Отправить заявку
        </h3>
        <form class="flex flex-col w-full gap-y-4 lg:gap-y-5">
            <label class="w-full" for="name">
                <input
                    class="w-full border border-[#797979] rounded-[20px] px-4 lg:px-6 py-4 text-sm lg:text-base outline-none"
                    type="text" placeholder="Имя или компания">
            </label>
            <label class="w-full" for="name">
                <input
                    class="w-full border border-[#797979] rounded-[20px]  px-4 lg:px-6 py-4 text-sm lg:text-base outline-none"
                    type="email" placeholder="Эл. адрес">
            </label>
            <label class="w-full" for="name">
                <input
                    class="w-full border border-[#797979] rounded-[20px]  px-4 lg:px-6 py-4 text-sm lg:text-base outline-none"
                    type="tel" placeholder="Телефон">
            </label>
            <label class="w-full" for="name">
                <input
                    class="w-full border border-[#797979] rounded-[20px]  px-4 lg:px-6 py-4 text-sm lg:text-base outline-none"
                    type="text" placeholder="Тема заявки">
            </label>
            <label class="w-full" for="name">
                <textarea
                    class="w-full border h-[110px] border-[#797979] rounded-[20px]  px-4 lg:px-6 py-4 text-sm lg:text-base outline-none"
                    type="text" placeholder="Сообщение" />
            </label>
            <div
                class="border w-full flex-col rounded-[20px]   border-[#797979]  px-4 lg:px-6 py-4 text-sm lg:text-base flex items-center justify-between">
                <div @click="handleUploadButtonClick" v-if="files.length === 0"
                    class="flex  items-center cursor-pointer justify-between w-full ">
                    <span class="text-[#8B8B8B]">Прикрепить файл</span>
                    <span>
                        <img src="@/assets/img/file-add.svg" alt="">
                    </span>
                </div>

                <div class="w-full">
                    <ul class="w-full flex flex-col gap-y-2 sm:gap-y-4 ">
                        <li v-for="(file, index) in files" :key="index"
                            class=" text-sm flex items-center justify-between w-full  text-[#797979]">
                            <span>{{ file.name }}</span>
                            <span @click="removeFile(index)" class="cursor-pointer w-5 h-5 pt-0.5 "> <img
                                    src="@/assets/img/delete.svg" alt=""></span>
                        </li>
                    </ul>
                    <div v-if="files.length !== 0" @click="handleUploadButtonClick"
                        class="flex pt-4 cursor-pointer items-center justify-center w-full">
                        <img src="@/assets/img/plus-file.svg" alt="">
                    </div>
                </div>
            </div>
            <button class="bg-light-violet py-2.5 px-5 rounded-full cursor-pointer  border-4 border-[#C4C9F9]"
                type="button">
                <span class="text-lg font-semibold text-white">
                    Отправить
                </span>
            </button>

        </form>
    </div>

</template>

<style scoped lang="css"></style>