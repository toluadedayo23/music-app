import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { PlaylistsService } from './playlists.service';
import { CreatePlayListDto, PlayListResponse } from './dto';
import { ApiCreatedResponse } from '@nestjs/swagger';

@Controller('playlists')
export class PlaylistsController {
  constructor(private playListService: PlaylistsService) {}

  @ApiCreatedResponse({
    description: 'Playlist successfully created',
    type: PlayListResponse,
  })
  @HttpCode(HttpStatus.CREATED)
  @Post()
  private create(
    @Body() playlistDTO: CreatePlayListDto,
  ): Promise<PlayListResponse> {
    return this.playListService.create(playlistDTO);
  }
}
