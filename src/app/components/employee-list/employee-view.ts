import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-view',
  imports: [RouterLink],
  template: `
    @if (e; as emp) {
      <h1>{{ emp.name }}</h1>
      <div class="card">
        <p>ID: {{ emp.employeeId }}</p><p>Email: {{ emp.email }}</p><p>Department: {{ emp.department }}</p>
        <p>Title: {{ emp.designation }}</p><p>Gender: {{ emp.gender }}</p><p>Status: {{ emp.status }}</p>
        <p>Phone: {{ emp.phone }}</p><p>Date of birth: {{ emp.dob }}</p><p>Joining date: {{ emp.joiningDate }}</p>
        @for (q of emp.education; track $index) { <p>Education: {{ q.degree }}, {{ q.institution }}, {{ q.passingYear }}, {{ q.percentage }}%</p> }
        <a routerLink="/employees">Back to list</a>
      </div>
    }
  `,
})
export class EmployeeView {
  e = inject(EmployeeService).find(inject(ActivatedRoute).snapshot.paramMap.get('id')!);
}
