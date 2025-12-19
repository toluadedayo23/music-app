import { Artist } from 'src/artist/artist.entity';
import { Playlist } from 'src/playlists/playlist.entity';
import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn
} from 'typeorm';

@Entity('songs')
export class  Song {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({type:'date', default: () => 'NOW()'})
  releasedDate: Date;

  @Column({ default: '0:00' })
  duration: string;

  @Column('text', {nullable:true})
  lyrics?: string;

  @ManyToMany(() => Artist, (artist) => artist.songs, { cascade: true })
    @JoinTable({
    name: 'songs_artists',
    joinColumn: { name: 'song_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'artist_id', referencedColumnName: 'id' },
  })
  artists: Artist[];

  @ManyToMany(() => Playlist, (playlist) => playlist.songs)
  playlists: Playlist[];
}
