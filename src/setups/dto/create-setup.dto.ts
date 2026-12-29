import {
  IsBoolean,
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateSetupDto {
  @IsString({ message: 'Judul setup harus berupa string' })
  @IsNotEmpty({ message: 'Judul setup tidak boleh kosong' })
  @MinLength(3, { message: 'Judul setup minimal 3 karakter' })
  title: string;

  @IsString({ message: 'Nama pemilik harus berupa string' })
  @IsNotEmpty({ message: 'Nama pemilik tidak boleh kosong' })
  owner: string;

  @IsString({ message: 'Kategori harus berupa string' })
  @IsIn(['Programmer', 'Gaming', 'Cozy', 'Minimalist', 'Student', 'Streaming'], {
    message:
      'Kategori harus salah satu dari: Programmer, Gaming, Cozy, Minimalist, Student, Streaming',
  })
  category: string;

  @IsNumber({}, { message: 'Estimasi budget harus berupa angka' })
  @IsPositive({ message: 'Estimasi budget harus bernilai positif' })
  estimatedBudget: number;

  @IsBoolean({ message: 'Status kelengkapan harus bernilai boolean' })
  @IsOptional()
  isCompleted?: boolean;

  @IsString({ message: 'Spesifikasi PC / Laptop harus berupa teks' })
  @IsNotEmpty({ message: 'Spesifikasi PC / Laptop wajib diisi' })
  machine: string;

  @IsString({ message: 'Spesifikasi monitor harus berupa teks' })
  @IsNotEmpty({ message: 'Spesifikasi monitor wajib diisi' })
  monitor: string;

  @IsString({ message: 'Spesifikasi keyboard harus berupa teks' })
  @IsNotEmpty({ message: 'Spesifikasi keyboard wajib diisi' })
  keyboard: string;

  @IsString({ message: 'Spesifikasi mouse harus berupa teks' })
  @IsNotEmpty({ message: 'Spesifikasi mouse wajib diisi' })
  mouse: string;

  @IsString({ message: 'Spesifikasi meja harus berupa teks' })
  @IsNotEmpty({ message: 'Spesifikasi meja wajib diisi' })
  desk: string;

  @IsString({ message: 'Aksesoris lainnya harus berupa teks' })
  @IsOptional()
  other?: string;

  @IsString({ message: 'Deskripsi setup harus berupa teks' })
  @IsOptional()
  description?: string;

  @IsString({ message: 'Foto setup harus berupa teks URL atau base64 gambar' })
  @IsOptional()
  @MaxLength(1500000, { message: 'Ukuran foto terlalu besar' })
  @Matches(
    /^(|https?:\/\/.+|data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+)$/,
    {
      message:
        'Foto harus berupa URL http/https atau gambar JPEG/PNG/WebP valid',
    },
  )
  imageUrl?: string;
}
