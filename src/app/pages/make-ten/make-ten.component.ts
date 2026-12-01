import { Component } from '@angular/core';

import { FooterComponent } from '../../components/footer/footer.component';
import { HeaderComponent } from '../../components/header/header.component';
import { HoverGifComponent } from '../../components/hover-gif/hover-gif.component';
import { MAKE_TEN_APP_STORE_URL, MakeTenNavComponent } from '../../components/make-ten-nav/make-ten-nav.component';
import { compute } from '../../modules/compute';
import { formatExpression } from '../../modules/format-expression';

@Component({
  selector: 'app-make-ten-page',
  imports: [HeaderComponent, FooterComponent, HoverGifComponent, MakeTenNavComponent],
  templateUrl: './make-ten.component.html',
  styleUrl: './make-ten.component.scss'
})
export class MakeTenComponent {
  readonly appStoreUrl = MAKE_TEN_APP_STORE_URL;

  /** The digits entered so far, at most four. */
  code = '';
  /** The solution for a complete code, ready to show, or null when there is none. */
  answer: string | null = null;
  /** Set when someone leaves the field part-way through a number, so the hint doesn't nag while they type. */
  showHint = false;

  onInput(input: HTMLInputElement): void {
    // Filter before trimming to four, so a pasted "5 6 7 8" keeps all its digits.
    const digits = input.value.replace(/\D/g, '').slice(0, 4);
    // Write back every time: if the digits didn't change, Angular wouldn't redraw a stray letter away.
    input.value = digits;
    this.code = digits;
    if (digits.length === 4 || digits.length === 0) this.showHint = false;

    const solution = digits.length === 4 ? compute(digits) : null;
    this.answer = solution === null ? null : formatExpression(solution);
  }

  onBlur(): void {
    this.showHint = this.code.length > 0 && this.code.length < 4;
  }
}
