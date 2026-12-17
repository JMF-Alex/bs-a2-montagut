import { Component } from '@angular/core';
import { EnrollmentForm } from './components/enrollment-form/enrollment-form';

@Component({
  imports: [EnrollmentForm],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
