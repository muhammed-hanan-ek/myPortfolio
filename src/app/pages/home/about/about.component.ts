import { Component, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { APP_DATA } from '../../../core/data/app.data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="py-28 bg-secondary">
      <div class="container mx-auto px-6 md:px-12">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <!-- Profile Image Side -->
          <div class="relative group">
            <div
              class="absolute -inset-6 bg-highlight/10 rounded-[3rem] blur-3xl group-hover:bg-highlight/20 transition-all duration-700"
            ></div>
            <div
              class="relative aspect-square max-w-sm mx-auto rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-slate-200 to-slate-100 shadow-2xl border border-white"
            >
              <div class="w-full h-full flex items-center justify-center">
                <img
                  src="img.jpg"
                  alt="Muhammed Hanan image"
                  class="w-full mb-32 text-slate-300"
                />
              </div>
            </div>

            <!-- Floating stat card -->
            <div
              class="absolute -bottom-6 -right-6 glass rounded-2xl p-6 shadow-2xl border border-white/60"
            >
              <p class="text-3xl font-extrabold text-primary">2+</p>
              <p class="text-xs text-textDark/50 uppercase tracking-widest font-bold">
                Years of Experience
              </p>
            </div>
            <!-- Floating badge -->
            <div
              class="absolute -top-4 -left-4 glass rounded-2xl px-5 py-3 shadow-xl border border-white/60"
            >
              <p class="text-sm font-bold text-highlight">&#10003; Open to Work</p>
            </div>
          </div>

          <!-- Content Side -->
          <div>
            <p class="text-highlight font-bold text-sm uppercase tracking-[0.2em] mb-3">Who I Am</p>
            <h2 class="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">
              Passionate about <br /><span class="text-gradient">building the web</span>
            </h2>
            <p class="text-lg text-textDark/60 mb-10 leading-relaxed">
              {{ data.about.intro }}
            </p>

            <!-- Capability Cards -->
            <div class="grid grid-cols-2 gap-4 mb-12">
              <div
                *ngFor="let card of data.about.cards"
                class="group p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-highlight/30 hover:shadow-lg transition-all duration-300 cursor-default"
              >
                <div
                  class="w-10 h-10 rounded-xl bg-highlight/5 flex items-center justify-center text-highlight mb-4 group-hover:bg-highlight group-hover:text-white transition-all duration-300"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 class="font-bold text-sm text-primary">{{ card.title }}</h3>
              </div>
            </div>

            <!-- Stats row -->
            <div class="flex flex-wrap gap-6 sm:gap-10 pt-8 border-t border-slate-100">
              <div *ngFor="let stat of data.about.highlights">
                <p class="text-3xl font-extrabold text-primary">{{ stat.value }}</p>
                <p class="text-xs text-textDark/40 uppercase tracking-widest font-semibold mt-1">
                  {{ stat.label }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class AboutComponent {
  data = APP_DATA;
}
