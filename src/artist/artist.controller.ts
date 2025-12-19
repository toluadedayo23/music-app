import { Controller, Get } from '@nestjs/common';
import { ArtistService } from './artist.service';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { ArtistResponse } from './dto';

@ApiTags('Artists API')
@Controller('artists')
export class ArtistController {
  constructor(private readonly artistService: ArtistService) {}

  @ApiOkResponse({
    description: 'Retrieve a list of artists',
    type: [ArtistResponse],
  })
  @Get()
  getArtists(): Promise<ArtistResponse[]> {
    return this.artistService.getArtists();
  }
}
