export interface Education { degree: string; institution: string; passingYear: number; percentage: number; }
export interface Employee {
  employeeId: string; gender: string; status: string; name: string; email: string; phone: string; dob: string;
  department: string; designation: string; salary: number; joiningDate: string;
  education: Education[];
}
