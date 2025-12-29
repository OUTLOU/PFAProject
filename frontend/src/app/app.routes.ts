import { Routes } from '@angular/router';
import { UserList } from './components/user-list/user-list';
import { UserForm } from './components/user-form/user-form';
import { Login } from './components/login/login';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { UserDashboard } from './components/user-dashboard/user-dashboard';
import { UserProfile } from './components/user-profile/user-profile';
import { TopologyComponent } from './components/topology/topology';
import { MicroserviceDashboard } from './components/microservice-dashboard/microservice-dashboard';
import { MicroserviceForm } from './components/microservice-form/microservice-form';
import { AIAnalysis } from './components/ai-analysis/ai-analysis';
import { Orchestration } from './components/orchestration/orchestration';
import { LogsViewer } from './components/logs-viewer/logs-viewer';
import { Settings } from './components/settings/settings';
import { MainDashboard } from './components/main-dashboard/main-dashboard';
import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'dashboard', component: MainDashboard, canActivate: [authGuard] },
  // Routes Utilisateur
  { path: 'user', component: UserDashboard, canActivate: [authGuard] },
  { path: 'user/profile', component: UserProfile, canActivate: [authGuard] },
  // Routes Admin
  { path: 'admin', component: AdminDashboard, canActivate: [adminGuard] },
  { path: 'admin/users/new', component: UserForm, canActivate: [adminGuard] },
  { path: 'admin/users/:id/edit', component: UserForm, canActivate: [adminGuard] },
  // Routes Microservices
  { path: 'topology', component: TopologyComponent, canActivate: [authGuard] },
  { path: 'microservices', component: MicroserviceDashboard, canActivate: [authGuard] },
  { path: 'microservices/new', component: MicroserviceForm, canActivate: [adminGuard] },
  { path: 'microservices/:id/edit', component: MicroserviceForm, canActivate: [adminGuard] },
  // Routes IA & Orchestration
  { path: 'ai-analysis', component: AIAnalysis, canActivate: [authGuard] },
  { path: 'orchestration', component: Orchestration, canActivate: [authGuard] },
  { path: 'logs', component: LogsViewer, canActivate: [authGuard] },
  { path: 'settings', component: Settings, canActivate: [adminGuard] },
  // Routes legacy (pour compatibilité)
  { path: 'users', component: UserList, canActivate: [authGuard] },
  { path: 'users/new', component: UserForm, canActivate: [authGuard] },
  { path: 'users/:id/edit', component: UserForm, canActivate: [authGuard] }
];
