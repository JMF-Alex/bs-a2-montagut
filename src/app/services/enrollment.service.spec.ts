import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { EnrollmentService } from './enrollment.service';
import { EnrollmentData } from '../models/enrollment.model';

const sample: EnrollmentData = {
  firstName: 'Ana',
  lastName: 'Lopez',
  dni: '12345678Z',
  email: 'ana@example.com',
  phone: '600123456',
  birthDate: '2000-05-10',
  course: 'JavaScript Fundamentals',
  modality: 'online',
  acceptTerms: true,
};

describe('EnrollmentService', () => {
  let service: EnrollmentService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(EnrollmentService);
  });

  it('adds enrollments with incremental ids', () => {
    service.add(sample);
    const second = service.add({ ...sample, dni: '00000000T' });
    expect(service.enrollments().length).toBe(2);
    expect(second.id).toBe(2);
  });

  it('removes an enrollment by id', () => {
    const created = service.add(sample);
    service.remove(created.id);
    expect(service.enrollments().length).toBe(0);
  });

  it('detects registered DNI values', () => {
    service.add(sample);
    expect(service.isDniRegistered('12345678z')).toBe(true);
    expect(service.isDniRegistered('00000000T')).toBe(false);
  });
});
