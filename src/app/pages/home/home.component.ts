import { Component, OnInit, AfterViewInit, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { HeroComponent } from './hero/hero.component';
import { AboutComponent } from './about/about.component';
import { SkillsComponent } from './skills/skills.component';
import { ProjectsComponent } from './projects/projects.component';
import { ExperienceComponent } from './experience/experience.component';
import { ContactComponent } from './contact/contact.component';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { PreloaderComponent } from '../../shared/components/preloader/preloader.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    FooterComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ProjectsComponent,
    ExperienceComponent,
    ContactComponent,
    PreloaderComponent
  ],
  template: `
    <app-preloader></app-preloader>
    <app-navbar></app-navbar>
    <main class="relative">
      <section id="home"><app-hero></app-hero></section>
      <section id="about"><app-about></app-about></section>
      <section id="skills"><app-skills></app-skills></section>
      <section id="projects"><app-projects></app-projects></section>
      <section id="experience"><app-experience></app-experience></section>
      <section id="contact"><app-contact></app-contact></section>
    </main>
    <app-footer></app-footer>
  `
})
export class HomeComponent implements OnInit, AfterViewInit {
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    if (this.isBrowser) {
      this.initSmoothScroll();
    }
  }

  ngAfterViewInit() {
    if (this.isBrowser) {
      this.initScrollAnimations();
    }
  }

  private async initSmoothScroll() {
    const { default: Lenis } = await import('lenis');
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    // Global click listener for anchor links to use Lenis smooth scrolling
    document.body.addEventListener('click', (e: Event) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (anchor) {
        const href = anchor.getAttribute('href');
        // Check if it's an internal hash link
        if (href && href.startsWith('#') && href.length > 1) {
          e.preventDefault();
          lenis.scrollTo(href, { offset: -80 }); // Offset for sticky navbar
        }
      }
    });
  }

  private async initScrollAnimations() {
    const { gsap } = await import('gsap');
    const { ScrollTrigger } = await import('gsap/ScrollTrigger');
    gsap.registerPlugin(ScrollTrigger);

    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      gsap.from(section, {
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: 'power3.out'
      });
    });
  }
}
