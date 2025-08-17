import { Injectable } from '@nestjs/common';
import { AuthService } from 'src/auth/providers/auth/auth.service';

@Injectable()
export class UsersService {
  constructor(private readonly authService: AuthService) {}

  public getUsers() {
    return this.authService.findAll();
  }

  public getUser(id: number) {
    return this.authService.findOne(id);
  }

}
