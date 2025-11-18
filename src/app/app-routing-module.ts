import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomecubosComponent } from './components/homecubos.component/homecubos.component';
import { CubosmarcaComponent } from './components/cubosmarca.component/cubosmarca.component';
import { LoginComponent } from './components/login.component/login.component';
import { PerfilComponent } from './components/perfil.component/perfil.component';
import { ComprasusuarioComponent } from './components/comprasusuario.component/comprasusuario.component';

const routes: Routes = [
  //{path:"cubos/:marca", component:CubosMarcaComponent}
  {path:"", component:HomecubosComponent},
  {path:"cubos/:marca", component:CubosmarcaComponent},
  {path:"login", component:LoginComponent},
  {path:"perfil", component:PerfilComponent},
  {path:"compras", component:ComprasusuarioComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
