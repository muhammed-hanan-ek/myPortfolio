import { Component, OnInit, PLATFORM_ID, Inject, ElementRef } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';

@Component({
  selector: 'app-preloader',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div #preloaderEl
         class="fixed inset-0 z-[100] bg-primary flex flex-col items-center justify-center"
         style="transition: transform 0.9s cubic-bezier(0.76, 0, 0.24, 1);">
      <div class="text-center">
        <div class="overflow-hidden mb-8">
          <h1 #logoEl class="text-white text-5xl font-extrabold tracking-tighter"
              style="transform: translateY(100%); transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);">
            HANAN<span class="text-highlight">.</span>
          </h1>
        </div>
        <div class="w-48 h-[2px] bg-white/10 relative overflow-hidden mx-auto">
          <div #progressEl class="absolute top-0 left-0 h-full bg-highlight"
               style="width: 0%; transition: width 1.2s ease-in-out;"></div>
        </div>
      </div>
    </div>
  `
})
export class PreloaderComponent implements OnInit {
  private isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private el: ElementRef
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    if (!this.isBrowser) return;

    // Use pure CSS transitions to avoid GSAP SSR issues
    setTimeout(() => {
      const logo = this.el.nativeElement.querySelector('h1');
      const progress = this.el.nativeElement.querySelector('[style*="width: 0%"]');
      const preloader = this.el.nativeElement.querySelector('div');

      if (logo) logo.style.transform = 'translateY(0)';

      setTimeout(() => {
        if (progress) progress.style.width = '100%';
      }, 300);

      setTimeout(() => {
        if (preloader) preloader.style.transform = 'translateY(-100%)';
        setTimeout(() => {
          if (preloader) preloader.style.display = 'none';
        }, 1000);
      }, 2000);
    }, 100);
  }
}
