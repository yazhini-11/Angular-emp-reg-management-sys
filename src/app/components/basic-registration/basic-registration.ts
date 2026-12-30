import { Component, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-basic',
  imports: [FormsModule, DatePipe],
  templateUrl: './basic-registration.html',
  styleUrl: './basic-registration.css',
})
export class BasicRegistration {
  model = this.emptyModel();
  submitted = signal<ReturnType<BasicRegistration['emptyModel']> | null>(null);
  today = new Date().toLocaleDateString('en-CA'); // yyyy-mm-dd

  emptyModel() {
    return {
      fullName: '', email: '', phone: '', gender: '',
      dob: '', password: '', confirmPassword: '',
    };
  }

  onSubmit(form: NgForm) {
    if (
      form.invalid ||
      this.model.password !== this.model.confirmPassword ||
      this.model.dob > this.today
    ) {
      form.control.markAllAsTouched();
      this.submitted.set(null);
      return;
    }
    this.submitted.set({ ...this.model });
    this.model = this.emptyModel();
    form.resetForm(this.model);
  }
}
