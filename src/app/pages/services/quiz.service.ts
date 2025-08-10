import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class QuizService {
  private quizData: any = null;

  setQuizData(data: any) {
    this.quizData = data;
  }

  getQuizData() {
    return this.quizData;
  }
}