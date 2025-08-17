import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class CreatePostMetaOptionDto {
    @ApiProperty({ description: 'Meta option key' })
    @IsString()
    key: string;

    @ApiProperty({ description: 'Meta option value' })
    @IsString()
    value: string;
  }