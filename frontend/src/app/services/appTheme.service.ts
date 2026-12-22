import { Injectable, WritableSignal, signal } from "@angular/core";

import Theme from "./appTheme.enum"

@Injectable({
    providedIn: "root"
})
export default class AppThemeService
{
    // ---------------------------------------------------------------------
    // PARAMETERS
    // ---------------------------------------------------------------------

    private currentTheme: WritableSignal<Theme> = signal(window.matchMedia("(prefers-color-scheme: light)").matches ? Theme.Light : Theme.Dark);

    // ---------------------------------------------------------------------
    // METHODS
    // ---------------------------------------------------------------------

    readonly switch = () => this.theme = this.theme === Theme.Light ? Theme.Dark : Theme.Light;

    // ---------------------------------------------------------------------
    // GETTERS & SETTERS
    // ---------------------------------------------------------------------

    public get theme(): Theme
    {
        return this.currentTheme();
    }

    public set theme(newTheme: Theme)
    {
        document.documentElement.style.colorScheme = newTheme === Theme.Light ? "light" : "dark";
        this.currentTheme.set(newTheme);
    }
}