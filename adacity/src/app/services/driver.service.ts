import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Driver, driver, DriveStep } from 'driver.js';
@Injectable({
  providedIn: 'root',
})
export class DriverService {
  private driverMap = new Map<
    string,
    { steps: DriveStep[]; driverObj: Driver }
  >();

  constructor(private _router: Router) {}

  getDriverObj() {
    return this.driverMap.get(this._router.url)?.driverObj;
  }

  clearMap() {
    const currentRoute = this._router.url;
    if (this.driverMap.has(currentRoute)) {
      this.driverMap.delete(currentRoute);
    }
    return this;
  }

  addStep(step: DriveStep) {
    const currentRoute = this._router.url;
    if (this.driverMap.has(currentRoute)) {
      const { steps, driverObj } = this.driverMap.get(currentRoute)!;
      steps.push(step);
      driverObj.setSteps(steps);
    } else {
      const steps: DriveStep[] = [step];
      const driverObj = driver({
        showProgress: true,
        steps,
      });
      this.driverMap.set(currentRoute, {
        steps,
        driverObj,
      });
    }
    return this;
  }

  startDriver(startIndex = 0) {
    const currentRoute = this._router.url;
    if (this.driverMap.has(currentRoute)) {
      const driver = this.driverMap.get(currentRoute)!;
      // TODO(bonnie): Change this to store it in the account settings
      if (
        JSON.parse(
          localStorage.getItem(`driverEnabled_${currentRoute}_${startIndex}`) ||
            'true'
        )
      ) {
        driver.driverObj.drive(startIndex);
        localStorage.setItem(
          `driverEnabled_${currentRoute}_${startIndex}`,
          'false'
        );
      }
    }
  }
}
