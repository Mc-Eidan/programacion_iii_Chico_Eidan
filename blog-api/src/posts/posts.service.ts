// src/posts/posts.service.ts
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { Post } from './post.entity';
import { Category } from '../categories/category.entity';
import { User } from '../users/user.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { CategoriesService } from '../categories/categories.service';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,

    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  private async buscarCategoria(categoryId: string): Promise<Category> {
    const categoria = await this.categoryRepository.findOne({ where: { id: categoryId } });
    if (!categoria) {
      throw new NotFoundException(`No existe una categoría con el id ${categoryId}`);
    }
    return categoria;
  }

  private async buscarAutor(authorId: string): Promise<User> {
    const autor = await this.userRepository.findOne({ where: { id: authorId } });
    if (!autor) {
      throw new NotFoundException(`No existe un usuario con el id ${authorId}`);
    }
    return autor;
  }

  /**
   * Dos artículos pueden llamarse igual, pero el slug es UNIQUE.
   * Si "introduccion-a-nestjs" ya existe, probamos "-2", "-3"...
   * El `idActual` permite reutilizar esto al editar: el post no debe
   * chocar consigo mismo.
   */
  private async slugUnico(title: string, idActual?: string): Promise<string> {
    const base = CategoriesService.generarSlug(title) || 'post';
    let slug = base;
    let n = 2;
    while (
      await this.postRepository.findOne({
        where: idActual ? { slug, id: Not(idActual) } : { slug },
      })
    ) {
      slug = `${base}-${n++}`;
    }
    return slug;
  }

  /** Los primeros 297 caracteres más "...". Si el contenido ya cabe, va entero. */
  private generarExcerpt(content: string): string {
    return content.length > 300 ? `${content.slice(0, 297)}...` : content;
  }

  async create(dto: CreatePostDto): Promise<Post> {
    const category = await this.buscarCategoria(dto.categoryId);
    const author = dto.authorId ? await this.buscarAutor(dto.authorId) : null;

    if (dto.published && !author) {
      throw new BadRequestException('Un post publicado necesita autor');
    }

    const post = this.postRepository.create({
      title: dto.title.trim(),
      slug: await this.slugUnico(dto.title),
      content: dto.content,
      excerpt: dto.excerpt ?? this.generarExcerpt(dto.content),
      published: dto.published ?? false,
      category,
      author,
    });
    return this.postRepository.save(post);
  }

  async findAll(): Promise<Post[]> {
    // Sin `relations`: category y author vienen solos porque son eager.
    return this.postRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<Post> {
    const post = await this.postRepository.findOne({ where: { id } });
    if (!post) throw new NotFoundException(`No existe un post con el id ${id}`);
    return post;
  }

  async findBySlug(slug: string): Promise<Post> {
    const post = await this.postRepository.findOne({ where: { slug } });
    if (!post) throw new NotFoundException(`No existe un post con el slug "${slug}"`);
    return post;
  }

  /** Posts publicados de una categoría, buscando por el slug de la categoría. */
  async findPublishedByCategorySlug(slug: string): Promise<Post[]> {
    const categoria = await this.categoryRepository.findOne({ where: { slug } });
    if (!categoria) {
      throw new NotFoundException(`No existe una categoría con el slug "${slug}"`);
    }
    return this.postRepository.find({
      where: { category: { id: categoria.id }, published: true },
      order: { createdAt: 'DESC' },
    });
  }

  async update(id: string, dto: UpdatePostDto): Promise<Post> {
    const post = await this.findOne(id);

    if (dto.categoryId) post.category = await this.buscarCategoria(dto.categoryId);
    if (dto.authorId) post.author = await this.buscarAutor(dto.authorId);

    // Depende del estado guardado, por eso no se puede validar en el DTO.
    if (dto.published === true && !post.published && !post.author) {
      throw new BadRequestException('Un post publicado necesita autor');
    }

    if (dto.title !== undefined) {
      post.title = dto.title.trim();
      post.slug = await this.slugUnico(dto.title, id);
    }
    if (dto.content !== undefined) {
      // Solo se regenera el extracto automático; uno escrito a mano se respeta.
      const eraAutomatico = !post.excerpt || post.excerpt === this.generarExcerpt(post.content);
      if (eraAutomatico) post.excerpt = this.generarExcerpt(dto.content);
      post.content = dto.content;
    }
    if (dto.excerpt !== undefined) post.excerpt = dto.excerpt;
    if (dto.published !== undefined) post.published = dto.published;

    return this.postRepository.save(post);
  }

  async remove(id: string): Promise<void> {
    const post = await this.findOne(id);
    await this.postRepository.remove(post);
  }
}
