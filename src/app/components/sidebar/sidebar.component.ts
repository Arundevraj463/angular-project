import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive} from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MenuService } from '../../Services/menu.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, MatIconModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  constructor(public menuService: MenuService) {}

  get isMobileMenuOpen() {
    return this.menuService.isMobileMenuOpen();
  }

  closeMobileMenu() {
    this.menuService.closeMobileMenu();
  }
}
