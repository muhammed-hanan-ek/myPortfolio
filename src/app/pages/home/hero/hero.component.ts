import { Component, OnInit, AfterViewInit, ElementRef, ViewChild, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { APP_DATA } from '../../../core/data/app.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      <!-- 3D Canvas Background -->
      <canvas #heroCanvas class="absolute inset-0 z-0 pointer-events-none w-full h-full"></canvas>

      <div class="container mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div class="hero-content text-center lg:text-left flex flex-col items-center lg:items-start">
          <span class="inline-block px-4 py-1.5 rounded-full bg-highlight/10 text-highlight text-sm font-semibold mb-6 tracking-wide">
            ✦ Available for New Projects
          </span>
          <h1 class="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.1] mb-6 text-primary max-w-3xl">
            {{data.hero.heading}}
          </h1>
          <p class="text-lg sm:text-xl text-textDark/60 mb-8 max-w-lg leading-relaxed">
            {{data.hero.subtext}}
          </p>

          <div class="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-4 w-full sm:w-auto">
            <a href="#projects"
               class="w-full sm:w-auto px-8 py-4 bg-primary text-white text-center rounded-xl font-bold hover:bg-primary/90 transition-all transform hover:-translate-y-1 shadow-xl shadow-primary/20">
              View Projects
            </a>
            <a href="#contact"
               class="w-full sm:w-auto px-8 py-4 border-2 border-slate-200 text-center rounded-xl font-bold hover:border-highlight hover:text-highlight transition-all transform hover:-translate-y-1">
              Contact Me
            </a>
            <a href="assets/resume.pdf" download="Muhammed_Hanan_Resume.pdf" target="_blank"
               class="w-full sm:w-auto px-8 py-4 bg-highlight/10 text-highlight text-center rounded-xl font-bold hover:bg-highlight hover:text-white transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Resume
            </a>
          </div>

          <div class="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-8 pt-6 border-t border-slate-100 w-full">
            <ng-container *ngFor="let stat of data.about.highlights; let last = last">
              <div class="text-center flex-1 sm:flex-none">
                <p class="text-2xl sm:text-3xl font-bold text-primary">{{stat.value}}</p>
                <p class="text-[10px] sm:text-xs text-textDark/40 uppercase tracking-widest font-semibold mt-1">{{stat.label}}</p>
              </div>
              <div *ngIf="!last" class="hidden sm:block w-px h-10 bg-slate-200"></div>
            </ng-container>
          </div>
        </div>

        <div class="hidden lg:flex items-center justify-center relative h-[500px]">
          <div class="absolute w-72 h-72 bg-highlight/10 rounded-full blur-3xl"></div>
          <div class="absolute w-48 h-48 bg-primary/5 rounded-full blur-2xl translate-x-12"></div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 animate-bounce">
        <span class="text-xs uppercase tracking-widest font-bold text-primary">Scroll</span>
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  `
})
export class HeroComponent implements AfterViewInit {
  @ViewChild('heroCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  data = APP_DATA;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngAfterViewInit() {
    if (this.isBrowser) {
      this.initThree();
    }
  }

  private async initThree() {
    const THREE = await import('three');
    const canvas = this.canvasRef.nativeElement;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Particles
    const particlesGeometry = new THREE.BufferGeometry();
    const count = 600;
    const posArray = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 12;
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({ size: 0.025, color: '#3b82f6', transparent: true, opacity: 0.6 });
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    const laptopGroup = new THREE.Group();
    // Default position will be updated immediately
    
    // Laptop Base
    const baseGeo = new THREE.BoxGeometry(2.8, 0.1, 2.0);
    const baseMat = new THREE.MeshPhongMaterial({ color: '#0f172a', transparent: true, opacity: 0.85 });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.set(0, -0.05, 0);
    laptopGroup.add(base);

    // Keyboard area highlight
    const kbGeo = new THREE.PlaneGeometry(2.4, 1.0);
    const kbMat = new THREE.MeshBasicMaterial({ color: '#1e293b', transparent: true, opacity: 0.6 });
    const kb = new THREE.Mesh(kbGeo, kbMat);
    kb.rotation.x = -Math.PI / 2;
    kb.position.set(0, 0.01, -0.2);
    laptopGroup.add(kb);

    // Laptop Screen
    const screenGeo = new THREE.BoxGeometry(2.8, 1.9, 0.1);
    const screenMat = new THREE.MeshPhongMaterial({ color: '#0f172a', transparent: true, opacity: 0.95 });
    const screen = new THREE.Mesh(screenGeo, screenMat);
    screen.position.set(0, 0.95, -0.95);
    screen.rotation.x = -0.15; // tilted back
    laptopGroup.add(screen);

    // Screen Display (Glowing Code/UI)
    const displayGeo = new THREE.PlaneGeometry(2.6, 1.7);
    const displayMat = new THREE.MeshBasicMaterial({ color: '#3b82f6', transparent: true, opacity: 0.4, wireframe: true });
    const display = new THREE.Mesh(displayGeo, displayMat);
    display.position.set(0, 0.95, -0.89);
    display.rotation.x = -0.15;
    laptopGroup.add(display);

    // Floating Data/Code Blocks coming out of the screen
    const floatingGroup = new THREE.Group();
    for (let i = 0; i < 7; i++) {
      const size = Math.random() * 0.3 + 0.1;
      const blockGeo = new THREE.BoxGeometry(size, size, size);
      const blockMat = new THREE.MeshPhongMaterial({ 
        color: i % 3 === 0 ? '#3b82f6' : (i % 3 === 1 ? '#0f172a' : '#94a3b8'), 
        transparent: true, 
        opacity: 0.7,
        wireframe: i % 2 === 0 
      });
      const block = new THREE.Mesh(blockGeo, blockMat);
      
      block.position.set(
        (Math.random() - 0.5) * 4,
        Math.random() * 2 + 0.5,
        Math.random() * 2 - 1
      );
      
      block.userData = {
        rx: (Math.random() - 0.5) * 0.02,
        ry: (Math.random() - 0.5) * 0.02,
        yOffset: Math.random() * Math.PI * 2
      };
      floatingGroup.add(block);
    }
    laptopGroup.add(floatingGroup);

    // Initial rotation for an isometric feel
    laptopGroup.rotation.x = 0.2;
    laptopGroup.rotation.y = -0.5;

    scene.add(laptopGroup);

    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    const dirLight = new THREE.DirectionalLight(0x3b82f6, 1.5);
    dirLight.position.set(5, 5, 5);
    scene.add(dirLight);

    camera.position.z = 5;

    // Function to handle responsive 3D laptop positioning
    const updateLayout = () => {
      const w = window.innerWidth;
      const isDesktop = w >= 1024;
      
      laptopGroup.visible = isDesktop;
      particlesMesh.visible = isDesktop;

      if (isDesktop) {
        // Desktop layout: Laptop on the right side
        laptopGroup.position.set(4.5, -3.5, -2);
        laptopGroup.scale.set(1.5, 1.5, 1.5);
      }
    };
    
    // Initial call
    updateLayout();

    let mouseX = 0, mouseY = 0;
    window.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX / window.innerWidth) - 0.5;
      mouseY = (e.clientY / window.innerHeight) - 0.5;
    });

    const animate = () => {
      requestAnimationFrame(animate);
      
      const time = Date.now() * 0.001;

      // Gentle hover effect for the entire laptop setup
      laptopGroup.position.y += (Math.sin(time * 1.5) * 0.002);
      
      // Parallax rotation tied to mouse movement
      laptopGroup.rotation.y = -0.5 + (mouseX * 0.2);
      laptopGroup.rotation.x = 0.2 + (mouseY * 0.1);

      // Animate floating blocks
      floatingGroup.children.forEach((child) => {
        child.rotation.x += child.userData['rx'];
        child.rotation.y += child.userData['ry'];
        child.position.y += Math.sin(time * 2 + child.userData['yOffset']) * 0.002;
      });

      particlesMesh.rotation.y = mouseX * 0.15;
      particlesMesh.rotation.x = -mouseY * 0.15;
      renderer.render(scene, camera);
    };
    animate();

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      updateLayout();
    });
  }
}
