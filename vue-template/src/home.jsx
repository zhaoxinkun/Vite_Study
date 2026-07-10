import {defineComponent, ref} from "vue";

export const Home = defineComponent(() => {
    const count = ref(5)
    const inc = () => count.value++

    return () => (
        <>

            <button class="src-import" onClick={inc}>
                src import {count.value}
            </button>


            <div class="root">
                我是你爸爸
            </div>
        </>

    )
})