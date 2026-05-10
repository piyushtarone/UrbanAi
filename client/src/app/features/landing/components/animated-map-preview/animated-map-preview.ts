import { Component, ElementRef, AfterViewInit, OnDestroy, ViewChild, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';

interface Node {
  x: number;
  y: number;
  z: number;
  radius: number;
  pulse: number;
  type: 'active' | 'passive' | 'priority';
  label?: string;
}

@Component({
  selector: 'app-animated-map-preview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './animated-map-preview.html',
  styleUrl: './animated-map-preview.scss'
})
export class AnimatedMapPreviewComponent implements AfterViewInit, OnDestroy {
  @ViewChild('mapCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('reelContainer') reelContainer!: ElementRef<HTMLDivElement>;
  
  private ctx!: CanvasRenderingContext2D;
  private animationId!: number;
  private nodes: Node[] = [];
  private scanY = 0;
  private time = 0;
  
  currentEvidenceIndex = 0;
  evidenceItems = [
    { id: 'DET_801', title: 'POTHOLE', type: 'INFRASTRUCTURE', location: 'DOWNTOWN_ZONE', img: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=1200&auto=format&fit=crop', label: 'Critical Road Damage' },
    { id: 'DET_442', title: 'STREET LIGHT', type: 'INFRASTRUCTURE', location: 'NORTH_SECTOR', img: 'https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=1200&auto=format&fit=crop', label: 'Visibility Failure' },
    { id: 'DET_319', title: 'PAVEMENT', type: 'ROAD_WORKS', location: 'HIGHWAY_EXIT_4', img: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1200&auto=format&fit=crop', label: 'Concrete Fissure' },
    { id: 'DET_108', title: 'ILLEGAL DUMP', type: 'SANITATION', location: 'GREEN_PARK', img: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=1200&auto=format&fit=crop', label: 'Waste Violation' }
  ];
  private evidenceInterval: any;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initCanvas();
      this.animate();
      this.startEvidenceCycle();
      window.addEventListener('resize', () => this.resize());
    }
  }

  private startEvidenceCycle() {
    this.evidenceInterval = setInterval(() => {
      this.nextSlide();
    }, 2500); // Decreased timer to 2.5s
  }

  private nextSlide() {
    this.currentEvidenceIndex = (this.currentEvidenceIndex + 1) % this.evidenceItems.length;
    
    if (this.reelContainer) {
      gsap.to(this.reelContainer.nativeElement, {
        yPercent: -this.currentEvidenceIndex * 100,
        duration: 1.2,
        ease: 'power4.inOut' // Premium smooth easing
      });
    }
  }

  private initCanvas() {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d')!;
    this.resize();
    
    const labels = ['NODE_A1', 'STATION_04', 'GRID_HUB', 'SEC_P01'];
    
    for (let i = 0; i < 30; i++) {
      this.nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * 200,
        radius: Math.random() * 1.5 + 1,
        pulse: Math.random() * Math.PI * 2,
        type: Math.random() > 0.8 ? 'priority' : (Math.random() > 0.4 ? 'active' : 'passive'),
        label: Math.random() > 0.9 ? labels[Math.floor(Math.random() * labels.length)] : undefined
      });
    }
  }

  private resize() {
    const canvas = this.canvasRef.nativeElement;
    if (!canvas) return;
    const parent = canvas.parentElement!;
    canvas.width = parent.clientWidth;
    canvas.height = parent.clientHeight;
  }

  private animate() {
    const canvas = this.canvasRef.nativeElement;
    if (!canvas) return;
    
    this.time += 0.01;
    this.scanY = (this.scanY + 1.5) % (canvas.height + 200);

    // Clear canvas with partial opacity for trails
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    this.drawConnections();
    this.drawNodes();
    this.drawScanner(canvas);

    this.animationId = requestAnimationFrame(() => this.animate());
  }

  private drawConnections() {
    this.ctx.lineWidth = 0.5;
    for (let i = 0; i < this.nodes.length; i++) {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const n1 = this.nodes[i];
        const n2 = this.nodes[j];
        const dx = n1.x - n2.x;
        const dy = n1.y - n2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 150) {
          const opacity = (1 - dist / 150) * 0.1;
          this.ctx.strokeStyle = `rgba(16, 185, 129, ${opacity})`;
          this.ctx.beginPath();
          this.ctx.moveTo(n1.x, n1.y);
          this.ctx.lineTo(n2.x, n2.y);
          this.ctx.stroke();
        }
      }
    }
  }

  private drawNodes() {
    this.nodes.forEach(node => {
      const isScanned = Math.abs(node.y - this.scanY) < 50;
      const color = node.type === 'priority' ? '#F59E0B' : '#10B981';
      const opacity = isScanned ? 1 : 0.3;

      this.ctx.shadowBlur = isScanned ? 10 : 0;
      this.ctx.shadowColor = color;
      this.ctx.fillStyle = isScanned ? '#FFFFFF' : `${color}${Math.floor(opacity * 255).toString(16).padStart(2, '0')}`;
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, node.radius * (isScanned ? 1.5 : 1), 0, Math.PI * 2);
      this.ctx.fill();
    });
    this.ctx.shadowBlur = 0;
  }

  private drawScanner(canvas: HTMLCanvasElement) {
    this.ctx.strokeStyle = 'rgba(16, 185, 129, 0.3)';
    this.ctx.lineWidth = 1;
    this.ctx.beginPath();
    this.ctx.moveTo(0, this.scanY);
    this.ctx.lineTo(canvas.width, this.scanY);
    this.ctx.stroke();
  }

  ngOnDestroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    if (this.evidenceInterval) {
      clearInterval(this.evidenceInterval);
    }
  }
}
