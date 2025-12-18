import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Employee {
  id: string;
  name: string;
  title: string;
  status: 'middle' | 'senior' | 'junior';
  avatar: string;
  backlogTasks: number;
  inProgressTasks: number;
  inReviewTasks: number;
  isHighlighted?: boolean;
}

@Component({
  selector: 'app-employee-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-card.component.html',
  styleUrl: './employee-card.component.css'
})
export class EmployeeCardComponent {
  @Input() employee!: Employee;

  capitalizeStatus(status: string): string {
    return status.charAt(0).toUpperCase() + status.slice(1);
  }
  getTaskCompletionPercentage(): number {
    const totalTasks = 
      this.employee.backlogTasks + 
      this.employee.inProgressTasks + 
      this.employee.inReviewTasks;
    
    if (totalTasks === 0) return 0;
    return Math.round((this.employee.inReviewTasks / totalTasks) * 100);
  }
  getProgressBorderStyle(): any {
    const percentage = this.getTaskCompletionPercentage();
    const angle = (percentage / 100) * 360;
    
    return {
      'background': `conic-gradient(#3F8CFF 0deg ${angle}deg, #f3f4f6 ${angle}deg 360deg)`
    };
  }
}
