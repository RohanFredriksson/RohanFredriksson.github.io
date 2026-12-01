import { Component, ElementRef, Input, ViewChild, signal } from '@angular/core';

/**
 * A still frame that plays its animation (GIF, animated WebP or muted MP4) while hovered. The animation is only
 * downloaded on the first hover, so touch devices and visitors who never hover don't pay for it, and the still stays
 * up until the animation can actually show.
 */
@Component({
  selector: 'app-hover-gif',
  imports: [],
  templateUrl: './hover-gif.component.html',
  styleUrl: './hover-gif.component.scss'
})
export class HoverGifComponent {
  @Input({ required: true }) animationSrc!: string;
  @Input({ required: true }) frameSrc!: string;
  @Input({ required: true }) alt!: string;
  /** Load the still lazily; turn off for frames that are on the first screen. */
  @Input() lazy = true;

  @ViewChild('video') private video?: ElementRef<HTMLVideoElement>;

  /** The animation has been asked for at least once. */
  readonly requested = signal(false);
  /** The animation has loaded enough to show. */
  readonly ready = signal(false);
  readonly hovering = signal(false);

  get isVideo(): boolean {
    return this.animationSrc.endsWith('.mp4');
  }

  play(): void {
    this.hovering.set(true);
    const video = this.video?.nativeElement;
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
    // On the first hover the element doesn't exist yet; it's created with autoplay and starts by itself.
    this.requested.set(true);
  }

  onPlaying(video: HTMLVideoElement): void {
    this.ready.set(true);
    // The pointer may have left while the video was still loading.
    if (!this.hovering()) video.pause();
  }

  pause(): void {
    this.hovering.set(false);
    this.video?.nativeElement.pause();
  }
}
