import { Injectable, computed, signal } from '@angular/core';

// Demo login only: no passwords and no real security
@Injectable({ providedIn: 'root' })
export class AuthService {
  role = signal<'Admin' | 'Employee' | null>(null);
  isAdmin = computed(() => this.role() === 'Admin');
}
