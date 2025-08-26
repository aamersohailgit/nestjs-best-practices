
import { Injectable } from '@nestjs/common';
import { CreateUserDto } from 'src/users/dtos/create-user.dto';
import { UpdateUserDto } from 'src/users/dtos/update-user.dto';
import { paginate, PaginationDto } from '../../../common/dto/pagination.dto';

/**
 * Service for user CRUD operations
 */
@Injectable()
export class UsersService {
        /**
     * Get all users with pagination
     * @param pagination Pagination parameters
     */
    public findAll(pagination: PaginationDto) {
        // TODO: get users from database in future below code will be removed
        const users = [{ id: 1, name: 'John' }, { id: 2, name: 'Jane' }, { id: 3, name: 'Jim' }, { id: 4, name: 'Jill' }, { id: 5, name: 'Jack' },
            { id: 6, name: 'Jill' }, { id: 7, name: 'Jim' }, { id: 8, name: 'Jill' }, { id: 9, name: 'Jim' }, { id: 10, name: 'Jill' },
            {id: 11, name: 'Jim'}, {id: 12, name: 'Jill'}, {id: 13, name: 'Jim'}, {id: 14, name: 'Jill'}, {id: 15, name: 'Jim'},
            {id: 16, name: 'Jill'}, {id: 17, name: 'Jim'}, {id: 18, name: 'Jill'}, {id: 19, name: 'Jim'}, {id: 20, name: 'Jill'}];
        return paginate(users, users.length, pagination);
    }

        /**
     * Get user by ID
     * @param id User ID
     */
    public findOne(id: number) {
        return `Get user with id: ${id}`;
    }

        /**
     * Create new user
     * @param user User data
     */
    public create(user: CreateUserDto) {
        return `Create user: ${user}`;
    }

        /**
     * Update user
     * @param id User ID
     * @param user Updated user data
     */
    public update(id: number, user: UpdateUserDto) {
        return `Update user with id: ${id}, user: ${user}`;
    }

        /**
     * Delete user
     * @param id User ID
     */
    public remove(id: number) {
        return `Delete user with id: ${id}`;
    }

        /**
     * Search users by name and age
     * @param name User name
     * @param age User age
     */
    public search(name: string, age: number) {
        return `Search user with name: ${name}, age: ${age}`;
    }
}
