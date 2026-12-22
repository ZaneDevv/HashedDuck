import { Component } from '@angular/core';

import Logo from "../../shared/components/logo/logo";

@Component({
    selector: 'app-footer',
    standalone: true,
    imports: [Logo],
    styleUrl: './footer.scss',
    templateUrl: './footer.html',
})
export default class Footer
{

}