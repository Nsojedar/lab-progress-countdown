import { Component } from '@angular/core';
import { ProgressBarComponent } from './progress-bar/progress-bar.component';
import { CountdownComponent } from './countdown/countdown.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProgressBarComponent, CountdownComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  progress = 70;
  countdownStart = 10;

  onTick(timeLeft: number) {
    this.progress = 100 - ((timeLeft / this.countdownStart) * 100);
  }

 onFinished() {
  if (typeof window !== 'undefined') {
    window.alert('¡Cuenta regresiva terminada!');
  }
}


}
