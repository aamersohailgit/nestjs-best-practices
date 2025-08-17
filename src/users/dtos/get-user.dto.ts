import { IsInt, IsOptional, IsPositive } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PaginationDto } from '../../common/dto/pagination.dto';

export class GetUsersDto extends PaginationDto {

@IsInt()
@IsPositive()
@IsOptional()
@Type(() => Number)
@ApiProperty({
    description: 'The ID of the user',
    example: 1,
})
id: number;

}