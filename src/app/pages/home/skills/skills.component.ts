import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { APP_DATA } from '../../../core/data/app.data';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="py-24 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 md:px-12 relative z-10">
        <div class="text-center mb-20">
          <p class="text-highlight font-bold text-sm uppercase tracking-[0.2em] mb-3">What I Work With</p>
          <h2 class="text-4xl md:text-5xl font-bold">Technical Expertise</h2>
        </div>

        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <!-- Developer Workspace Image -->
          <div class="relative w-full max-w-lg mx-auto mb-8 lg:mb-0">
            <div class="absolute inset-0 bg-gradient-to-tr from-primary/10 to-highlight/10 rounded-3xl blur-3xl transform -rotate-6 scale-105"></div>
            <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Developer Workspace" class="relative z-10 w-full h-[250px] sm:h-[350px] md:h-[400px] object-cover drop-shadow-2xl rounded-2xl border-4 border-white">
          </div>

          <!-- Skill Tags with Icons -->
          <div class="space-y-10">
            <div *ngFor="let category of skillCategories">
              <h3 class="text-sm font-bold uppercase tracking-widest text-primary/40 mb-4">{{category.name}}</h3>
              <div class="flex flex-wrap gap-3">
                <span *ngFor="let skill of category.items"
                      class="flex items-center gap-2.5 px-5 py-2.5 bg-secondary rounded-full text-sm font-semibold border border-slate-100 hover:border-highlight/40 hover:bg-white hover:text-highlight transition-all cursor-default shadow-sm hover:shadow-md group">
                  <i [class]="skill.icon + ' text-lg opacity-80 group-hover:opacity-100 transition-opacity'"></i>
                  {{skill.name}}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class SkillsComponent {
  data = APP_DATA;

  skillCategories = [
    { name: 'Frontend', items: this.data.skills.frontend },
    { name: 'Backend', items: this.data.skills.backend },
    { name: 'Database', items: this.data.skills.database },
    { name: 'Tools & Workflow', items: this.data.skills.tools }
  ];
}
