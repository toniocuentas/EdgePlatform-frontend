import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, DetachedRouteHandle, RouteReuseStrategy } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class CustomRouteReuseStrategy implements RouteReuseStrategy {
  private storedRoutes: { [key: string]: DetachedRouteHandle } = {};

  shouldDetach(route: ActivatedRouteSnapshot): boolean {
    // Store routes for reuse, you can add logic here to decide which routes should be stored
    // For example, don't store routes without a path
    return !!route.routeConfig?.path;
  }

  store(route: ActivatedRouteSnapshot, handle: DetachedRouteHandle): void {
    // Store the route handle based on its path and parameters
    // Create a unique key for routes with dynamic parameters
    const routeKey = this.getRouteKey(route);
    console.log('Storing route:', routeKey);
    this.storedRoutes[routeKey] = handle;
  }

  shouldAttach(route: ActivatedRouteSnapshot): boolean {
    // Attach the stored route if it exists
    const routeKey = this.getRouteKey(route);
    return !!this.storedRoutes[routeKey];
  }

  retrieve(route: ActivatedRouteSnapshot): DetachedRouteHandle | null {
    // Retrieve the stored route handle
    const routeKey = this.getRouteKey(route);
    console.log('Retrieving route:', routeKey);
    return this.storedRoutes[routeKey] || null;
  }

  shouldReuseRoute(future: ActivatedRouteSnapshot, current: ActivatedRouteSnapshot): boolean {
    // Reuse the route if the path and parameters match
    const futureKey = this.getRouteKey(future);
    const currentKey = this.getRouteKey(current);
    console.log('Reusing route?', futureKey === currentKey);
    return futureKey === currentKey;
  }

  private getRouteKey(route: ActivatedRouteSnapshot): string {
    // Generate a unique key for the route based on its path and params
    const path = route.routeConfig?.path || '';
    const params = route.params ? JSON.stringify(route.params) : '';
    return `${path}:${params}`;
  }
}
