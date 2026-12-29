import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class ParseSetupDto {
  @IsString({ message: 'Teks deskripsi setup harus berupa teks' })
  @IsNotEmpty({ message: 'Teks deskripsi setup tidak boleh kosong' })
  @MinLength(10, { message: 'Deskripsi setup minimal 10 karakter' })
  @MaxLength(1000, { message: 'Deskripsi setup maksimal 1000 karakter' })
  prompt: string;
}
