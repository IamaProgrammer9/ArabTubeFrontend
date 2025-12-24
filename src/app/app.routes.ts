import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Signin } from './pages/signin/signin';
import { Signup } from './pages/signup/signup';
import { WatchVideo } from './pages/watch-video/watch-video';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'signin', component: Signin },
    { path: 'signup', component: Signup },
    { path: 'videos/watch', component: WatchVideo },
];
