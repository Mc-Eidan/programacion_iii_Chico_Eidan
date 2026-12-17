// src/categories/categories.service.ts
import {
  BadRequestException, ConflictException, Injectable, NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { Category } from './category.entity';
import { Post } from '../posts/post.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  /**
   * "Programación Web" → "programacion-web"
   *
   * Es `static` a propósito: PostsService la va a reutilizar en la página 6
   * para generar el slug de los artículos, sin tener que inyectar todo
   * CategoriesService solo por una función de texto.
   */
  static generarSlug(texto: string): string {
    return texto
      .toLowerCase()
      .normalize('NFD') // separa cada letra de su tilde
      .replace(/[̀-ͯ]/g, '') // elimina las tildes sueltas
      .replace(/[^a-z0-9]+/g, '-') // todo lo demás pasa a guion
      .replace(/^-+|-+$/g, ''); // sin guiones al principio ni al final
  }

  /**
   * Si el slug ya existe, prueba con "-2", "-3"...
   * `idActual` evita que la categoría choque consigo misma al editarla.
   */
  private async slugUnico(name: string, idActual?: string): Promise<string> {
    const base = CategoriesService.generarSlug(name) || 'categoria';
    let slug = base;
    let n = 2;
    while (
      await this.categoryRepository.findOne({
        where: idActual ? { slug, id: Not(idActual) } : { slug },
      })
    ) {
      slug = `${base}-${n++}`;
    }
    return slug;
  }

  async create(dto: CreateCategoryDto): Promise<Category> {
    const name = dto.name.trim();

    const existente = await this.categoryRepository.findOne({ where: { name } });
    if (existente) {
      throw new ConflictException(`Ya existe una categoría llamada "${name}"`);
    }

    // Un slug escrito a mano que ya existe da 409.
    // Uno generado desde el nombre recibe sufijo: -2, -3...
    let slug = dto.slug?.trim();
    if (slug) {
      const ocupado = await this.categoryRepository.findOne({ where: { slug } });
      if (ocupado) throw new ConflictException(`Ya existe una categoría con el slug "${slug}"`);
    } else {
      slug = await this.slugUnico(name);
    }

    const categoria = this.categoryRepository.create({
      name,
      slug,
      description: dto.description?.trim() ?? '',
      isActive: dto.isActive ?? true,
    });
    return this.categoryRepository.save(categoria);
  }

  async findAll(): Promise<Category[]> {
    // Cuenta los posts en la base, sin traerlos todos solo para contarlos.
    return this.categoryRepository
      .createQueryBuilder('category')
      .loadRelationCountAndMap('category.postsCount', 'category.posts')
      .orderBy('category.name', 'ASC')
      .getMany();
  }

  async findOne(id: string): Promise<Category> {
    const categoria = await this.categoryRepository.findOne({ where: { id } });
    if (!categoria) throw new NotFoundException(`No existe una categoría con el id ${id}`);
    return categoria;
  }

  /** Buscar por slug es lo que usa un frontend para /blog/categoria/programacion-web */
  async findBySlug(slug: string): Promise<Category> {
    const categoria = await this.categoryRepository.findOne({ where: { slug } });
    if (!categoria) throw new NotFoundException(`No existe una categoría con el slug "${slug}"`);
    return categoria;
  }

  /** Los posts que pertenecen a una categoría. */
  async findPosts(id: string): Promise<Post[]> {
    const categoria = await this.categoryRepository.findOne({
      where: { id },
      relations: ['posts'],
    });
    if (!categoria) throw new NotFoundException(`No existe una categoría con el id ${id}`);
    return categoria.posts;
  }

  async update(id: string, dto: UpdateCategoryDto): Promise<Category> {
    const categoria = await this.findOne(id);

    if (dto.isActive === false && categoria.isActive) {
      const publicados = await this.categoryRepository.manager.count(Post, {
        where: { category: { id }, published: true },
      });
      if (publicados > 0) {
        throw new ConflictException(
          `No se puede desactivar: ${publicados} post(s) publicado(s) quedarían huérfanos de navegación.`,
        );
      }
    }

    if (dto.name) {
      const name = dto.name.trim();
      // Not(id) = "otra categoría distinta de esta". Evita el falso conflicto
      // al guardar sin cambiar el nombre.
      const ocupado = await this.categoryRepository.findOne({ where: { name, id: Not(id) } });
      if (ocupado) throw new ConflictException(`Ya existe una categoría llamada "${name}"`);
      categoria.name = name;

      // Si cambió el nombre y no mandaron slug explícito, lo regeneramos.
      if (!dto.slug) categoria.slug = await this.slugUnico(name, id);
    }

    if (dto.slug) {
      const slug = dto.slug.trim();
      const ocupado = await this.categoryRepository.findOne({ where: { slug, id: Not(id) } });
      if (ocupado) throw new ConflictException(`Ya existe una categoría con el slug "${slug}"`);
      categoria.slug = slug;
    }

    if (dto.description !== undefined) categoria.description = dto.description.trim();
    if (dto.isActive !== undefined) categoria.isActive = dto.isActive;

    return this.categoryRepository.save(categoria);
  }

  async remove(id: string, reasignarA?: string): Promise<void> {
    // Pedimos la relación para poder contar los posts.
    const categoria = await this.categoryRepository.findOne({
      where: { id },
      relations: ['posts'],
    });
    if (!categoria) throw new NotFoundException(`No existe una categoría con el id ${id}`);

    if (reasignarA) {
      if (reasignarA.toLowerCase() === categoria.id) {
        throw new BadRequestException('La categoría destino no puede ser la misma que se va a eliminar');
      }
      const destino = await this.categoryRepository.findOne({ where: { id: reasignarA } });
      if (!destino) {
        throw new NotFoundException(`No existe la categoría destino con el id ${reasignarA}`);
      }

      // En una transacción: o se mueven los posts Y se borra, o no pasa nada.
      await this.categoryRepository.manager.transaction(async (manager) => {
        await manager.update(Post, { category: { id } }, { category: { id: destino.id } });
        await manager.delete(Category, id);
      });
      return;
    }

    if (categoria.posts.length > 0) {
      throw new ConflictException(
        `No se puede eliminar: la categoría tiene ${categoria.posts.length} post(s). ` +
          'Desactívala o reasigna sus posts primero.',
      );
    }
    await this.categoryRepository.remove(categoria);
  }
}
