import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { APP_DATA } from '../../../core/data/app.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="bg-primary text-white">
      <div class="container mx-auto px-6 md:px-12 py-16">
        <div class="grid md:grid-cols-3 gap-12 mb-16">
          <!-- Brand -->
          <div>
            <a href="#home" class="text-3xl font-extrabold tracking-tighter">
              HANAN<span class="text-highlight">.</span>
            </a>
            <p class="mt-4 text-white/40 text-sm leading-relaxed max-w-xs">
              Full Stack Developer crafting modern digital experiences with Angular, MERN and cutting-edge UI engineering.
            </p>
            <!-- Social Links -->
            <div class="flex gap-3 mt-6">
              <a [href]="data.contact.social.linkedin"
                 class="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-highlight hover:border-highlight transition-all">
                <svg class="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a [href]="data.contact.social.github"
                 class="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-highlight hover:border-highlight transition-all">
                <svg class="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
              </a>
              <a [href]="'mailto:' + data.contact.email"
                 class="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-highlight hover:border-highlight transition-all">
                <svg class="w-4 h-4 stroke-white fill-none" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </a>
            </div>
          </div>

          <!-- Quick Links -->
          <div>
            <h4 class="font-bold text-sm uppercase tracking-widest text-white/40 mb-6">Navigation</h4>
            <ul class="space-y-3">
              <li *ngFor="let item of navItems">
                <a [href]="'#' + item.toLowerCase()"
                   class="text-white/60 hover:text-white hover:pl-2 transition-all text-sm font-medium">
                  {{item}}
                </a>
              </li>
            </ul>
          </div>

          <!-- Contact Info -->
          <div>
            <h4 class="font-bold text-sm uppercase tracking-widest text-white/40 mb-6">Contact</h4>
            <ul class="space-y-4">
              <li class="flex items-center gap-3 text-sm text-white/60">
                <svg class="w-4 h-4 text-highlight flex-shrink-0 stroke-current fill-none" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                {{data.contact.email}}
              </li>
              <li class="flex items-center gap-3 text-sm text-white/60">
                <svg class="w-4 h-4 text-highlight flex-shrink-0 stroke-current fill-none" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                {{data.contact.location}}
              </li>
            </ul>
          </div>
        </div>

        <!-- Bottom bar -->
        <div class="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p class="text-white/30 text-sm">
            &copy; {{year}} Muhammed Hanan EK. All rights reserved.
          </p>
          <p class="text-white/20 text-xs">
            Built with Angular 19 · Three.js · GSAP · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
  year = new Date().getFullYear();
  data = APP_DATA;
  navItems = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];
}
