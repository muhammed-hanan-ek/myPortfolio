import { Component, AfterViewInit, ElementRef, QueryList, ViewChildren, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { APP_DATA } from '../../../core/data/app.data';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="py-24 bg-secondary">
      <div class="container mx-auto px-6 md:px-12">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <p class="text-highlight font-bold text-sm uppercase tracking-[0.2em] mb-3">My Work</p>
            <h2 class="text-4xl md:text-5xl font-bold">Featured Projects</h2>
          </div>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div *ngFor="let project of data.projects; let i = index"
               #projectCard
               (mousemove)="onTilt($event, projectCard)"
               (mouseleave)="onTiltReset(projectCard)"
               style="transform-style: preserve-3d;"
               class="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 cursor-pointer">

            <!-- Project image placeholder -->
            <div class="aspect-[16/10] bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
              <div class="absolute inset-0 bg-gradient-to-br"
                   [style.background]="getGradient(i)"></div>

              <!-- Hover overlay -->
              <div class="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-8 z-10">
                <div class="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 w-full">
                  <p class="text-white/70 text-xs font-bold uppercase tracking-widest mb-3">{{project.tech.join(' · ')}}</p>
                  <div class="flex gap-3">
                    <a [href]="project.github"
                       class="flex-1 py-2.5 bg-white/10 backdrop-blur-md text-white text-sm font-bold text-center rounded-xl hover:bg-white hover:text-primary transition-all">
                      GitHub
                    </a>
                    <a [href]="project.demo"
                       class="flex-1 py-2.5 bg-highlight text-white text-sm font-bold text-center rounded-xl hover:bg-highlight/90 transition-all">
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>

              <!-- Icon -->
              <div class="w-full h-full flex items-center justify-center">
                <div class="w-16 h-16 rounded-2xl bg-white/30 backdrop-blur-md flex items-center justify-center text-white text-3xl font-bold">
                  {{project.title[0]}}
                </div>
              </div>
            </div>

            <div class="p-8">
              <h3 class="text-lg font-bold mb-2 group-hover:text-highlight transition-colors">{{project.title}}</h3>
              <p class="text-textDark/50 text-sm leading-relaxed">{{project.description}}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProjectsComponent {
  data = APP_DATA;
  private isBrowser: boolean;

  private gradients = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  getGradient(i: number): string {
    return this.gradients[i % this.gradients.length];
  }

  async onTilt(event: MouseEvent, element: HTMLElement) {
    if (!this.isBrowser) return;
    const { gsap } = await import('gsap');
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / rect.height) * 12;
    const rotateY = ((rect.width / 2 - x) / rect.width) * 12;

    gsap.to(element, {
      rotateX, rotateY,
      transformPerspective: 800,
      duration: 0.4,
      ease: 'power2.out'
    });
  }

  async onTiltReset(element: HTMLElement) {
    if (!this.isBrowser) return;
    const { gsap } = await import('gsap');
    gsap.to(element, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power2.out' });
  }
}
