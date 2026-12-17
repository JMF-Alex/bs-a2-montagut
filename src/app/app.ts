import { Component, signal } from '@angular/core';
import { EnrollmentForm } from './components/enrollment-form/enrollment-form';
import { SummaryModal } from './components/summary-modal/summary-modal';
import { Enrollment } from './models/enrollment.model';

@Component({
  imports: [EnrollmentForm, SummaryModal],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly lastEnrollment = signal<Enrollment | null>(null);
  protected readonly showAlert = signal(false);
  protected readonly showModal = signal(false);

  protected onEnrolled(enrollment: Enrollment): void {
    this.lastEnrollment.set(enrollment);
    this.showAlert.set(true);
    this.showModal.set(true);
  }
}
