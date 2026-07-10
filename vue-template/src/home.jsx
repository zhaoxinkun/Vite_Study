import {defineComponent, ref} from "vue";

// 处理静态资源
import imgUrl from "../src/assets/hero.png?url"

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

                <img src={`${imgUrl}`} alt=""/>
            </div>
        </>

    )
})