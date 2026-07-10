import './style.css'
import javascriptLogo from './assets/javascript.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

// 第一步,吧这个包装为一个函数
export function render() {
    document.querySelector('#app').innerHTML = `
    <section id="center">
      <div class="hero">
        <img src="${heroImg}" class="base" width="170" height="179" alt="">
        <img src="${javascriptLogo}" class="framework" alt="JavaScript logo"/>
        <img src="${viteLogo}" class="vite" alt="Vite logo" />
      </div>
      <div>
        <h1>Get started</h1>
        <p>Edit <code>src/main.js</code> and save to test <code>HMR</code></p>
      </div>
      <button id="counter" type="button" class="counter"></button>
    </section>
    `
}

render()

// 第二步,内部使用一个ws服务,监听变化
if (import.meta.hot) {
    // 这里监听模块变化
    import.meta.hot.accept((newModule) => {
        // 重新调用模块函数
        newModule.render()
    })
}