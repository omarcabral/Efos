import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuModule } from "./menus/menu-module";
import { MaterialModule } from './material-module';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [RouterOutlet, MenuModule, MaterialModule,
    ]
})
export class App {
  protected readonly title = signal('efos');
}
