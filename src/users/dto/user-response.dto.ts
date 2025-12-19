import { Expose, Transform } from 'class-transformer';
import { UserRole } from './role.enum';
import { ApiProperty } from '@nestjs/swagger';

export class UserResponse {
  @ApiProperty()
  @Expose()
  id: number;

  // @Transform(({obj}) => `${obj.firstName?.toUpperCase() ?? ''} ${obj.middleName?.toUpperCase() ?? ''} ${obj.lastName?.toUpperCase() ?? ''}`)
  @ApiProperty()
  @Transform(({ obj }) =>
    [obj.firstName, obj.middleName, obj.lastName]
      .filter(Boolean)
      .map((name) => name.charAt(0).toUpperCase() + name.slice(1).toLowerCase())
      .join(' '),
  )
  @Expose()
  name: string;

  @ApiProperty()
  @Expose()
  email: string;

  @ApiProperty()
  @Expose()
  role: UserRole;
}
