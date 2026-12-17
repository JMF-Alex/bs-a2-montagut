import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { COURSES, EnrollmentData, MODALITIES } from '../../models/enrollment.model';
import { EnrollmentService } from '../../services/enrollment.service';
import { minAgeValidator } from '../../validators/age.validator';
import { dniValidator } from '../../validators/dni.validator';

@Component({
  selector: 'app-enrollment-form',
  imports: [ReactiveFormsModule],
  templateUrl: './enrollment-form.html',
})
export class EnrollmentForm {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly enrollmentService = inject(EnrollmentService);

  readonly courses = COURSES;
  readonly modalities = MODALITIES;
  readonly maxBirthDate = new Date().toISOString().slice(0, 10);

  readonly form = this.fb.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    dni: ['', [Validators.required, dniValidator()]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]],
    birthDate: ['', [Validators.required, minAgeValidator(16)]],
    course: ['', Validators.required],
    modality: ['', Validators.required],
    acceptTerms: [false, Validators.requiredTrue],
  });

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
    this.enrollmentService.add(data);
    this.form.reset();
  }
}
