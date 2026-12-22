const sveltePreprocess = require('svelte-preprocess')
const svelteNativePreprocessor = require('@nativescript-community/svelte-native-preprocessor')

module.exports = {
  compilerOptions: {
    namespace: "foreign"
  },
  preprocess: [
    sveltePreprocess({
      typescript: {
        compilerOptions: {
          // keeps component imports, which are only used in markup
          verbatimModuleSyntax: true,
        },
      },
    }),
    svelteNativePreprocessor(),
  ]
}
