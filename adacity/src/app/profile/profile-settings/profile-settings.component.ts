import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-profile-settings',
  templateUrl: './profile-settings.component.html',
  styleUrl: './profile-settings.component.scss'
})
export class ProfileSettingsComponent {
  items: MenuItem[] | undefined;
  activeItem: MenuItem | undefined;


  ngOnInit(): void {
    this.items = [
      { label: 'Preferences', icon: '' },
      { label: 'Lorem Ipsum', icon: '' },
      
    ];
    this.activeItem = this.items[0];
    
  }

  onActiveItemChange(event: MenuItem) {
    this.activeItem = event;
  }
}
