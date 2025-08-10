import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { GenerateQuizComponent } from './pages/generate-quiz/generate-quiz.component';
import { YourQuizzesComponent } from './pages/your-quizzes/your-quizzes.component';
import { YourScoresComponent } from './pages/your-scores/your-scores.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { QuizComponent } from './pages/quiz/quiz.component';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path: 'home', component: HomeComponent},
    {path: 'generate-quiz', component: GenerateQuizComponent},
    {path: 'your-quizzes', component: YourQuizzesComponent},
    {path: 'your-scores', component: YourScoresComponent},
    {path: 'login', component:LoginComponent},
    {path: 'register', component:RegisterComponent},
    {path: 'quiz', component: QuizComponent}
];
