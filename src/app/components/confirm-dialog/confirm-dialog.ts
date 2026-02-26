import { Component, Input, Output, EventEmitter } from '@angular/core';

// @Component({
//   selector: 'app-confirm-dialog',
//   standalone: true,
//   imports: [],
//   templateUrl: './confirm-dialog.html',
//   styleUrl: './confirm-dialog.css',
// })
// export class ConfirmDialog {
//   @Input() text: string = 'Are you sure?';
//   @Output() confirmed = new EventEmitter<void>();
//   @Output() cancelled = new EventEmitter<void>();

//   confirm() {
//     this.confirmed.emit();
//   }

//   cancel() {
//     this.cancelled.emit();
//   }
// }
@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [],
  templateUrl: './confirm-dialog.html',
  styleUrls: ['./confirm-dialog.css'],
})
export class ConfirmDialog {
  @Input() text: string = 'Are you sure?';
  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  confirm() { this.confirmed.emit(); }
  cancel() { this.cancelled.emit(); }
}