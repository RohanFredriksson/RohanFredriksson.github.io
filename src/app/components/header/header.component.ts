import { AfterViewInit, Component, Input, OnDestroy, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface NavSection {
  label: string;
  id: string;
}

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements AfterViewInit, OnDestroy {
  @Input() sections: NavSection[] = [];

  /** The section currently under the header, marked in the nav. */
  readonly activeId = signal<string | null>(null);
  /** On a page with sections, the wordmark waits until the page's own title has scrolled away. */
  readonly brandHidden = signal(false);

  private observers: IntersectionObserver[] = [];

  ngAfterViewInit(): void {
    if (this.sections.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const title = document.querySelector('h1');
    if (title) {
      this.brandHidden.set(true);
      const titleObserver = new IntersectionObserver(
        ([entry]) => this.brandHidden.set(entry.isIntersecting),
        { rootMargin: '-64px 0px 0px 0px' }
      );
      titleObserver.observe(title);
      this.observers.push(titleObserver);
    }

    // A section is current while it crosses a line just below the header.
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.activeId.set(entry.target.id);
          else if (this.activeId() === entry.target.id) this.activeId.set(null);
        }
      },
      { rootMargin: '-72px 0px -70% 0px' }
    );
    for (const section of this.sections) {
      const element = document.getElementById(section.id);
      if (element) sectionObserver.observe(element);
    }
    this.observers.push(sectionObserver);
  }

  ngOnDestroy(): void {
    this.observers.forEach((observer) => observer.disconnect());
  }
}
