import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { ArtistResponse } from 'src/artist/dto';

export class SongResponse {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  title: string;

  @ApiProperty()
  @Expose()
  releasedDate: Date;

  @ApiProperty()
  @Expose()
  duration: string;

  @ApiProperty()
  @Expose()
  lyrics: string;

  @ApiProperty({ type: () => [ArtistResponse] })
  @Type(() => ArtistResponse)
  @Expose()
  artists: ArtistResponse[];
}
