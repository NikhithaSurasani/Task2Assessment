import { Pipe, PipeTransform } from '@angular/core';
import { Employee } from '../app/models/employee';


@Pipe({
  name: 'employeeFilter',
  standalone: true
})
export class EmployeeFilterPipe implements PipeTransform {

  transform(employees: Employee[], search: string, dept: string): Employee[] {
    return employees.filter(emp => {
      const matchName = emp.name.toLowerCase().includes(search.toLowerCase());
      const matchDept = dept ? emp.department === dept : true;
      return matchName && matchDept;
    });
  }
}