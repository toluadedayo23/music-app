import { ApiProperty } from '@nestjs/swagger';
import {
    IsArray,
    IsDateString,
    IsInt,
    IsMilitaryTime,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsString,
    Matches
} from 'class-validator';

export class CreateSongDto {

  @ApiProperty({ description: 'Title of the song' })
  @IsString()
  @IsNotEmpty()
  readonly title: string;

  @ApiProperty({ description: 'List of artist IDs' }) 
  @IsNotEmpty()
  @IsArray()
  @IsNumber({}, { each: true })
  readonly artists: number[];

  @ApiProperty({ description: 'Release date of the song' })
  @IsDateString()
  @IsNotEmpty()
  readonly releasedDate: Date;

  @ApiProperty({ description: 'Duration of the song in MM:SS format' })
  @IsString()
  @Matches(/^\d{2}:\d{2}$/, { message: 'Duration must be in MM:SS format' })
  readonly duration: string;

  @ApiProperty({ description: 'Lyrics of the song', required: false })
  @IsString()
  @IsOptional()
  readonly lyrics?: string
}
