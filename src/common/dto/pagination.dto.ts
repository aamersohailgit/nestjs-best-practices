import { Type } from 'class-transformer';
import { IsOptional, IsPositive, Max } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class PaginationDto {
  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsPositive()
  page: number = 1;

  @ApiPropertyOptional({ default: 10, maximum: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsPositive()
  @Max(100)
  limit: number = 10;

  get skip(): number {
    return (this.page - 1) * this.limit;
  }
}

export class PaginatedResponse<T> {
  @ApiProperty({ isArray: true }) data: T[];
  @ApiProperty() total: number;
  @ApiProperty() page: number;
  @ApiProperty() totalPages: number;
  @ApiProperty() limit: number;
  @ApiProperty() itemCount: number;
  @ApiProperty() hasNextPage: boolean;
  @ApiProperty() hasPrevPage: boolean;
  @ApiProperty({ nullable: true }) nextPage?: number | null;
  @ApiProperty({ nullable: true }) prevPage?: number | null;

  static create<T>(data: T[], total: number, page: number, limit: number): PaginatedResponse<T> {
    const totalPages = Math.ceil(total / limit);
    const itemCount = data.length;
    const hasPrevPage = page > 1;
    const hasNextPage = page < totalPages;
    const prevPage = hasPrevPage ? page - 1 : null;
    const nextPage = hasNextPage ? page + 1 : null;

    return {
      data,
      total,
      page,
      totalPages,
      limit,
      itemCount,
      hasNextPage,
      hasPrevPage,
      nextPage,
      prevPage,
    };
  }
}

// keep paginate() slicing and pass limit/page through
export function paginate<T>(data: T[], total: number, pagination: PaginationDto): PaginatedResponse<T> {
  const page = pagination.page ?? 1;
  const limit = pagination.limit ?? 10;
  const start = (page - 1) * limit;
  const sliced = data.slice(start, start + limit);
  return PaginatedResponse.create(sliced, total, page, limit);
}