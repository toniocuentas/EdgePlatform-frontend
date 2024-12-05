const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');
const { merge } = require('webpack-merge');
const sentryConfig = require('./webpack.sentry.config');

module.exports = merge(
  withModuleFederationPlugin({
    remotes: {
      // "mfe1": "http://localhost:3000/remoteEntry.js",
      "ce-auth-client": "http://localhost:4001/remoteEntry.js",
      // "adacity": "https://adacity-dev.web.app/remoteEntry.js",
      "adacity": "http://localhost:4002/remoteEntry.js",
    },
    shared: {
      ...shareAll({ singleton: true, strictVersion: false, requiredVersion: 'auto' }),
    },
  }),
  sentryConfig,
)