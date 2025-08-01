import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';

// Import tsparticles
declare var tsParticles: any;

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('tsparticles', { static: false }) particlesElement!: ElementRef;
  
  private particlesInstance: any;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Component initialization
  }

  ngAfterViewInit(): void {
    this.initializeParticles();
  }

  ngOnDestroy(): void {
    if (this.particlesInstance) {
      this.particlesInstance.destroy();
    }
  }

  private async initializeParticles(): Promise<void> {
    try {
      // Wait for tsParticles to be available
      if (typeof tsParticles !== 'undefined') {
        this.particlesInstance = await tsParticles.load('tsparticles', this.getParticlesConfig());
      }
    } catch (error) {
      console.warn('Failed to initialize particles:', error);
    }
  }

  private getParticlesConfig(): any {
    return {
      background: {
        color: {
          value: "transparent"
        }
      },
      fpsLimit: 120,
      interactivity: {
        events: {
          onClick: {
            enable: true,
            mode: "push"
          },
          onHover: {
            enable: true,
            mode: "grab"
          },
          resize: true
        },
        modes: {
          push: {
            quantity: 4
          },
          repulse: {
            distance: 100,
            duration: 0.4
          }
        }
      },
      particles: {
        color: {
          value: "#ffffff"
        },
        links: {
          color: "#ffffff",
          distance: 150,
          enable: true,
          opacity: 0.1,
          width: 1
        },
        collisions: {
          enable: true
        },
        move: {
          direction: "none",
          enable: true,
          outModes: {
            default: "bounce"
          },
          random: false,
          speed: 3,
          straight: false
        },
        number: {
          density: {
            enable: true,
            area: 800
          },
          value: 100
        },
        opacity: {
          value: 0.6,
          random: {
            enable: true,
            minimumValue: 0.3
          }
        },
        shape: {
          type: "circle"
        },
        size: {
          value: { min: 1, max: 3 },
          random: {
            enable: true,
            minimumValue: 1
          }
        }
      },
      detectRetina: true
    };
  }

  // Button click handlers
  onGenerateQuiz(): void {
  }

  onViewLibrary(): void {
    // Additional logic before navigation if needed
    console.log('Navigating to quiz library...');
  }

  onViewResults(): void {
    // Additional logic before navigation if needed
    console.log('Navigating to results...');
  }
}