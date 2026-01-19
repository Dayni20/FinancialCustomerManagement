import { Routes } from '@angular/router';

import { ShellComponent } from './layout/shell/shell.component';

export const routes: Routes = [
	{
		path: '',
		component: ShellComponent,
		children: [
			{ path: 'home', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
			{ path: 'clientes', loadComponent: () => import('./pages/clientes/clientes.component').then(m => m.ClientesComponent) },
			{ path: 'cuentas', loadComponent: () => import('./pages/cuentas/cuentas.component').then(m => m.CuentasComponent) },
			{ path: 'movimientos', loadComponent: () => import('./pages/movimientos/movimientos.component').then(m => m.MovimientosComponent) },
			{ path: 'reportes', loadComponent: () => import('./pages/reportes/reportes.component').then(m => m.ReportesComponent) },
			{ path: '', redirectTo: 'home', pathMatch: 'full' }
		]
	}
];
