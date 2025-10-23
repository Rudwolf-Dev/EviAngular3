import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  templateUrl: './placeholder.html',
})
export class placeholder {
  protected readonly title = signal('');
  constructor(public router: Router) {}
}
