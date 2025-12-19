import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreatePlayListDto {
  @ApiProperty({ example: 'My Favorite Songs', description: 'Name of the playlist' })
  @IsString()
  @IsNotEmpty()
  readonly name: string;

  @ApiProperty({ example: [1, 2, 3], description: 'Array of song IDs to be included in the playlist' })
  @IsNotEmpty()
  @IsArray()
  @IsNumber({}, { each: true })
  readonly songs: number[];

  @ApiProperty({ example: 1, description: 'ID of the user creating the playlist' })
  @IsNumber()
  @IsNotEmpty()
  readonly user: number;
}