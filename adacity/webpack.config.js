const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');
const { merge } = require('webpack-merge');
const sentryConfig = require('./webpack.sentry.config');

module.exports = merge(
  withModuleFederationPlugin({
    name: 'adacity',
    exposes: {
      './AdacityModule': './src/app/adacity/adacity.module.ts',
    },
    shared: {
      ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
    },
  }),
  sentryConfig
);
