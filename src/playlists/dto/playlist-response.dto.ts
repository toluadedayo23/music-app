import { ApiProperty } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";
import { SongResponse } from "src/songs/dto/song-response.dto";
import { UserResponse } from "src/users/dto";

export class PlayListResponse{
      @ApiProperty()
      @Expose()
      id: number;

      @ApiProperty()
      @Expose()
      name: string;

      @ApiProperty({ type: () => [SongResponse] })
      @Type(() => SongResponse)
      @Expose()
      songs: SongResponse[];

      @ApiProperty({ type: () => UserResponse })
      @Type(() => UserResponse)
      @Expose()
      user: UserResponse;
}