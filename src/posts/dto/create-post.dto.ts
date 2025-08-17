import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsArray, IsDateString, IsEnum, IsISO8601, IsObject, IsOptional, IsString, IsUrl, Length, Matches, MinLength } from "class-validator";
import { PostType } from "../enums/postType.enum";
import { PostStatus } from "../enums/postStatus.enum";
import { CreatePostMetaOptionDto } from "./metaOptions-post.dto";
import { Type } from "class-transformer";

export class CreatePostDto {
  @ApiProperty({ description: 'Post title' })
  @IsString()
  title: string;

  @ApiProperty({
    description: 'Type of post',
    enum: PostType,
    example: PostType.POST
  })
  @IsEnum(PostType)
  postType: PostType;

  @ApiProperty({ description: 'URL-friendly slug' })
  @IsString()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'Slug must contain only lowercase letters, numbers, and hyphens'
  })
  slug: string;

  @ApiProperty({
    description: 'Post status',
    enum: PostStatus,
    example: PostStatus.DRAFT
  })
  @IsEnum(PostStatus)
  status: PostStatus;

  @ApiPropertyOptional({ description: 'Post content' })
  @IsOptional()
  @IsString()
  content?: string;

  @ApiPropertyOptional({ description: 'JSON schema for the post' })
  @IsOptional()
  @IsString()
  schema?: string;

  @ApiPropertyOptional({ description: 'Featured image URL' })
  @IsOptional()
  @IsUrl()
  featuredImageUrl?: string;

  @ApiProperty({ description: 'Publish date', example: '2025-08-13T10:00:00Z' })
  @IsDateString()
  @IsISO8601()
  publishOn: Date;

  @ApiProperty({ description: 'Array of tags', type: [String] })
  @IsArray()
  @IsString({ each: true })
  @MinLength(3, {
    message: 'Tags must be at least 3 characters long'
  })
  tags?: string[];

  @ApiProperty({
    description: 'Meta options array',
    type: [CreatePostMetaOptionDto]
  })
  @IsArray()
  @Type(() => CreatePostMetaOptionDto)
  @IsObject({ each: true })
  metaOptions: CreatePostMetaOptionDto[];
}