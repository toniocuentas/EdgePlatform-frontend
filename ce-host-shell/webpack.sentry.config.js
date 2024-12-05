const { sentryWebpackPlugin } = require("@sentry/webpack-plugin");

module.exports = {
    devtool: "source-map",
    plugins: [
        sentryWebpackPlugin({
            moduleMetadata: ({release = 'ce-host-shell'}) => ({
                dsn: "https://df726c34456bf2572effd35ec53c50d6@o4508374556672000.ingest.us.sentry.io/4508395505713153",
                release,
            }),
        }),
    ],
}