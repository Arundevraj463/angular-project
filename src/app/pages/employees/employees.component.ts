import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { EmployeeCardComponent, Employee } from '../../components/employee-card/employee-card.component';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule, EmployeeCardComponent, MatIconModule],
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.css'
})
export class EmployeesComponent {
  activeTab = signal<'list' | 'activity'>('activity');
  currentPage = signal(1);
  itemsPerPage = 10;

  employees: Employee[] = [
    {
      id: '1',
      name: 'Shawn Stone',
      title: 'UI/UX Designer',
      status: 'middle',
      avatar: 'assets/avatars/shawn.png',
      backlogTasks: 0,
      inProgressTasks: 16,
      inReviewTasks: 6,
      isHighlighted: false
    },
    {
      id: '2',
      name: 'Randy Delgado',
      title: 'UI/UX Designer',
      status: 'senior',
      avatar: 'assets/avatars/randy.png',
      backlogTasks: 1,
      inProgressTasks: 20,
      inReviewTasks: 2,
      isHighlighted: false
    },
    {
      id: '3',
      name: 'Emily Tyler',
      title: 'Copywriter',
      status: 'middle',
      avatar: 'assets/avatars/emily.png',
      backlogTasks: 0,
      inProgressTasks: 20,
      inReviewTasks: 2,
      isHighlighted: false
    },
    {
      id: '4',
      name: 'Louis Castro',
      title: 'Copywriter',
      status: 'senior',
      avatar: 'assets/avatars/louis.png',
      backlogTasks: 1,
      inProgressTasks: 20,
      inReviewTasks: 2,
      isHighlighted: false
    },
    {
      id: '5',
      name: 'Millie Harvey',
      title: 'Android Developer',
      status: 'junior',
      avatar: 'assets/avatars/millie.png',
      backlogTasks: 1,
      inProgressTasks: 14,
      inReviewTasks: 3,
      isHighlighted: false
    },
    {
      id: '6',
      name: 'Ethel Weber',
      title: 'Copywriter',
      status: 'middle',
      avatar: 'assets/avatars/ethel.png',
      backlogTasks: 0,
      inProgressTasks: 8,
      inReviewTasks: 6,
      isHighlighted: true
    },
    {
      id: '7',
      name: 'Charlie Palmer',
      title: 'Copywriter',
      status: 'junior',
      avatar: 'assets/avatars/charlie.png',
      backlogTasks: 1,
      inProgressTasks: 20,
      inReviewTasks: 2,
      isHighlighted: false
    },
    {
      id: '8',
      name: 'Pearl Sims',
      title: 'Project Manager',
      status: 'middle',
      avatar: 'assets/avatars/pearl.png',
      backlogTasks: 0,
      inProgressTasks: 4,
      inReviewTasks: 6,
      isHighlighted: true
    },
    {
      id: '9',
      name: 'Maria Garcia',
      title: 'Frontend Developer',
      status: 'senior',
      avatar: '',
      backlogTasks: 2,
      inProgressTasks: 15,
      inReviewTasks: 4,
      isHighlighted: false
    },
    {
      id: '10',
      name: 'James Wilson',
      title: 'Backend Developer',
      status: 'senior',
      avatar: '',
      backlogTasks: 0,
      inProgressTasks: 18,
      inReviewTasks: 3,
      isHighlighted: false
    },
    {
      id: '11',
      name: 'Sarah Johnson',
      title: 'QA Engineer',
      status: 'junior',
      avatar: '',
      backlogTasks: 3,
      inProgressTasks: 12,
      inReviewTasks: 5,
      isHighlighted: false
    },
    {
      id: '12',
      name: 'Michael Brown',
      title: 'DevOps Engineer',
      status: 'senior',
      avatar: '',
      backlogTasks: 1,
      inProgressTasks: 10,
      inReviewTasks: 2,
      isHighlighted: false
    },
    {
      id: '13',
      name: 'Jessica Lee',
      title: 'Product Manager',
      status: 'senior',
      avatar: '',
      backlogTasks: 0,
      inProgressTasks: 8,
      inReviewTasks: 1,
      isHighlighted: false
    },
    {
      id: '14',
      name: 'David Martinez',
      title: 'UI/UX Designer',
      status: 'junior',
      avatar: '',
      backlogTasks: 2,
      inProgressTasks: 14,
      inReviewTasks: 4,
      isHighlighted: false
    },
    {
      id: '15',
      name: 'Lisa Anderson',
      title: 'Copywriter',
      status: 'middle',
      avatar: '',
      backlogTasks: 1,
      inProgressTasks: 10,
      inReviewTasks: 3,
      isHighlighted: false
    },
    {
      id: '16',
      name: 'Robert Taylor',
      title: 'Frontend Developer',
      status: 'senior',
      avatar: '',
      backlogTasks: 0,
      inProgressTasks: 16,
      inReviewTasks: 2,
      isHighlighted: false
    },
    {
      id: '17',
      name: 'Amanda White',
      title: 'Backend Developer',
      status: 'junior',
      avatar: '',
      backlogTasks: 3,
      inProgressTasks: 11,
      inReviewTasks: 5,
      isHighlighted: false
    },
    {
      id: '18',
      name: 'Christopher Davis',
      title: 'UI/UX Designer',
      status: 'middle',
      avatar: '',
      backlogTasks: 0,
      inProgressTasks: 13,
      inReviewTasks: 4,
      isHighlighted: false
    },
    {
      id: '19',
      name: 'Jennifer Miller',
      title: 'Project Manager',
      status: 'senior',
      avatar: '',
      backlogTasks: 1,
      inProgressTasks: 9,
      inReviewTasks: 2,
      isHighlighted: false
    },
    {
      id: '20',
      name: 'Matthew Thompson',
      title: 'QA Engineer',
      status: 'junior',
      avatar: '',
      backlogTasks: 2,
      inProgressTasks: 11,
      inReviewTasks: 3,
      isHighlighted: false
    },
    {
      id: '21',
      name: 'Elizabeth Garcia',
      title: 'Frontend Developer',
      status: 'senior',
      avatar: '',
      backlogTasks: 0,
      inProgressTasks: 15,
      inReviewTasks: 3,
      isHighlighted: false
    },
    {
      id: '22',
      name: 'Daniel Rodriguez',
      title: 'Backend Developer',
      status: 'middle',
      avatar: '',
      backlogTasks: 1,
      inProgressTasks: 12,
      inReviewTasks: 4,
      isHighlighted: false
    },
    {
      id: '23',
      name: 'Michelle Martinez',
      title: 'UI/UX Designer',
      status: 'junior',
      avatar: '',
      backlogTasks: 2,
      inProgressTasks: 13,
      inReviewTasks: 5,
      isHighlighted: false
    },
    {
      id: '24',
      name: 'Joseph Wilson',
      title: 'DevOps Engineer',
      status: 'senior',
      avatar: '',
      backlogTasks: 1,
      inProgressTasks: 8,
      inReviewTasks: 2,
      isHighlighted: false
    },
    {
      id: '25',
      name: 'Angela Davis',
      title: 'Product Manager',
      status: 'middle',
      avatar: '',
      backlogTasks: 0,
      inProgressTasks: 6,
      inReviewTasks: 1,
      isHighlighted: false
    },
    {
      id: '26',
      name: 'Thomas Anderson',
      title: 'Copywriter',
      status: 'junior',
      avatar: '',
      backlogTasks: 1,
      inProgressTasks: 9,
      inReviewTasks: 3,
      isHighlighted: false
    },
    {
      id: '27',
      name: 'Sandra Taylor',
      title: 'QA Engineer',
      status: 'senior',
      avatar: '',
      backlogTasks: 2,
      inProgressTasks: 10,
      inReviewTasks: 4,
      isHighlighted: false
    },
    {
      id: '28',
      name: 'Kenneth Thomas',
      title: 'Frontend Developer',
      status: 'middle',
      avatar: '',
      backlogTasks: 0,
      inProgressTasks: 14,
      inReviewTasks: 2,
      isHighlighted: false
    }
  ];

  get paginatedEmployees(): Employee[] {
    const startIndex = (this.currentPage() - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.employees.slice(startIndex, endIndex);
  }

  get totalPages(): number {
    return Math.ceil(this.employees.length / this.itemsPerPage);
  }

  get paginationInfo(): string {
    const startIndex = (this.currentPage() - 1) * this.itemsPerPage + 1;
    const endIndex = Math.min(this.currentPage() * this.itemsPerPage, this.employees.length);
    return `${startIndex}-${endIndex} of ${this.employees.length}`;
  }

  nextPage(): void {
    if (this.currentPage() < this.totalPages) {
      this.currentPage.set(this.currentPage() + 1);
    }
  }

  previousPage(): void {
    if (this.currentPage() > 1) {
      this.currentPage.set(this.currentPage() - 1);
    }
  }
}
