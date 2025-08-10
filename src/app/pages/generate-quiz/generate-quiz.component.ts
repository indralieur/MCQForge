import { CommonModule } from '@angular/common';
import { Component, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { QuizService } from '../services/quiz.service';

declare var tsParticles: any;

@Component({
  selector: 'app-generate-quiz',
  templateUrl: './generate-quiz.component.html',
  styleUrls: ['./generate-quiz.component.css'],
  standalone: true,
  imports: [FormsModule]
})
export class GenerateQuizComponent implements AfterViewInit, OnDestroy {
  @ViewChild('heroContainer', { static: false }) heroContainer!: ElementRef;
  @ViewChild('tsparticles', { static: false }) tsparticlesRef!: ElementRef;
  @ViewChild('promptBox', { static: false }) promptBox!: ElementRef;
  @ViewChild('jsonTextarea', { static: false }) jsonTextarea!: ElementRef;

  jsonInput: string = '';
  isJsonValid: boolean = false;
  isGenerating: boolean = false;
  showCopyFeedback: boolean = false;

  private particlesContainer: any;

  constructor(private quizService: QuizService, private router: Router) {}

  ngAfterViewInit(): void {
    this.initializeParticles();
  }

  ngOnDestroy(): void {
    if (this.particlesContainer) {
      this.particlesContainer.destroy();
    }
  }

  private async initializeParticles(): Promise<void> {
    try {
      // Load tsParticles if not already loaded
      if (typeof tsParticles === 'undefined') {
        await this.loadTsParticles();
      }

      // Initialize particles
      this.particlesContainer = await tsParticles.load("tsparticles", {
        background: {
          color: {
            value: "transparent",
          },
        },
        fpsLimit: 120,
        interactivity: {
          events: {
            onClick: {
              enable: true,
              mode: "push",
            },
            onHover: {
              enable: true,
              mode: "grab",
            },
            resize: true,
          },
          modes: {
            push: {
              quantity: 4,
            },
            repulse: {
              distance: 100,
              duration: 0.4,
            },
          },
        },
        particles: {
          color: {
            value: "#ffffff",
          },
          links: {
            color: "#ffffff",
            distance: 150,
            enable: true,
            opacity: 0.1,
            width: 1,
          },
          collisions: {
            enable: true,
          },
          move: {
            direction: "none",
            enable: true,
            outModes: {
              default: "bounce",
            },
            random: false,
            speed: 3,
            straight: false,
          },
          number: {
            density: {
              enable: true,
              area: 800,
            },
            value: 100,
          },
          opacity: {
            value: 0.6,
            random: true,
            animation: {
              enable: true,
              speed: 0.5,
              minimumValue: 0.1,
              sync: false
            }
          },
          shape: {
            type: "circle",
          },
          size: {
            value: { min: 1, max: 3 },
            random: true,
            animation: {
              enable: true,
              speed: 2,
              minimumValue: 1,
              sync: false
            }
          },
        },
        detectRetina: true,
      });
    } catch (error) {
      console.warn('tsParticles failed to load:', error);
      // Fallback to CSS-only particles if tsParticles fails
      this.initializeFallbackParticles();
    }
  }

  private loadTsParticles(): Promise<void> {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/tsparticles@2.12.0/tsparticles.bundle.min.js';
      script.onload = () => resolve();
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  private initializeFallbackParticles(): void {
    // Create CSS-only particles as fallback
    const particlesContainer = this.tsparticlesRef.nativeElement;
    particlesContainer.innerHTML = '';
    
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.className = 'fallback-particle';
      particle.style.cssText = `
        position: absolute;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        width: ${Math.random() * 6 + 2}px;
        height: ${Math.random() * 6 + 2}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: fallbackFloat ${Math.random() * 10 + 8}s ease-in-out infinite alternate;
        animation-delay: ${Math.random() * 5}s;
      `;
      particlesContainer.appendChild(particle);
    }

    // Add fallback animation keyframes if not already present
    if (!document.querySelector('#fallback-particles-style')) {
      const style = document.createElement('style');
      style.id = 'fallback-particles-style';
      style.textContent = `
        @keyframes fallbackFloat {
          0% { transform: translateY(0px) translateX(0px) scale(1); opacity: 0.7; }
          33% { transform: translateY(-20px) translateX(10px) scale(1.1); opacity: 0.9; }
          66% { transform: translateY(10px) translateX(-10px) scale(0.9); opacity: 0.6; }
          100% { transform: translateY(-30px) translateX(15px) scale(1); opacity: 0.8; }
        }
      `;
      document.head.appendChild(style);
    }
  }

  validateJson(): void {
    if (this.jsonInput.trim() === '') {
      this.isJsonValid = false;
      return;
    }

    try {
      const parsed = JSON.parse(this.jsonInput);
      
      // Basic validation for expected structure
      if (parsed && parsed.questions && Array.isArray(parsed.questions)) {
        const isValidStructure = parsed.questions.every((q: any) => 
          q.question && 
          q.options && 
          q.correctOption &&
          q.wrongOptions &&
          Array.isArray(q.wrongOptions)
        );
        this.isJsonValid = isValidStructure;
      } else {
        this.isJsonValid = false;
      }
    } catch (error) {
      this.isJsonValid = false;
    }
  }

  getValidationMessage(): string {
    if (this.jsonInput.length === 0) {
      return 'Enter JSON data';
    }
    return this.isJsonValid ? 'Valid JSON format' : 'Invalid JSON format';
  }

  copyPrompt(): void {
    const promptText = `You are an AI that extracts multiple choice questions from educational content.
Read the content provided below and generate a list of multiple choice questions in JSON format.

Each question must have:
- A question string (\`question\`)
- Four options (\`options\`) labeled A–D
- A key specifying the correct answer (\`correctOption\`)
- A list of wrong options (\`wrongOptions\`)
- A topic or category if it can be inferred (\`topic\`) — optional but preferred

Output format:
{
  "questions": [
    {
      "question": "string",
      "options": {
        "A": "string",
        "B": "string",
        "C": "string",
        "D": "string"
      },
      "correctOption": "A",
      "wrongOptions": ["B", "C", "D"],
      "topic": "optional topic here"
    },
    ...
  ]
}

Please generate 20 high-quality MCQs based strictly on the passage below.

--- <<Insert educational passage here>>`;

    navigator.clipboard.writeText(promptText).then(() => {
      this.showCopyFeedback = true;
      setTimeout(() => {
        this.showCopyFeedback = false;
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
      // Fallback for older browsers
      this.fallbackCopyToClipboard(promptText);
    });
  }

  private fallbackCopyToClipboard(text: string): void {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.top = '0';
    textArea.style.left = '0';
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      document.execCommand('copy');
      this.showCopyFeedback = true;
      setTimeout(() => {
        this.showCopyFeedback = false;
      }, 2000);
    } catch (err) {
      console.error('Fallback: Could not copy text: ', err);
    }
    
    document.body.removeChild(textArea);
  }

  generateQuiz(): void {
    if (!this.isJsonValid || this.isGenerating) {
      return;
    }

    this.isGenerating = true;

    try {
      const quizData = JSON.parse(this.jsonInput);

      // Save to service (fast) so the QuizComponent can read it
      this.quizService.setQuizData(quizData);

      // Also persist to sessionStorage so a hard refresh still works
      sessionStorage.setItem('generatedQuiz', JSON.stringify(quizData));

      // stop spinner and navigate
      this.isGenerating = false;
      this.router.navigate(['/quiz']);
    } catch (error) {
      console.error('Error generating quiz:', error);
      this.isGenerating = false;
      alert('Error generating quiz. Please check your JSON format.');
    }
  }


  // Navigation methods (if needed)
  onGenerateQuiz(): void {
    // Scroll to the JSON input section
    this.jsonTextarea.nativeElement.scrollIntoView({ behavior: 'smooth' });
  }
}