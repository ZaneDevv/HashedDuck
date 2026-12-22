import { Component } from '@angular/core';

import Logo from "../../shared/components/logo/logo";

@Component({
    selector: "app-header",
    standalone: true,
    imports: [Logo],
    styleUrl: "./header.scss",
    templateUrl: "./header.html"
})
export default class Header
{
    
}