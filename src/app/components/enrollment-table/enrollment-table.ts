import { Component, inject } from '@angular/core';
import { Enrollment, MODALITIES, Modality } from '../../models/enrollment.model';
import { EnrollmentService } from '../../services/enrollment.service';

@Component({
  selector: 'app-enrollment-table',
  templateUrl: './enrollment-table.html',
})
export class EnrollmentTable {
  private readonly enrollmentService = inject(EnrollmentService);

  protected readonly enrollments = this.enrollmentService.enrollments;

  protected modalityLabel(value: Modality): string {
    return MODALITIES.find((item) => item.value === value)?.label ?? value;
  }

  protected delete(item: Enrollment): void {
    const confirmed = window.confirm(
      `Delete the enrollment of ${item.firstName} ${item.lastName}?`,
    );
    if (confirmed) {
      this.enrollmentService.remove(item.id);
    }
  }
}
