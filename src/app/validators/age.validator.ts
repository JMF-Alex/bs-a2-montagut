import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function calculateAge(birthDate: string, today: Date = new Date()): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDate);
  if (!match) {
    return null;
  }
  const [year, month, day] = match.slice(1).map(Number);
  let age = today.getFullYear() - year;
  const hadBirthday =
    today.getMonth() + 1 > month || (today.getMonth() + 1 === month && today.getDate() >= day);
  if (!hadBirthday) {
    age--;
  }
  return age;
}

export function minAgeValidator(minAge: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value as string | null;
    if (!value) {
      return null;
    }
    const age = calculateAge(value);
    if (age === null) {
      return { invalidDate: true };
    }
    if (age < 0) {
      return { futureDate: true };
    }
    return age >= minAge ? null : { minAge: { required: minAge, actual: age } };
  };
}
