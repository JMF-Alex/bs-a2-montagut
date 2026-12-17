# BS-A2 · Course Enrollment Form

Course enrollment form built with **Angular** and **Bootstrap 5**, with reactive forms, custom validators, a summary modal, a table of enrollments and browser persistence.

Exercise BS-A2 (Bootstrap + Angular, intermediate level) of the course *Desarrollo de interfaces con Bootstrap y Tailwind · React, Vue.js y Angular*.

## Features

- Reactive form with these fields: first name, last name, DNI, email, phone, date of birth, course (select), modality (radio: in person / online) and acceptance of terms (checkbox).
- Validations:
  - Required fields.
  - Email format.
  - DNI with the correct letter (custom validator).
  - Phone with exactly 9 digits.
  - Minimum age of 16 (custom validator).
  - Extra: a DNI that is already enrolled is rejected.
- Error messages under each field, shown only once the field has been touched.
- Bootstrap `is-valid` / `is-invalid` classes applied dynamically.
- Submit button disabled while the form is invalid.
- On submit: a modal with the summary of the data and a success alert.
- Table of enrollments under the form, stored through a service and persisted in `localStorage`.
- Responsive layout for mobile, tablet and desktop.
- Optional extensions:
  - Multi-step form with a progress bar.
  - Deleting enrollments from the table.

## Requirements

- Node.js (LTS)
- pnpm

## Installation and running

```bash
pnpm install
pnpm start
```

The app is served at http://localhost:4200. `pnpm start` runs `ng serve`.

Other scripts:

```bash
pnpm build
pnpm test
```

## Project structure

```
src/app/
├── app.ts / app.html              Root component: page layout, success alert and modal control
├── components/
│   ├── enrollment-form/           Multi-step reactive form, validation messages and Bootstrap classes
│   ├── summary-modal/             Modal with the summary of the submitted data
│   └── enrollment-table/          Table of enrollments with the delete action
├── models/
│   └── enrollment.model.ts        Types, list of courses and list of modalities
├── services/
│   └── enrollment.service.ts      Stores enrollments in a signal and in localStorage
└── validators/
    ├── dni.validator.ts           DNI format and control letter
    └── age.validator.ts           Minimum age and date checks
```

### Component communication

- `EnrollmentForm` saves the data through `EnrollmentService` and emits the saved enrollment with the `enrolled` output.
- `App` receives that event, shows the success alert and opens `SummaryModal`.
- `EnrollmentTable` reads the `enrollments` signal of the service, so it updates by itself when an enrollment is added or removed.

## Tests

Unit tests with Vitest cover the service and both custom validators (`pnpm test`).

## Use of AI and external code

- The project skeleton was generated with the official Angular CLI (`ng new`).
- Bootstrap 5 is used as an external dependency, following its official documentation.
- This project has been made with the assistance of Claude (by Anthropic).
- The DNI control letter algorithm (number modulo 23 over the string `TRWAGMYFPDXBNJZSQVHLCKE`) is the standard public algorithm.
