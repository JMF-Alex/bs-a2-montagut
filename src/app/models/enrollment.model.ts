export type Modality = 'in-person' | 'online';

export interface Enrollment {
  id: number;
  firstName: string;
  lastName: string;
  dni: string;
  email: string;
  phone: string;
  birthDate: string;
  course: string;
  modality: Modality;
  acceptTerms: boolean;
}

export type EnrollmentData = Omit<Enrollment, 'id'>;

export const COURSES: string[] = [
  'Web Development with Angular',
  'Responsive Design with Bootstrap',
  'JavaScript Fundamentals',
  'UX and UI Design',
  'Databases with SQL',
];

export const MODALITIES: { value: Modality; label: string }[] = [
  { value: 'in-person', label: 'In person' },
  { value: 'online', label: 'Online' },
];
