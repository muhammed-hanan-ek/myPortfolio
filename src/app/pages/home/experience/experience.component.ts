import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { APP_DATA } from '../../../core/data/app.data';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="py-28 bg-white relative overflow-hidden">
      <!-- Decorative background blobs -->
      <div class="absolute top-0 right-0 w-96 h-96 bg-highlight/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>

      <div class="container mx-auto px-6 md:px-12 relative z-10">
        <div class="text-center mb-20">
          <p class="text-highlight font-bold text-sm uppercase tracking-[0.2em] mb-3">My Path</p>
          <h2 class="text-4xl md:text-5xl font-extrabold">Experience & Journey</h2>
        </div>

        <div class="max-w-4xl mx-auto">
          <!-- Timeline wrapper -->
          <div class="relative">
            <!-- Center line (hidden on mobile) -->
            <div class="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-slate-200 to-transparent -translate-x-1/2"></div>

            <div class="space-y-16">
              <div *ngFor="let item of data.experience; let i = index"
                   class="relative flex flex-col md:flex-row md:items-center group">

                <!-- Left card (even items) -->
                <div *ngIf="i % 2 === 0"
                     class="w-full md:w-[calc(50%-2.5rem)] md:mr-auto md:pr-8">
                  <div class="p-8 bg-secondary rounded-3xl border border-slate-100 group-hover:border-highlight/30 group-hover:shadow-xl group-hover:shadow-highlight/5 transition-all duration-400">
                    <span class="inline-block px-3 py-1 bg-highlight/10 text-highlight text-xs font-bold rounded-full mb-4 uppercase tracking-widest">
                      {{item.period}}
                    </span>
                    <h3 class="text-xl font-extrabold text-primary mb-1">{{item.role}}</h3>
                    <p class="font-semibold text-highlight mb-4 text-sm">@ {{item.company}}</p>
                    <p class="text-sm text-textDark/50 leading-relaxed">{{item.description}}</p>
                  </div>
                </div>

                <!-- Timeline Node (center) -->
                <div class="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 items-center justify-center z-10">
                  <div class="w-4 h-4 bg-white border-4 border-highlight rounded-full group-hover:scale-125 group-hover:bg-highlight transition-all duration-300 shadow-lg shadow-highlight/30"></div>
                </div>

                <!-- Right card (odd items) -->
                <div *ngIf="i % 2 !== 0"
                     class="w-full md:w-[calc(50%-2.5rem)] md:ml-auto md:pl-8">
                  <div class="p-8 bg-secondary rounded-3xl border border-slate-100 group-hover:border-highlight/30 group-hover:shadow-xl group-hover:shadow-highlight/5 transition-all duration-400">
                    <span class="inline-block px-3 py-1 bg-highlight/10 text-highlight text-xs font-bold rounded-full mb-4 uppercase tracking-widest">
                      {{item.period}}
                    </span>
                    <h3 class="text-xl font-extrabold text-primary mb-1">{{item.role}}</h3>
                    <p class="font-semibold text-highlight mb-4 text-sm">@ {{item.company}}</p>
                    <p class="text-sm text-textDark/50 leading-relaxed">{{item.description}}</p>
                  </div>
                </div>

                <!-- Mobile-only left card for odd items -->
                <div *ngIf="i % 2 !== 0"
                     class="md:hidden w-full">
                  <!-- Already rendered above, just ensure mobile is visible -->
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ExperienceComponent {
  data = APP_DATA;
}
