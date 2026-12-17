import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

const DNI_LETTERS = 'TRWAGMYFPDXBNJZSQVHLCKE';
const DNI_PATTERN = /^\d{8}[A-Z]$/;

export function dniValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '').trim().toUpperCase();
    if (!value) {
      return null;
    }
    if (!DNI_PATTERN.test(value)) {
      return { dniFormat: true };
    }
    const expected = DNI_LETTERS[Number(value.slice(0, 8)) % 23];
    return value[8] === expected ? null : { dniLetter: { expected } };
  };
}
