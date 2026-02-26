// import { Component, Input } from '@angular/core';

// @Component({
//     selector: 'app-badge',
//     standalone: true,
//     template: `
//     <span class="badge" [class]="type">{{ text }}</span>
//   `,
//     styles: [`
//     .badge {
//       display: inline-block;
//       padding: 0.25em 0.6em;
//       font-size: 0.75em;
//       font-weight: 700;
//       line-height: 1;
//       text-align: center;
//       white-space: nowrap;
//       vertical-align: baseline;
//       border-radius: 0.25rem;
//       color: #fff;
//     }
//     .primary { background-color: #0d6efd; }
//     .secondary { background-color: #6c757d; }
//     .success { background-color: #198754; }
//     .danger { background-color: #dc3545; }
//     .warning { background-color: #ffc107; color: #000; }
//     .info { background-color: #0dcaf0; color: #000; }
//     .light { background-color: #f8f9fa; color: #000; }
//     .dark { background-color: #212529; }
//   `]
// })
// export class BadgeComponent {
//     @Input() text: string = '';
//     @Input() type: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark' = 'primary';
// }
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-badge',
  imports: [CommonModule],
   standalone: true,     // 👈 THIS LINE FIXES IT
  templateUrl: './badge.html',
  styleUrls: ['./badge.css']
})
export class BadgeComponent {
  @Input() text: string = '';
  @Input() type: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark' = 'primary';
}