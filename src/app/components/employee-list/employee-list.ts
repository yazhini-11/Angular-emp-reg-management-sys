import { Component, OnDestroy, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Employee } from '../../models/employee.model';
import { AuthService } from '../../services/auth.service';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-list',
  imports: [RouterLink],
  template: `
    <h1>Employees</h1>
    @if (service.message()) { <p role="status">{{ service.message() }}</p> }
    <div class="row"><input placeholder="Search by name or email" aria-label="Search" (input)="query.set($any($event.target).value)" />
      <select aria-label="Department" (change)="department.set($any($event.target).value)"><option value="">All departments</option>
        @for (d of departments; track d) { <option [value]="d" [selected]="d === department()">{{ d }}</option> }</select>
      @if (auth.isAdmin()) { <a routerLink="/register"><button type="button" class="main">Add employee</button></a>
        <button type="button" (click)="exportCsv()">Export to CSV</button> }</div>
    <p>Showing {{ shown().length }} of {{ service.employees().length }} employees <button type="button" (click)="showAll()">Show all</button></p>
    <div class="card wrap">
      <table>
        <tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Department</th>
          <th>Designation</th><th>Salary</th><th>DOB</th><th>Gender</th><th>Joining date</th><th>Status</th><th>Education</th><th>Actions</th></tr>
        @for (e of shown(); track e.employeeId) {
          <tr>
            <td>{{ e.employeeId }}</td><td><i class="av">{{ e.name[0] }}</i>{{ e.name }}</td><td>{{ e.email }}</td><td>{{ e.phone }}</td>
            <td>{{ e.department }}</td><td>{{ e.designation }}</td><td>{{ e.salary }}</td><td>{{ e.dob }}</td><td>{{ e.gender }}</td><td>{{ e.joiningDate }}</td><td>{{ e.status }}</td>
            <td>@for (q of e.education; track $index) { <div>{{ q.degree }}, {{ q.institution }}, {{ q.passingYear }}, {{ q.percentage }}%</div> }</td>
            <td><a [routerLink]="['/employee', e.employeeId]">View</a> @if (auth.isAdmin()) { <a [routerLink]="['/edit', e.employeeId]">Edit</a>
              <button type="button" class="del" (click)="remove(e)">Delete</button> }</td>
          </tr>
        } @empty {
          <tr><td colspan="13">No employees found.</td></tr>
        }
      </table>
    </div>
  `,
})
export class EmployeeList implements OnDestroy {
  service = inject(EmployeeService);
  auth = inject(AuthService);
  query = signal('');
  departments = ['Engineering', 'Human Resources', 'Marketing', 'Support'];
  private params = inject(ActivatedRoute).snapshot.queryParamMap;
  department = signal(this.params.get('department') ?? '');
  status = signal(this.params.get('status') ?? '');
  gender = signal(this.params.get('gender') ?? '');

  showAll() {
    this.department.set('');
    this.status.set('');
    this.gender.set('');
  }
  shown = computed(() => this.service.employees().filter((e) =>
    (!this.department() || e.department === this.department()) &&
    (!this.status() || e.status === this.status()) &&
    (!this.gender() || e.gender === this.gender()) &&
    `${e.name} ${e.email}`.toLowerCase().includes(this.query().toLowerCase())));

  exportCsv() {
    const rows = [['ID', 'Name', 'Email', 'Department', 'Salary'],
      ...this.shown().map((e) => [e.employeeId, e.name, e.email, e.department, e.salary])];
    const text = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' }));
    link.download = 'employees.csv';
    link.click();
  }

  remove(e: Employee) {
    if (!confirm(`Delete ${e.name}?`)) return;
    this.service.remove(e.employeeId);
    this.service.message.set(`${e.name} was deleted.`);
  }

  ngOnDestroy() { this.service.message.set(''); }
}
