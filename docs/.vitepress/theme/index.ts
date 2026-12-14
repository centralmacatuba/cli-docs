import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import { useRoute, withBase } from 'vitepress'
import './custom.css'

function NotFound() {
  const route = useRoute()
  const isEnglish = route.path.startsWith('/en/')
  const links: Array<[string, string]> = isEnglish
    ? [
        ['Home', '/en/'],
        ['Installation guide', '/en/guide/installation'],
        ['Command reference', '/en/commands/'],
      ]
    : [
        ['Início', '/'],
        ['Guia de instalação', '/guide/installation'],
        ['Referência de comandos', '/commands/'],
      ]
  return h('div', { class: 'vp-doc', style: 'max-width: 720px; margin: 0 auto; padding: 64px 24px;' }, [
    h('h1', isEnglish ? 'Page not found' : 'Página não encontrada'),
    h(
      'p',
      isEnglish
        ? 'The requested page does not exist or has moved.'
        : 'A página solicitada não existe ou mudou de endereço.',
    ),
    h(
      'ul',
      links.map(([label, href]) => h('li', [h('a', { href: withBase(href) }, label)])),
    ),
  ])
}

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'not-found': () => h(NotFound),
    })
  },
}
