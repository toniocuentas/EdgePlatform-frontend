import { AbstractControl, ValidatorFn } from '@angular/forms';
export function checkTrueValidator(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: any } | null => {
    return control.value === true ? null : { mustBeTrue: true };
  };
}
