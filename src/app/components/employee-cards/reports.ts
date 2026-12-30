import { Component, computed, inject } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-reports',
  template: `
    <h1>Reports</h1>
    <div class="grid">
      @for (g of groups(); track g.title) {
        <div class="card"><h3>{{ g.title }}</h3>
          @for (row of g.rows; track row[0]) {
            {{ row[0] }}: {{ row[1] }}<div class="meter"><i [style.width.%]="row[1] / service.employees().length * 100"></i></div>
          }
        </div>
      }
    </div>
  `,
})
export class Reports {
  service = inject(EmployeeService);
  groups = computed(() => (['department', 'status'] as const).map((key) => {
    const counts: Record<string, number> = {};
    for (const e of this.service.employees()) counts[e[key]] = (counts[e[key]] ?? 0) + 1;
    return { title: `By ${key}`, rows: Object.entries(counts) };
  }));
}
