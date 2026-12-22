import { Component, inject } from "@angular/core";

import AppThemeService from "../../../services/appTheme.service";
import Theme from "../../../services/appTheme.enum";

@Component({
    selector: "app-logo",
    standalone: true,
    styleUrl: "./logo.scss",
    templateUrl: "./logo.html"
})
export default class Logo
{
    // ---------------------------------------------------------------------
    // PARAMETERS
    // ---------------------------------------------------------------------

    private readonly appThemeService = inject(AppThemeService);

    private readonly logosPath: string = "images/logo";
    private readonly darkLogo: string = `${this.logosPath}/dark/logo.`;
    private readonly lightLogo: string = `${this.logosPath}/light/logo.`;

    public readonly logosThemes: Record<Theme, Array<{path: string, mime: string}>> = {
        [Theme.Dark]: [
            {path: `${this.darkLogo}webp`, mime: "image/webp"},
            {path: `${this.darkLogo}png`, mime: "image/png"}
        ],

        [Theme.Light]: [
            {path: `${this.lightLogo}webp`, mime: "image/webp"},
            {path: `${this.lightLogo}png`, mime: "image/png"}
        ]
    }

    // ---------------------------------------------------------------------
    // GETTERS & SETTERS
    // ---------------------------------------------------------------------

    get logos() : Array<{path: string, mime: string}>
    {
        return this.logosThemes[this.appThemeService.theme];
    }
}