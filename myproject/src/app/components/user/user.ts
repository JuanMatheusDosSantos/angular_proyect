import {Component} from '@angular/core';
import {User} from '../../models/user';

@Component({
  selector: 'app-user',
  standalone: true,
  template: `
    <h2>Usuario</h2>
    <p>Nombre: {{ user.name }}</p>
    <p>Email: {{ user.email }}</p>
    <p>Activo: {{ user.isActive }}</p>
  `
})
export class UserComponent {
  user: User = this.getUser();

  getUser(): User {
    return {
      id: 1,
      name: 'Juan',
      email: 'juan@email.com',
      isActive: true
    };
  }
}
