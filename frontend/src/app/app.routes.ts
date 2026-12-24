import { Routes } from '@angular/router';

import SignIn from './shared/components/pages/signIn/signIn';
import Discussions from './shared/components/pages/discussions/discussions';

export const routes: Routes = [
    {path: "discussions", component: Discussions},
    {path: "sign-in", component: SignIn},
    {path: "**", redirectTo: "discussions"},
];