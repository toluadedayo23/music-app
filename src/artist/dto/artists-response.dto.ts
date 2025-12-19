import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { UserResponse } from 'src/users/dto';

export class ArtistResponse {
  @ApiProperty({
    description: 'The unique identifier of the artist',
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    description: 'User associated with the artist',
    type: () => UserResponse,
  })
  @Type(() => UserResponse)
  @Expose()
  user: UserResponse;
}
