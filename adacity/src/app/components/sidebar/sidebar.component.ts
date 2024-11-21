import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Sidebar } from 'primeng/sidebar';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent implements OnInit {
  @ViewChild('sidebarRef') sidebarRef!: Sidebar;
  @Input() activeEl: string = ''; // Default active item
  pageTitle: string = 'Adacity';  // Default title

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Initialize sidebar if present
    if (this.sidebarRef) {
      this.sidebarRef.initialized = true;
    }

    // Handle initial route
    this.updateActiveItemAndTitle(this.router.url);

    // Subscribe to route changes
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.updateActiveItemAndTitle(event.urlAfterRedirects);
      }
    });
  }

  updateActiveItemAndTitle(currentRoute: string): void {
    if (currentRoute.startsWith('/adacity/dashboard/home')) {
      this.activeEl = 'dashboard';
      this.pageTitle = 'Dashboard';
    } else if (currentRoute.startsWith('/adacity/catalog/home')) {
      this.activeEl = 'catalog';
      this.pageTitle = 'Catalog';
    } else if (currentRoute.startsWith('/adacity/active-orders/home')) {
      this.activeEl = 'active-orders';
      this.pageTitle = 'Orders';
    } else if (currentRoute.startsWith('/adacity/archive-orders/home')) {
      this.activeEl = 'archive-orders';
      this.pageTitle = 'Archive Orders';
    } else if (currentRoute.startsWith('/adacity/automation/home')) {
      this.activeEl = 'automation';
      this.pageTitle = 'Automation';
    } else if (currentRoute.startsWith('/adacity/automation/home')) {
      this.activeEl = 'active-orders';
      this.pageTitle = 'Orders';
    }else if (currentRoute.startsWith('/adacity/automation/home')) {
      this.activeEl = 'active-orders';
      this.pageTitle = 'Orders';
    }else if (currentRoute.startsWith('/adacity/active-orders/review-order')) {
      this.activeEl = 'active-orders';
      this.pageTitle = 'Orders';
    }else if (currentRoute.startsWith('/adacity/active-orders/add-new-order')) {
      this.activeEl = 'active-orders';
      this.pageTitle = 'Orders';
    }else if (currentRoute.startsWith('/adacity/profile/profile-settings')){
      this.pageTitle = 'Settings';
    }
  }

}
