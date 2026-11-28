// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  // Vendored Claude Code skills (third-party scripts) are not app code.
  { ignores: ['.claude/**'] },
)
