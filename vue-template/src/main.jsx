import {createApp, defineComponent} from 'vue'
import "./style/index.css"
import {Home} from './home.jsx'


const App = defineComponent(() => {
    return () => <Home/>
})


createApp(App).mount('#app')
