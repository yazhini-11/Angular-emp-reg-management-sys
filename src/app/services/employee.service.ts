import { Injectable, signal } from '@angular/core';
import { Employee } from '../models/employee.model';

const DEPT = ['Engineering', 'Human Resources', 'Marketing', 'Support'];
const DEP = '001232010320130201302013020310';
const TITLES = 'Frontend Developer,QA Engineer,HR Manager,SEO Specialist,Support Lead,Content Writer,Backend Developer,Recruiter,UI Designer,Support Engineer,Marketing Manager,DevOps Engineer,HR Executive,Help Desk Analyst,Data Analyst,Brand Executive,Frontend Developer,Payroll Officer,Customer Advisor,Team Lead,Social Media Executive,QA Engineer,Training Specialist,Support Engineer,Backend Developer,SEO Specialist,UI Designer,Help Desk Analyst,Recruiter,DevOps Engineer'.split(',');
const WOMEN = 'Asha Meena Divya Priya Sneha Lakshmi Anitha Kavya Pooja Swathi Nisha Revathi Keerthana Fathima Ishita'.split(' ');
const SAMPLE: Employee[] = 'Asha Raman,Vikram Iyer,Meena Kumar,Rahul Das,Divya Nair,Karthik S,Priya Sharma,Arun Prakash,Sneha Reddy,Mohammed Irfan,Lakshmi Menon,Suresh Babu,Anitha Raj,Deepak Verma,Kavya Pillai,Naveen Kumar,Pooja Singh,Ramesh Gupta,Swathi Krishnan,Ajay Thomas,Nisha Joseph,Harish Rao,Revathi Sundar,Manoj Pandey,Keerthana V,Sanjay Mehta,Fathima Begum,Ganesh Murthy,Ishita Bose,Vignesh R'
  .split(',')
  .map((name, i) => ({
    employeeId: `EMP${String(i + 1).padStart(3, '0')}`, name,
    email: `${name.split(' ')[0].toLowerCase()}@example.com`,
    phone: `90000000${String(i).padStart(2, '0')}`, dob: '1998-05-15',
    gender: WOMEN.includes(name.split(' ')[0]) ? 'Female' : 'Male',
    status: ['Active', 'On Leave', 'Inactive'][i % 3], department: DEPT[+DEP[i]], designation: TITLES[i],
    salary: 30000 + (((101 + i) * 7) % 12) * 5000, joiningDate: '2023-06-01',
    education: [{ degree: 'B.E.', institution: 'Anna University', passingYear: 2020, percentage: 75 }],
  }));

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private data = signal<Employee[]>(JSON.parse(localStorage.getItem('teamx-v2') ?? 'null') ?? SAMPLE);
  employees = this.data.asReadonly();
  message = signal('');
  leaves = signal<string[]>([]);

  find(id: string) { return this.data().find((e) => e.employeeId === id); }
  add(emp: Employee) { this.save([...this.data(), emp]); }
  update(emp: Employee) {
    this.save(this.data().map((e) => (e.employeeId === emp.employeeId ? emp : e)));
  }
  remove(id: string) { this.save(this.data().filter((e) => e.employeeId !== id)); }

  private save(list: Employee[]) {
    localStorage.setItem('teamx-v2', JSON.stringify(list));
    this.data.set(list);
  }
}
