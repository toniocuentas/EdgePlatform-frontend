import { init, makeFetchTransport, moduleMetadataIntegration, makeMultiplexedTransport } from "@sentry/browser";
import * as Sentry from "@sentry/angular";

const EXTRA_KEY = "ROUTE_TO";

const transport = makeMultiplexedTransport(makeFetchTransport, (args) => {
    const event = args.getEvent();
    if (event && event.extra && EXTRA_KEY in event.extra && Array.isArray(event.extra[EXTRA_KEY])) {
        return event.extra[EXTRA_KEY];
    }
    return [];
});

Sentry.init({
    dsn: "https://df726c34456bf2572effd35ec53c50d6@o4508374556672000.ingest.us.sentry.io/4508395505713153",
    integrations: [moduleMetadataIntegration()],
    transport,
    beforeSend: (event) => {
        if (event?.exception?.values?.[0].stacktrace?.frames) {
            const frames = event.exception.values[0].stacktrace.frames;
            const routeTo = frames
                .filter((frame) => frame.module_metadata && frame.module_metadata.dsn)
                .map((v) => v.module_metadata)
                .slice(-1);

            if (routeTo.length) {
                event.extra = {
                    ...event.extra,
                    [EXTRA_KEY]: routeTo,
                };
            }
        }
        return event;
    },
});