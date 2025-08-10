import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { QuizService } from '../services/quiz.service';
import { CommonModule } from '@angular/common';

declare var tsParticles: any;

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.css'],
  standalone: true,
  imports: [RouterModule, CommonModule]
})
export class QuizComponent implements OnInit, OnDestroy {
  quizData: any;
  answers: { [index: number]: string } = {};
  submitted = false;
  score = 0;
  currentQuestionIndex = 0;
  
  // Timer properties
  startTime: Date = new Date();
  elapsedTime = 0;
  private timerInterval: any;

  constructor(public router: Router, private quizService: QuizService) {}

  ngOnInit(): void {
    // Initialize quiz data
    this.initializeQuizData();
    
    // Initialize particles background
    this.initializeParticles();
    
    // Start timer
    this.startTimer();
  }

  ngOnDestroy(): void {
    // Clean up timer
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
  }

  private initializeQuizData(): void {
    // 1) Prefer the in-memory service (fast)
    this.quizData = this.quizService.getQuizData();

    // 2) Fallback to sessionStorage if service is empty (page refresh)
    if (!this.quizData) {
      const stored = sessionStorage.getItem('generatedQuiz');
      if (stored) {
        this.quizData = JSON.parse(stored);
        // restore into service so other components can read it
        this.quizService.setQuizData(this.quizData);
      }
    }

    // 3) If still nothing, send user back to generator page
    if (!this.quizData || !Array.isArray(this.quizData.questions) || this.quizData.questions.length === 0) {
      this.router.navigate(['/']); // or '/generate-quiz' depending on your route names
    }
  }

  private initializeParticles(): void {
    // Load tsParticles script if not already loaded
    if (typeof tsParticles === 'undefined') {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/tsparticles/2.12.0/tsparticles.bundle.min.js';
      script.onload = () => {
        this.loadParticles();
      };
      document.head.appendChild(script);
    } else {
      this.loadParticles();
    }
  }

  private loadParticles(): void {
    if (typeof tsParticles !== 'undefined') {
      tsParticles.load("tsparticles", this.getParticlesConfig());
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
            enable: false,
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

  private startTimer(): void {
    this.startTime = new Date();
    this.timerInterval = setInterval(() => {
      const now = new Date();
      this.elapsedTime = Math.floor((now.getTime() - this.startTime.getTime()) / 1000);
    }, 1000);
  }

  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  get currentQuestion(): any {
    return this.quizData?.questions?.[this.currentQuestionIndex] || null;
  }

  selectOption(qIndex: number, optionKey: string): void {
    if (this.submitted) return;
    this.answers[qIndex] = optionKey;
  }

  nextQuestion(): void {
    if (this.currentQuestionIndex < this.quizData.questions.length - 1) {
      this.currentQuestionIndex++;
    }
  }

  previousQuestion(): void {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
    }
  }

  submitQuiz(): void {
    if (this.submitted) return;
    
    // Stop the timer
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
    
    this.submitted = true;
    const questions = this.quizData.questions || [];
    this.score = questions.reduce((acc: number, q: any, i: number) => {
      return acc + (this.answers[i] === q.correctOption ? 1 : 0);
    }, 0);
  }

  restartQuiz(): void {
    this.answers = {};
    this.submitted = false;
    this.score = 0;
    this.currentQuestionIndex = 0;
    
    // Restart timer
    this.startTimer();
  }

  getScorePercentage(): number {
    if (!this.quizData?.questions?.length) return 0;
    return Math.round((this.score / this.quizData.questions.length) * 100);
  }
}