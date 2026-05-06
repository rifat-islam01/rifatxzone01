import type { Config } from 'vike/types'

export default {
  prerender: true,
  passToClient: ['ssgVueHtml', 'ssgVueProps']
} satisfies Config
