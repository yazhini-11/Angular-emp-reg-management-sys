import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Employee } from '../../models/employee.model';
import { AuthService } from '../../services/auth.service';
import { EmployeeService } from '../../services/employee.service';

const COLORS = ['#2563eb', '#38bdf8', '#1e3a8a', '#93c5fd'];

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
})
export class Dashboard {
  auth = inject(AuthService);
  service = inject(EmployeeService);
  private router = inject(Router);
  list = this.service.employees;
  statuses = [['Active', '#15803d', '#22c55e'], ['On Leave', '#b45309', '#eab308'], ['Inactive', '#dc2626', '#ef4444']];
  total = computed(() => this.list().reduce((n, e) => n + e.salary, 0).toLocaleString('en-IN'));
  departments = computed(() => [...new Set(this.list().map((e) => e.department))].sort());
  requests = computed(() => this.list().filter((e) => this.service.leaves().includes(e.employeeId)));
  latest = computed(() => this.list().slice(-5).reverse());
  pies = computed(() => (['department', 'gender'] as const).map((key) => {
    let at = 0;
    const names = [...new Set(this.list().map((e) => e[key]))].sort();
    return {
      key, donut: key === 'gender',
      title: key === 'gender' ? 'Gender split' : 'Employees by department',
      slices: names.map((name, i) => {
        const count = this.list().filter((e) => e[key] === name).length;
        const part = (count / this.list().length) * 100;
        const slice = { name, count, part, offset: -at, color: COLORS[i % 4] };
        at += part;
        return slice;
      }),
    };
  }));

  count(status: string, department?: string) {
    return this.list().filter((e) => e.status === status && (!department || e.department === department)).length;
  }
  percent(n: number) { return Math.round((n / (this.list().length || 1)) * 100); }
  open(queryParams: Record<string, string>) { this.router.navigate(['/employees'], { queryParams }); }
  answer(e: Employee, approve: boolean) {
    if (approve) this.service.update({ ...e, status: 'On Leave' });
    this.service.leaves.update((a) => a.filter((id) => id !== e.employeeId));
  }
}
