import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-cards',
  imports: [RouterLink],
  template: `
    <h1>Employee cards</h1>
    <div class="row"><input placeholder="Search by name or ID" (input)="q.set($any($event.target).value.toLowerCase())" /></div>
    <div class="idgrid">
      @for (e of service.employees(); track e.employeeId) {
        @if ((e.name + ' ' + e.employeeId).toLowerCase().includes(q())) {
          <article class="card id"><div class="band">TeamX</div><i class="face">{{ e.name[0] }}</i><h3>{{ e.name }}</h3>
            <p>{{ e.designation }}<br />{{ e.department }}</p><span class="pill">● {{ e.status }}</span>
            <p>ID: {{ e.employeeId }}<br />{{ e.email }}<br />₹{{ e.salary }} per month</p>
            <a [routerLink]="['/employee', e.employeeId]">View</a> · <a [routerLink]="['/edit', e.employeeId]">Edit</a></article>
        }
      }
    </div>
  `,
})
export class EmployeeCards {
  service = inject(EmployeeService);
  q = signal('');
}
