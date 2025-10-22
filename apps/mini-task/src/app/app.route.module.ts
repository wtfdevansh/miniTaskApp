
import { NgModule } from "@angular/core";
import { RouterModule, Routes , RouterOutlet } from "@angular/router";


const routes : Routes = [
    {path: "" , redirectTo : 'dashboard' , pathMatch: "full"},
    {
        path: 'dashboard',
        loadChildren: () =>
          import('@nx-mini-task-manager/features/dashboard')
            .then(m => m.FeaturesDashboardModule),
      },
      {
        path: 'add-task',
        loadChildren: () =>
          import('@nx-mini-task-manager/features/add-task')
            .then(m => m.FeaturesAddTaskModule),
      },
      {
        path: 'about',
        loadChildren: () =>
          import('@nx-mini-task-manager/features/about')
            .then(m => m.FeaturesAboutModule),
      },
]

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule , RouterOutlet]
})
export class appRoutingModule {}