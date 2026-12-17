import { Injectable, signal } from '@angular/core';
import { Enrollment, EnrollmentData } from '../models/enrollment.model';

const STORAGE_KEY = 'bs-a2.enrollments';

@Injectable({ providedIn: 'root' })
export class EnrollmentService {
  private readonly _enrollments = signal<Enrollment[]>(this.load());

  readonly enrollments = this._enrollments.asReadonly();

  add(data: EnrollmentData): Enrollment {
    const current = this._enrollments();
    const nextId = current.reduce((max, item) => Math.max(max, item.id), 0) + 1;
    const enrollment: Enrollment = { ...data, id: nextId };
    this.update([...current, enrollment]);
    return enrollment;
  }

  remove(id: number): void {
    this.update(this._enrollments().filter((item) => item.id !== id));
  }

  isDniRegistered(dni: string): boolean {
    const normalized = dni.trim().toUpperCase();
    return this._enrollments().some((item) => item.dni === normalized);
  }

  private update(list: Enrollment[]): void {
    this._enrollments.set(list);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  private load(): Enrollment[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Enrollment[]) : [];
    } catch {
      return [];
    }
  }
}
