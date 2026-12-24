import { games } from '../../src/lib/vino-games.js'

games.register('tebaktebakan', {
    alias: ['tbt', 'tebak2an'],
    emoji: '😄',
    title: 'TEBAK-TEBAKAN',
    description: 'Tebak-tebakan receh'
})

const { config: pluginConfig, handler, answerHandler } = games.createPlugin('tebaktebakan')
export { pluginConfig as config, handler, answerHandler }
