import { Injectable, NgZone, ElementRef } from '@angular/core';
import * as THREE from 'three';

@Injectable({
  providedIn: 'root'
})
export class ThreeEngineService {
  private renderer!: THREE.WebGLRenderer;
  private clock = new THREE.Clock();
  
  constructor(private ngZone: NgZone) {}

  createRenderer(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  getRenderer() {
    return this.renderer;
  }

  onResize() {
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  // Helper for mouse parallax
  getMousePos(event: MouseEvent) {
    return {
      x: (event.clientX / window.innerWidth) * 2 - 1,
      y: -(event.clientY / window.innerHeight) * 2 + 1
    };
  }
}
