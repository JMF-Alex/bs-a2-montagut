import { Component, inject, output } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { COURSES, Enrollment, EnrollmentData, MODALITIES } from '../../models/enrollment.model';
import { EnrollmentService } from '../../services/enrollment.service';
import { minAgeValidator } from '../../validators/age.validator';
import { dniValidator } from '../../validators/dni.validator';

const ERROR_MESSAGES: Record<string, string> = {
  required: 'This field is required',
  minlength: 'Must be at least 2 characters long',
  email: 'Enter a valid email address',
  pattern: 'The phone number must have exactly 9 digits',
  dniFormat: 'The DNI must have 8 digits followed by a letter',
  dniTaken: 'This DNI is already enrolled',
  invalidDate: 'Enter a valid date',
  futureDate: 'The date of birth cannot be in the future',
  minAge: 'You must be at least 16 years old',
};

const FIELD_MESSAGES: Record<string, Record<string, string>> = {
  acceptTerms: { required: 'You must accept the terms and conditions' },
  course: { required: 'Select a course' },
  modality: { required: 'Select a modality' },
};

@Component({
  selector: 'app-enrollment-form',
  imports: [ReactiveFormsModule],
  templateUrl: './enrollment-form.html',
})
export class EnrollmentForm {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly enrollmentService = inject(EnrollmentService);

  readonly enrolled = output<Enrollment>();

  readonly courses = COURSES;
  readonly modalities = MODALITIES;
  readonly maxBirthDate = new Date().toISOString().slice(0, 10);

  readonly form = this.fb.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    dni: ['', [Validators.required, dniValidator(), this.dniNotRegistered()]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]],
    birthDate: ['', [Validators.required, minAgeValidator(16)]],
    course: ['', Validators.required],
    modality: ['', Validators.required],
    acceptTerms: [false, Validators.requiredTrue],
  });

  isInvalid(name: string): boolean {
    const control = this.form.get(name);
    return !!control && control.invalid && control.touched;
  }

  isValid(name: string): boolean {
    const control = this.form.get(name);
    return !!control && control.valid && control.touched;
  }

  errorMessage(name: string): string {
    const errors = this.form.get(name)?.errors;
    if (!errors) {
      return '';
    }
    const key = Object.keys(errors)[0];
    if (key === 'dniLetter') {
      return `The DNI letter is not correct, it should be ${errors['dniLetter'].expected}`;
    }
    return FIELD_MESSAGES[name]?.[key] ?? ERROR_MESSAGES[key] ?? 'Invalid value';
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    const data = {
      ...value,
      dni: value.dni.trim().toUpperCase(),
    } as EnrollmentData;
    const enrollment = this.enrollmentService.add(data);
    this.form.reset();
    this.enrolled.emit(enrollment);
  }

  private dniNotRegistered(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null =>
      control.value && this.enrollmentService.isDniRegistered(control.value)
        ? { dniTaken: true }
        : null;
  }
}
