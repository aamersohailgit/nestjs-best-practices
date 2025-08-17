import { Controller, Get, Post, Put, Delete, Param, Query, Body, ParseIntPipe } from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';
import { GetUsersDto } from './dtos/get-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
import { UsersService } from './providers/users/users.service';
import { PaginationDto } from '../common/dto/pagination.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  public getUsers(@Query() pagination: PaginationDto) {
    return this.usersService.findAll(pagination);
  }

  // ParseIntPipe ensures ID is a valid number, throws 400 if not
  @Get(':id')
  public getUser(@Param() getUserParams: GetUsersDto) {
    return this.usersService.findOne(getUserParams.id);
  }

  // ValidationPipe provides basic request body validation
  @Post()
  public createUser(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  // ParseIntPipe for ID + ValidationPipe for body data
  @Put(':id')
  public updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.usersService.update(id, updateUserDto);
  }

  // ParseIntPipe ensures ID is a valid number
  @Delete(':id')
  public deleteUser(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.remove(id);
  }

  // ParseIntPipe converts age string to number, validates it's numeric
  @Get('search')
  public searchUsers(
    @Query('name') name: string,
    @Query('age', ParseIntPipe) age: number,
  ) {
    return this.usersService.search(name, age);
  }
}
