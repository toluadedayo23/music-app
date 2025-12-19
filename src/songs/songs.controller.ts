import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
} from '@nestjs/swagger';
import { PageResponse } from 'src/common/page';
import { GetUser, Roles } from 'src/security/decorator';
import { JwtGaurd, RolesGuard } from 'src/security/guard';
import { UserRole } from 'src/users/dto';
import { User } from 'src/users/user.entity';
import { CreateSongDto, SongResponse } from './dto';
import { SongsService } from './songs.service';

@ApiBearerAuth()
@Controller('songs')
@UseGuards(JwtGaurd, RolesGuard)
export class SongsController {
  constructor(
    private songsService: SongsService,
    // @Inject('CONNECTION') private connection: Connection
  ) {
    // console.log(`This is the connection string: ${this.connection.CONNECTION_NAME}`);
  }

  @ApiCreatedResponse({
    description: 'Song successfully created',
    type: SongResponse,
  })
  @HttpCode(HttpStatus.CREATED)
  @Roles(UserRole.ARTIST)
  @Post()
  createSong(@Body() dto: CreateSongDto): Promise<SongResponse> {
    return this.songsService.create(dto);
  }

  @ApiOkResponse({
    description: 'Songs successfully retrieved',
    type: [SongResponse],
  })
  @Get()
  findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ): Promise<PageResponse<SongResponse>> {
    return this.songsService.paginate(page, limit);
  }

  @ApiOkResponse({
    description: 'Song successfully retrieved',
    type: SongResponse,
  })
  @Get(':id')
  findSong(@Param('id', ParseIntPipe) id: number): Promise<SongResponse> {
    return this.songsService.findOne(id);
  }

  @ApiOkResponse({
    description: 'Song successfully updated',
    type: SongResponse,
  })
  @Roles(UserRole.ARTIST)
  @Put(':id')
  updateSong(
    @GetUser() user: User,
    @Param('id', ParseIntPipe) id: number,
    @Body() request: Partial<CreateSongDto>,
  ): Promise<SongResponse> {
    return this.songsService.update(user, id, request);
  }

  @ApiNoContentResponse({
    description: 'Song successfully deleted',
  })
  @Roles(UserRole.ADMIN, UserRole.ARTIST)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  removeSong(
    @GetUser() user: User,
    @Param('id', ParseIntPipe) id: number,
  ): void {
    this.songsService.remove(user, id);
  }
}
