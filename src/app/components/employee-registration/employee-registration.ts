import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Education, Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';
import { notBlank, notFutureDate } from '../../validators/custom.validator';
import { passwordMatch } from '../../validators/password-match.validator';

// Used for both the registration and the edit page
@Component({
  selector: 'app-employee-registration',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-registration.html',
})
export class EmployeeRegistration {
  private fb = inject(FormBuilder);
  private service = inject(EmployeeService);
  private router = inject(Router);
  editId = inject(ActivatedRoute).snapshot.paramMap.get('id');
  error = signal('');
  year = new Date().getFullYear();

  form = this.fb.nonNullable.group({
    employeeId: ['', [Validators.required, Validators.pattern(/^EMP\d{3}$/)]],
    name: ['', [Validators.required, notBlank, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
    dob: ['', [Validators.required, notFutureDate]],
    department: ['', Validators.required],
    gender: ['', Validators.required],
    status: ['Active', Validators.required],
    designation: ['', [Validators.required, notBlank]],
    salary: [0, [Validators.required, Validators.min(10000), Validators.max(500000)]],
    joiningDate: ['', [Validators.required, notFutureDate]],
    education: this.fb.array([this.newEducation()]),
    account: this.fb.nonNullable.group(
      { password: ['', [Validators.required, Validators.minLength(8)]], confirmPassword: ['', Validators.required] },
      { validators: passwordMatch },
    ),
  });

  personal = [
    ['employeeId', 'Employee ID (EMP001)', 'text'], ['name', 'Full name', 'text'],
    ['email', 'Email', 'email'], ['phone', 'Phone number', 'tel'], ['dob', 'Date of birth', 'date'], ['gender', 'Gender', 'select'],
  ];
  professional = [
    ['department', 'Department', 'select'], ['status', 'Status', 'select'], ['designation', 'Designation', 'text'],
    ['salary', 'Salary (10000 to 500000)', 'number'], ['joiningDate', 'Joining date', 'date'],
  ];
  options: Record<string, string[]> = {
    gender: ['Female', 'Male', 'Other'],
    department: ['Engineering', 'Human Resources', 'Marketing', 'Support'],
    status: ['Active', 'On Leave', 'Inactive'],
  };
  sections = [
    { title: 'Personal information', fields: this.personal },
    { title: 'Professional information', fields: this.professional },
  ];

  constructor() {
    if (this.editId) this.load();
  }

  get education() { return this.form.controls.education; }

  newEducation(value?: Education) {
    return this.fb.nonNullable.group({
      degree: [value?.degree ?? '', Validators.required],
      institution: [value?.institution ?? '', Validators.required],
      passingYear: [value?.passingYear ?? new Date().getFullYear(),
        [Validators.required, Validators.min(1980), Validators.max(new Date().getFullYear())]],
      percentage: [value?.percentage ?? 0, [Validators.required, Validators.min(0), Validators.max(100)]],
    });
  }

  load() {
    const emp = this.service.find(this.editId!);
    if (!emp) {
      this.router.navigate(['/']);
      return;
    }
    this.education.clear();
    emp.education.forEach((e) => this.education.push(this.newEducation(e)));
    this.form.patchValue(emp);
    this.form.controls.employeeId.disable();
    this.form.controls.account.disable(); // password is only set at registration
  }

  message(path: string): string {
    const c: AbstractControl = this.form.get(path)!;
    if (!c.touched || !c.errors) return '';
    if (c.errors['required'] || c.errors['blank']) return 'This field is required.';
    if (c.errors['future']) return 'Date cannot be in the future.';
    if (c.errors['email']) return 'Enter a valid email.';
    if (c.errors['minlength']) return `Enter at least ${c.errors['minlength'].requiredLength} characters.`;
    return 'Enter a value in the allowed format or range.';
  }

  reset() {
    this.error.set('');
    if (this.editId) {
      this.load();
      this.form.markAsUntouched();
    } else {
      this.education.clear();
      this.education.push(this.newEducation());
      this.form.reset();
    }
  }

  submit() {
    const { account, ...emp } = this.form.getRawValue(); // password is not stored
    emp.salary = Number(emp.salary); // dynamic [type] inputs give text
    if (this.form.invalid || !emp.education.length) {
      this.form.markAllAsTouched();
      this.error.set('Please fix the errors. At least one qualification is needed.');
      return;
    }
    if (!this.editId && this.service.find(emp.employeeId)) {
      this.error.set('This Employee ID already exists.');
      return;
    }
    if (this.service.employees().some((e) => e.employeeId !== emp.employeeId && e.email.toLowerCase() === emp.email.toLowerCase())) {
      this.error.set('This email already exists.');
      return;
    }
    try {
      this.editId ? this.service.update(emp as Employee) : this.service.add(emp as Employee);
    } catch {
      this.error.set('Could not save the record.');
      return;
    }
    this.service.message.set(`${emp.name} was ${this.editId ? 'updated' : 'registered'}.`);
    this.router.navigate(['/employees']);
  }
}
