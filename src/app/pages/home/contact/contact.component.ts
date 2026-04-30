import { Component, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { APP_DATA } from '../../../core/data/app.data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="py-20 md:py-28 bg-secondary">
      <div class="container mx-auto px-0 md:px-12">
        <div class="text-center mb-12 md:mb-16 px-6">
          <p class="text-highlight font-bold text-sm uppercase tracking-[0.2em] mb-3">Get In Touch</p>
          <h2 class="text-4xl md:text-5xl font-extrabold">Let's Work Together</h2>
        </div>

        <div class="max-w-6xl mx-auto bg-white rounded-none md:rounded-[2.5rem] shadow-2xl overflow-hidden grid lg:grid-cols-5">

          <!-- Left Panel -->
          <div class="lg:col-span-2 p-8 md:p-12 bg-primary text-white relative overflow-hidden flex flex-col justify-between">
            <div class="absolute top-0 right-0 w-64 h-64 bg-highlight/10 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3 pointer-events-none"></div>
            <div class="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>

            <div class="relative z-10">
              <h3 class="text-2xl font-extrabold mb-4">
                Ready to start <span class="text-highlight">something great?</span>
              </h3>
              <p class="text-white/50 text-sm leading-relaxed mb-10">
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>

              <div class="space-y-7">
                <div class="flex items-center gap-5">
                  <div class="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-highlight" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p class="text-xs text-white/30 uppercase tracking-widest font-bold mb-0.5">Email</p>
                    <p class="font-semibold text-sm">{{data.contact.email}}</p>
                  </div>
                </div>

                <div class="flex items-center gap-5">
                  <div class="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-highlight" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p class="text-xs text-white/30 uppercase tracking-widest font-bold mb-0.5">Location</p>
                    <p class="font-semibold text-sm">{{data.contact.location}}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Social Links -->
            <div class="relative z-10 mt-12 flex gap-3">
              <a [href]="data.contact.social.linkedin"
                 class="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-highlight hover:border-highlight transition-all">
                <svg class="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a [href]="data.contact.social.github"
                 class="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-highlight hover:border-highlight transition-all">
                <svg class="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
              </a>
            </div>
          </div>

          <!-- Right: Form -->
          <div class="lg:col-span-3 p-8 md:p-12">
            <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="space-y-6">
              <div class="grid md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-xs font-bold text-primary/40 uppercase tracking-widest mb-2">Name</label>
                  <input formControlName="name" type="text"
                         class="w-full px-5 py-3.5 bg-secondary border border-slate-100 rounded-xl focus:outline-none focus:border-highlight focus:ring-2 focus:ring-highlight/10 transition-all text-sm"
                         placeholder="John Doe">
                  <p *ngIf="contactForm.get('name')?.touched && contactForm.get('name')?.invalid"
                     class="text-red-400 text-xs mt-1">Name is required.</p>
                </div>
                <div>
                  <label class="block text-xs font-bold text-primary/40 uppercase tracking-widest mb-2">Email</label>
                  <input formControlName="email" type="email"
                         class="w-full px-5 py-3.5 bg-secondary border border-slate-100 rounded-xl focus:outline-none focus:border-highlight focus:ring-2 focus:ring-highlight/10 transition-all text-sm"
                         placeholder="john@example.com">
                  <p *ngIf="contactForm.get('email')?.touched && contactForm.get('email')?.invalid"
                     class="text-red-400 text-xs mt-1">Valid email is required.</p>
                </div>
              </div>
              <div>
                <label class="block text-xs font-bold text-primary/40 uppercase tracking-widest mb-2">Subject</label>
                <input formControlName="subject" type="text"
                       class="w-full px-5 py-3.5 bg-secondary border border-slate-100 rounded-xl focus:outline-none focus:border-highlight focus:ring-2 focus:ring-highlight/10 transition-all text-sm"
                       placeholder="Project Inquiry">
              </div>
              <div>
                <label class="block text-xs font-bold text-primary/40 uppercase tracking-widest mb-2">Message</label>
                <textarea formControlName="message" rows="5"
                          class="w-full px-5 py-3.5 bg-secondary border border-slate-100 rounded-xl focus:outline-none focus:border-highlight focus:ring-2 focus:ring-highlight/10 transition-all text-sm resize-none"
                          placeholder="Tell me about your project..."></textarea>
              </div>

              <button type="submit"
                      [disabled]="isSubmitting || contactForm.invalid"
                      class="w-full py-4 bg-highlight text-white rounded-xl font-bold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-highlight/20 flex items-center justify-center gap-3 text-sm">
                <span>{{isSubmitting ? 'Sending...' : 'Send Message'}}</span>
                <svg *ngIf="!isSubmitting" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>

              <p *ngIf="statusMessage"
                 [class]="statusType === 'success' ? 'text-green-500 bg-green-50' : 'text-red-500 bg-red-50'"
                 class="text-center text-sm font-semibold py-3 px-4 rounded-xl">
                {{statusMessage}}
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ContactComponent {
  data = APP_DATA;
  contactForm: FormGroup;
  isSubmitting = false;
  statusMessage = '';
  statusType: 'success' | 'error' = 'success';
  private isBrowser: boolean;

  constructor(
    private fb: FormBuilder,
    @Inject(PLATFORM_ID) private platformId: object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', Validators.required]
    });
  }

  async onSubmit() {
    if (this.contactForm.invalid || !this.isBrowser) return;
    this.isSubmitting = true;
    this.statusMessage = '';

    try {
      // Import emailjs dynamically to avoid SSR issues
      const emailjs = await import('@emailjs/browser');
      
      const templateParams = {
        from_name: this.contactForm.value.name,
        from_email: this.contactForm.value.email,
        subject: this.contactForm.value.subject,
        message: this.contactForm.value.message,
        reply_to: this.contactForm.value.email,
      };

      // IMPORTANT: Replace these with your actual EmailJS credentials
      const SERVICE_ID = 'service_hanan';
      const TEMPLATE_ID = 'template_82fjmwk';
      const PUBLIC_KEY = '9CT98gMi71ENz6ii2';

      await emailjs.default.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);

      this.statusMessage = '✓ Message sent successfully! I\'ll get back to you soon.';
      this.statusType = 'success';
      this.contactForm.reset();
    } catch (error: any) {
      console.error('EmailJS Error:', error);
      this.statusMessage = error.message.includes('configure') 
        ? 'Error: EmailJS credentials missing.' 
        : 'Failed to send message. Please try again or email me directly.';
      this.statusType = 'error';
    } finally {
      this.isSubmitting = false;
    }
  }
}
