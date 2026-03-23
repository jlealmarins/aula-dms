export class UpdateUserDto {
  email?: string;
  password?: string;
  teacherId?: string | null;
  permissions?: string[];
}
