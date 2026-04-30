import { Component, HostListener, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav [class.glass]="isScrolled"
         [class.shadow-sm]="isScrolled"
         class="fixed top-0 left-0 w-full z-50 transition-all duration-500 py-5 px-6 md:px-12 flex justify-between items-center">

      <!-- Logo -->
      <a href="#home" class="logo font-extrabold text-2xl tracking-tighter text-primary select-none">
        HANAN<span class="text-highlight">.</span>
      </a>

      <!-- Desktop Menu -->
      <ul class="hidden md:flex gap-1">
        <li *ngFor="let item of menuItems">
          <a [href]="'#' + item.toLowerCase()"
             class="px-4 py-2 rounded-lg text-sm font-semibold text-textDark/60 hover:text-primary hover:bg-slate-100 transition-all">
            {{item}}
          </a>
        </li>
      </ul>

      <!-- Desktop CTA -->
      <a href="#contact" class="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/10">
        Hire Me
      </a>

      <!-- Mobile Toggle -->
      <button (click)="toggleMenu()"
              class="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-secondary text-primary">
        <svg *ngIf="!isMenuOpen" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg *ngIf="isMenuOpen" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

    </nav>

    <!-- Mobile Menu Overlay (Moved outside nav to prevent clipping when nav has backdrop-blur) -->
    <div *ngIf="isMenuOpen"
         class="fixed inset-0 z-[60] bg-slate-900/95 backdrop-blur-2xl flex flex-col items-center justify-center md:hidden transition-all duration-300 overflow-hidden">
      
      <!-- Close Button -->
      <button (click)="toggleMenu()"
              class="absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-highlight transition-all z-50">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <!-- Ambient Background Glows -->
      <div class="absolute top-10 right-10 w-72 h-72 bg-highlight/30 rounded-full blur-[80px] pointer-events-none"></div>
      <div class="absolute bottom-10 left-10 w-80 h-80 bg-blue-600/20 rounded-full blur-[80px] pointer-events-none"></div>

      <div class="flex flex-col items-center gap-8 relative z-10 w-full px-8">
        <a *ngFor="let item of menuItems"
           [href]="'#' + item.toLowerCase()"
           (click)="toggleMenu()"
           class="text-4xl font-extrabold text-white/70 hover:text-white transition-all transform hover:scale-110 tracking-tight">
          {{item}}
        </a>
        
        <div class="w-16 h-1 bg-white/10 rounded-full my-4"></div>

        <a href="#contact" (click)="toggleMenu()"
           class="w-full max-w-[280px] py-4 bg-highlight text-white text-center rounded-2xl font-bold text-lg shadow-[0_0_40px_-10px_rgba(59,130,246,0.6)] hover:bg-blue-500 transition-all transform hover:-translate-y-1 border border-highlight/50">
          Let's Talk
        </a>
      </div>
    </div>
  `
})
export class NavbarComponent {
  isScrolled = false;
  isMenuOpen = false;
  menuItems = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (this.isBrowser) {
      this.isScrolled = window.scrollY > 50;
    }
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    if (this.isBrowser) {
      document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
    }
  }
}
