import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MenuService } from '../../Services/menu.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule,MatIconModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  isSearchExpanded = signal(false);

  constructor(public menuService: MenuService) {}

  toggleMobileMenu() {
    this.menuService.toggleMobileMenu();
  }

  toggleSearchExpanded() {
    this.isSearchExpanded.set(!this.isSearchExpanded());
  }

  closeSearch() {
    this.isSearchExpanded.set(false);
  }
}