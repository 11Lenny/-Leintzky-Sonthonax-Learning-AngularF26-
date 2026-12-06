import { Routes } from '@angular/router';
import { TeamList } from './team-list/team-list';
import { TeamDetail } from './team-detail/team-detail';
import { TeamForm } from './team-form/team-form';

export const routes: Routes = [
  { path: "", redirectTo: "/teams", pathMatch: "full"},
  { path: 'teams', component: TeamList },
  { path: 'teams/:id', component: TeamDetail },
  { path: 'add', component: TeamForm },
  { path: 'teams/edit/:id', component: TeamDetail, },

];
//add path

