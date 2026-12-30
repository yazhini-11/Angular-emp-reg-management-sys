import { ValidatorFn } from '@angular/forms';

export const notBlank: ValidatorFn = (c) =>
  c.value && !c.value.trim() ? { blank: true } : null;

export const notFutureDate: ValidatorFn = (c) =>
  c.value > new Date().toLocaleDateString('en-CA') ? { future: true } : null;
