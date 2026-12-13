import { Component } from '@angular/core';

import { Header } from './layout/header/header'
import { Footer } from './layout/footer/footer'

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [Header, Footer],
    styleUrl: './app.scss',
    templateUrl: './app.html',
})
export class App
{
    
}