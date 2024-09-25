import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { Sidebar } from 'primeng/sidebar';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent implements OnInit {
  @ViewChild('sidebarRef') sidebarRef!: Sidebar;
  @Input() activeEl: string = 'catalog';
  ngOnInit(): void {
    console.log(this.activeEl)
    // this.sidebarRef.showCloseIcon = false;
    if (this.sidebarRef != null)
      this.sidebarRef.initialized = true;
  }
  closeCallback(e: any): void {
    this.sidebarRef.close(e);
  }
}
