import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
//配置vue使用jsx
import vueJsx from '@vitejs/plugin-vue-jsx'

// https://vite.dev/config/
export default defineConfig({
    plugins: [vue(), vueJsx()],
})
