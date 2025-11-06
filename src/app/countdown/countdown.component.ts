import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-countdown',
  standalone: true,
  templateUrl: './countdown.component.html',
  styleUrls: ['./countdown.component.css']
})
export class CountdownComponent {
  @Input() start = 10;
  @Output() tick = new EventEmitter<number>();
  @Output() finished = new EventEmitter<void>();

  timeLeft!: number;
  private intervalId: any;

  ngOnInit() {
    this.timeLeft = this.start;
    this.intervalId = setInterval(() => {
      this.timeLeft--;
      this.tick.emit(this.timeLeft);
      if (this.timeLeft <= 0) {
        clearInterval(this.intervalId);
        this.finished.emit();
      }
    }, 1000);
  }
}
