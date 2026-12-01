import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  /** On the home page the footer opens with the contact invitation and is the Contact section. */
  @Input() contact = false;

  readonly links = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rohanfredriksson/' },
    { label: 'GitHub', href: 'https://github.com/RohanFredriksson' }
  ];
}
