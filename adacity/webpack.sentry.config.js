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
    }),
  ],
};
