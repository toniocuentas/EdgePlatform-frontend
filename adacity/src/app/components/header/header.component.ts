import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @Input() title: string = '';
  profileMenu: any = [{ name: 'M.A. Bell', code: 'Bell' }];
  constructor(private _router: Router) { }

  onChangeMenu($event: any) {
    if ($event?.value?.name == 'Settings') {
     this._router.navigate(['/account/account-setting']);
    }
  }
}
