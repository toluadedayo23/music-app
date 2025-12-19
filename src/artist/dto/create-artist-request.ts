import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateArtistRequest {
  @ApiProperty({
    description: 'The unique identifier of the user associated with the artist',
  })
  @IsNumber()
  @IsNotEmpty()
  readonly user: number;
}
