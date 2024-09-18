import { Component, OnInit, ViewChild } from '@angular/core';
import { Sidebar } from 'primeng/sidebar';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent implements OnInit{
  @ViewChild('sidebarRef') sidebarRef!: Sidebar;

  ngOnInit(): void {
    // this.sidebarRef.showCloseIcon = false;
    this.sidebarRef.initialized = true;
  }
  closeCallback(e:any): void {
      this.sidebarRef.close(e);
  }
}
