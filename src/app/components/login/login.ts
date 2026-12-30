import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-login',
  template: `
    <main class="land"><div class="logo"><div class="mark"><i></i><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="17" r="6"/><path d="M13 36c0-7 5-11 11-11s11 4 11 11"/><circle cx="10" cy="22" r="3.5"/><circle cx="38" cy="22" r="3.5"/></svg></div><strong>TeamX<small>Employee Dashboard</small></strong></div>
      <h1>Every employee<br />is our asset.</h1>
      <p>Add, find and manage your team.</p>
      <div class="signin"><div class="roles">
        <button type="button" (click)="enter('Admin')"><svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>Admin</button>
        <button type="button" (click)="enter('Employee')"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></svg>Employee</button>
      </div></div>
      <div class="hero team">
        <h2>Know your team at a glance</h2>
        @for (start of [0, 6]; track start) {
          <div class="belt">
            @for (copy of [1, 2]; track copy) {
              @for (e of service.employees().slice(start, start + 6); track e.employeeId) {
                <span><i class="av">{{ e.name[0] }}</i><span>{{ e.name }}<small>{{ e.designation }}</small></span></span>
              }
            }
          </div>
        }
      </div>
    </main>
  `,
})
export class Login {
  service = inject(EmployeeService);
  private auth = inject(AuthService);
  private router = inject(Router);

  enter(role: 'Admin' | 'Employee') {
    this.auth.role.set(role);
    this.router.navigate(['/']);
  }
}
