import { Component, HostListener, OnDestroy, OnInit, input, output } from '@angular/core';
import { Enrollment, MODALITIES } from '../../models/enrollment.model';

@Component({
  selector: 'app-summary-modal',
  templateUrl: './summary-modal.html',
})
export class SummaryModal implements OnInit, OnDestroy {
  readonly enrollment = input.required<Enrollment>();
  readonly closed = output<void>();

  ngOnInit(): void {
    document.body.classList.add('modal-open');
  }

  ngOnDestroy(): void {
    document.body.classList.remove('modal-open');
  }

  modalityLabel(): string {
    return MODALITIES.find((item) => item.value === this.enrollment().modality)?.label ?? '';
  }

  @HostListener('document:keydown.escape')
  close(): void {
    this.closed.emit();
  }
}
