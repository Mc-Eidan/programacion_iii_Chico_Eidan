// src/posts/dto/create-post.dto.ts
import { IsBoolean, IsOptional, IsString, IsUUID, Length } from 'class-validator';

export class CreatePostDto {
  @IsString()
  @Length(5, 200, { message: 'El título debe tener entre 5 y 200 caracteres' })
  title: string;

  @IsString()
  @Length(10, 50000, { message: 'El contenido debe tener al menos 10 caracteres' })
  content: string;

  /** Opcional: si no se envía, el servicio lo genera desde el contenido. */
  @IsOptional()
  @IsString()
  @Length(1, 300, { message: 'El extracto debe tener entre 1 y 300 caracteres' })
  excerpt?: string;

  /**
   * El cliente envía el ID, no el objeto. El servicio lo resuelve a una
   * entidad real — y de paso comprueba que exista.
   */
  @IsUUID('4', { message: 'categoryId debe ser un UUID válido' })
  categoryId: string;

  @IsOptional()
  @IsUUID('4', { message: 'authorId debe ser un UUID válido' })
  authorId?: string;

  @IsOptional()
  @IsBoolean()
  published?: boolean;
}
