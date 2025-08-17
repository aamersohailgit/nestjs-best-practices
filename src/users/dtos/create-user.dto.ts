import {
  IsString,
  IsEmail,
  IsNotEmpty,
  Length
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @IsNotEmpty()
  @IsString()
  @Length(1, 100)
  @ApiProperty({ example: 'Shahrukh', description: 'Name of the entity' })
  readonly firstname: string;

  @IsNotEmpty()
  @IsString()
  @Length(1, 100)
  @ApiProperty({ example: 'Khan', description: 'Name of the entity' })
  readonly lastname: string;

  @IsNotEmpty()
  @IsString()
  @IsEmail()
  @Length(1, 100)
  @ApiProperty({
    example: 'user@example.com',
    description: 'Email address',
    format: 'email',
  })
  readonly email: string;

  @IsNotEmpty()
  @IsString()
  @Length(8, 100)
  @ApiProperty({ example: '123456', description: 'Password (will be hashed)' })
  readonly password: string;
}
