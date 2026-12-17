import { Component, inject } from '@angular/core';
import { MODALITIES, Modality } from '../../models/enrollment.model';
import { EnrollmentService } from '../../services/enrollment.service';

@Component({
  selector: 'app-enrollment-table',
  templateUrl: './enrollment-table.html',
})
export class EnrollmentTable {
  protected readonly enrollments = inject(EnrollmentService).enrollments;

  protected modalityLabel(value: Modality): string {
    return MODALITIES.find((item) => item.value === value)?.label ?? value;
  }
}
