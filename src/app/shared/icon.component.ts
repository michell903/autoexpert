import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-icon',
  standalone: true,
  template: `
    <svg viewBox="0 0 24 24" aria-hidden="true" class="app-icon">
      @switch (name) {
        @case ('dashboard') { <path d="M4 5.5h5v5H4zM15 5.5h5v5h-5zM4 14.5h5v5H4zM15 14.5h5v5h-5z" /> }
        @case ('users') { <path d="M8.5 11a3.5 3.5 0 1 0 0-7a3.5 3.5 0 0 0 0 7M3.5 19.5a5 5 0 0 1 10 0M16.5 10a3 3 0 1 0 0-6M15 14.5a4.5 4.5 0 0 1 5 5" /> }
        @case ('symptoms') { <path d="M8 3.5h6l4 4v13H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2zM14 3.5v4h4M8 11.5h8M8 15.5h6" /> }
        @case ('rules') { <path d="M12 8.5V4.5M12 19.5v-4M8.5 12H4.5M19.5 12h-4M9.2 9.2L6.8 6.8M17.2 17.2l-2.4-2.4M14.8 9.2l2.4-2.4M9.2 14.8l-2.4 2.4M12 14.75a2.75 2.75 0 1 0 0-5.5a2.75 2.75 0 0 0 0 5.5" /> }
        @case ('stats') { <path d="M4 19.5h16M7 17V9.5M12 17V5.5M17 17v-7" /> }
        @case ('logout') { <path d="M10 20.5H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h4M14 16.5l4.5-4.5L14 7.5M18.5 12H10" /> }
        @case ('vehicle') {
          <path d="M5.2 14.8V13.9c0-.55.45-1 1-1h.55l1.25-3.05c.25-.62.85-1.02 1.52-1.02h5c.66 0 1.26.4 1.52 1.02l1.24 3.05h.6c.55 0 1 .45 1 1v.9" />
          <path d="M7.8 12.9h8.35" />
          <circle cx="8.1" cy="16.8" r="1.55" />
          <circle cx="15.9" cy="16.8" r="1.55" />
          <path d="M6.4 14.8h11.2" />
        }
        @case ('diagnosis') {
          <path d="M9.2 4.1v6.3a2.8 2.8 0 0 0 5.6 0V8.8a2.35 2.35 0 1 1 4.7 0v2.15a7.5 7.5 0 0 1-15 0V4.1" />
          <path d="M9.2 18.6l-2.05 2.2M14.8 18.6l2.05 2.2M12 17.4V22" />
          <circle cx="19.7" cy="10.7" r="1.05" />
          <path d="M18.65 10.7h-1.5" />
        }
        @case ('history') { <path d="M4.6 12a7.4 7.4 0 1 0 2.15-5.2M4.6 4.9v4.6h4.6M12 8.2v4.15l3.15 1.85" /> }
        @case ('calendar') { <path d="M7 3.5v3M17 3.5v3M4.5 9.5h15M6 5.5h12a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 18 19.5H6A1.5 1.5 0 0 1 4.5 18V7A1.5 1.5 0 0 1 6 5.5" /> }
        @case ('user-card') { <path d="M12 11a3.8 3.8 0 1 0 0-7.6A3.8 3.8 0 0 0 12 11M5 20a7 7 0 0 1 14 0" /> }
        @case ('edit') { <path d="M4.5 19.5h3.6l9-9a2 2 0 1 0-2.8-2.8l-9 9v3.8zM13.5 6.5l4 4" /> }
        @case ('delete') { <path d="M5.5 7.5h13M9.5 7.5v-2h5v2M8.5 10.5v6M12 10.5v6M15.5 10.5v6M7 7.5l.9 11a1.5 1.5 0 0 0 1.5 1.4h5.2a1.5 1.5 0 0 0 1.5-1.4l.9-11" /> }
        @default { <path d="M12 3v18M3 12h18" /> }
      }
    </svg>
  `,
  styles: `
    .app-icon {
      width: 1em;
      height: 1em;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.9;
      stroke-linecap: round;
      stroke-linejoin: round;
      display: block;
      transition: transform 0.18s ease, color 0.18s ease;
    }
  `
})
export class IconComponent {
  @Input() name = 'dashboard';
}
