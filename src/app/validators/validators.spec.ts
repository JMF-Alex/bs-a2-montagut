import { FormControl } from '@angular/forms';
import { describe, expect, it } from 'vitest';
import { dniValidator } from './dni.validator';
import { calculateAge, minAgeValidator } from './age.validator';

describe('dniValidator', () => {
  const validate = (value: string) => dniValidator()(new FormControl(value));

  it('accepts a DNI with the correct letter', () => {
    expect(validate('12345678Z')).toBeNull();
    expect(validate('12345678z')).toBeNull();
  });

  it('rejects a wrong letter', () => {
    expect(validate('12345678A')).toEqual({ dniLetter: { expected: 'Z' } });
  });

  it('rejects a wrong format', () => {
    expect(validate('1234567Z')).toEqual({ dniFormat: true });
    expect(validate('ABCDEFGHZ')).toEqual({ dniFormat: true });
  });

  it('ignores empty values', () => {
    expect(validate('')).toBeNull();
  });
});

describe('minAgeValidator', () => {
  const validate = (value: string) => minAgeValidator(16)(new FormControl(value));
  const toIso = (date: Date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

  it('calculates age around the birthday', () => {
    const today = new Date(2026, 5, 15);
    expect(calculateAge('2010-06-15', today)).toBe(16);
    expect(calculateAge('2010-06-16', today)).toBe(15);
  });

  it('accepts someone who is at least 16', () => {
    const date = new Date();
    date.setFullYear(date.getFullYear() - 16);
    expect(validate(toIso(date))).toBeNull();
  });

  it('rejects someone younger than 16', () => {
    const date = new Date();
    date.setFullYear(date.getFullYear() - 10);
    expect(validate(toIso(date))).toHaveProperty('minAge');
  });

  it('rejects future dates', () => {
    const date = new Date();
    date.setFullYear(date.getFullYear() + 1);
    expect(validate(toIso(date))).toEqual({ futureDate: true });
  });

  it('ignores empty values', () => {
    expect(validate('')).toBeNull();
  });
});
