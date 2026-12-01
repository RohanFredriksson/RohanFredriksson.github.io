import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { MakeTenPrivacyPolicyComponent } from './pages/make-ten-privacy-policy/make-ten-privacy-policy.component';
import { MakeTenSupportComponent } from './pages/make-ten-support/make-ten-support.component';
import { MakeTenComponent } from './pages/make-ten/make-ten.component';

export const routes: Routes = [
	{ path: '', component: HomeComponent, title: 'Rohan Fredriksson' },
	{ path: 'make-ten', component: MakeTenComponent, title: 'Make Ten solver' },
	{ path: 'make-ten/privacy-policy', component: MakeTenPrivacyPolicyComponent, title: 'Make Ten privacy policy' },
	{ path: 'make-ten/support', component: MakeTenSupportComponent, title: 'Make Ten support' },
	{ path: '**', redirectTo: '' }
];
