import { HttpEvent, HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { map, of, tap } from "rxjs";

const cache = new Map<string, HttpEvent<unknown>>();

export function cacheInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
    return next(req)
    if (req.method !== 'GET') {
        return next(req);
    }

    const url = req.url

    if (cache.has(url)) {
        return of(cache.get(url)!)
    }

    return next(req).pipe(
        tap((res) => {
            cache.set(req.url, res)
        })
    );
}