import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

export const MAKE_TEN_APP_STORE_URL = 'https://apps.apple.com/us/app/make-ten/id6784924394';

/** Links between the Make Ten pages, shown at the top of each one. */
@Component({
  selector: 'app-make-ten-nav',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './make-ten-nav.component.html',
  styleUrl: './make-ten-nav.component.scss'
})
export class MakeTenNavComponent {
  readonly appStoreUrl = MAKE_TEN_APP_STORE_URL;

  readonly pages = [
    { label: 'Solver', path: '/make-ten' },
    { label: 'Support', path: '/make-ten/support' },
    { label: 'Privacy policy', path: '/make-ten/privacy-policy' }
  ];
}
