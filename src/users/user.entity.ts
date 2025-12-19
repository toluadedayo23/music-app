import { Playlist } from 'src/playlists/playlist.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { UserRole } from './dto';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column({ nullable: true })
  middleName?: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.CUSTOMER,
  })
  role: UserRole;

  @OneToMany(() => Playlist, (playList) => playList.user)
  playLists: Playlist[];

  @Column({ type: 'text', nullable: true })
  twoFASecret: string | null;

  @Column({ default: false })
  isTwoFactorEnabled: boolean;

  @Column({nullable: true, unique: true})
  apiKey: string;
}
