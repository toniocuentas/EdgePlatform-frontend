import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss'
})
export class ButtonComponent {
  @Input() classList: Array<string> = [];
  @Input() label: string = '';
  @Input() type: string = 'button';
  @Input() route: string | undefined;
  constructor(private _router: Router) { }

  navigateByRoute() {
    if (!!this.route)
      this._router.navigateByUrl(this.route);
  }
}
