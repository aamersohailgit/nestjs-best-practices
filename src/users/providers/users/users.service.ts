
import { Injectable } from '@nestjs/common';
import { CreateUserDto } from 'src/users/dtos/create-user.dto';
import { UpdateUserDto } from 'src/users/dtos/update-user.dto';
import { paginate, PaginationDto } from '../../../common/dto/pagination.dto';

@Injectable()
export class UsersService {
    public findAll(pagination: PaginationDto) {
        // TODO: get users from database in future below code will be removed
        const users = [{ id: 1, name: 'John' }, { id: 2, name: 'Jane' }, { id: 3, name: 'Jim' }, { id: 4, name: 'Jill' }, { id: 5, name: 'Jack' },
            { id: 6, name: 'Jill' }, { id: 7, name: 'Jim' }, { id: 8, name: 'Jill' }, { id: 9, name: 'Jim' }, { id: 10, name: 'Jill' },
            {id: 11, name: 'Jim'}, {id: 12, name: 'Jill'}, {id: 13, name: 'Jim'}, {id: 14, name: 'Jill'}, {id: 15, name: 'Jim'},
            {id: 16, name: 'Jill'}, {id: 17, name: 'Jim'}, {id: 18, name: 'Jill'}, {id: 19, name: 'Jim'}, {id: 20, name: 'Jill'}];
        return paginate(users, users.length, pagination);
    }

    public findOne(id: number) {
        return `Get user with id: ${id}`;
    }

    public create(user: CreateUserDto) {
        return `Create user: ${user}`;
    }

    public update(id: number, user: UpdateUserDto) {
        return `Update user with id: ${id}, user: ${user}`;
    }

    public remove(id: number) {
        return `Delete user with id: ${id}`;
    }

    public search(name: string, age: number) {
        return `Search user with name: ${name}, age: ${age}`;
    }
}
