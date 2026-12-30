import { ValidatorFn } from '@angular/forms';

export const passwordMatch: ValidatorFn = (g) =>
  g.get('password')?.value === g.get('confirmPassword')?.value ? null : { mismatch: true };
