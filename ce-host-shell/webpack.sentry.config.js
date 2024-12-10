const { sentryWebpackPlugin } = require("@sentry/webpack-plugin");

module.exports = {
    devtool: "source-map",
    plugins: [
        sentryWebpackPlugin({
            moduleMetadata: ({release = 'ce-host-shell'}) => ({
                dsn: "https://df726c34456bf2572effd35ec53c50d6@o4508374556672000.ingest.us.sentry.io/4508395505713153",
                release,
            }),
            telemetry: false,
            project: 'ce-host-shell',
            authToken: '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',
        }),
    ],
}