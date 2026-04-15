import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {UserCrudComponent} from './User/UserCrudComponent';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,UserCrudComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('SimpleCRUD');
}
