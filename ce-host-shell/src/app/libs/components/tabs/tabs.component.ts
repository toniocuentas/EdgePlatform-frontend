import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.scss'
})
export class TabsComponent {
  @Input() items: any;
  @Input() activeItem: any;
  @Output() tabChange = new EventEmitter<any>();


  constructor() {
  }
  ngOnInit() {
  }

  closeTab(tab: any) {
    const index = this.items.indexOf(tab);
    if (index >= 0) {
      this.items.splice(index, 1);
      if (this.activeItem === tab) {
        this.activeItem = this.items.length > 0 ? this.items[0] : null;
      }
    }
  }
  changeTab(tab: any) {
    this.tabChange.emit(tab);
    const index = this.items.indexOf(tab);
    const activeItem = this.items.find((item: { active: any; }) => item.active);
    if (activeItem) {
      activeItem.active = false;
    }
    this.items[index].active = true;
    this.activeItem = tab;
  }

}
