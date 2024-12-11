const { sentryWebpackPlugin } = require("@sentry/webpack-plugin");

// class TestPlugin {
//   apply(compiler) {
//     compiler.hooks.done.tap('TestPlugin', () => {
//       console.log('TestPlugin executed');
//     });
//   }
// }

module.exports = {
  devtool: "source-map",
  plugins: [
    // new TestPlugin(),
    sentryWebpackPlugin({
      moduleMetadata: ({ release = 'adacity' }) => ({
        dsn: "https://3a3731975de585d64df04e3b4d8c856c@o4508374556672000.ingest.us.sentry.io/4508402450366464",
        release,
      }),
      telemetry: false,
      project: 'adacity',
      authToken: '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',
    }),
  ],
};
