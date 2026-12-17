// src/users/users.service.ts
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

const RONDAS_BCRYPT = 10;

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // ── CREATE ───────────────────────────────────────────────────────────
  async create(dto: CreateUserDto): Promise<User> {
    const email = dto.email.trim().toLowerCase();
    // En minúsculas, igual que el email: "Ana" y "ana" no pueden coexistir.
    const username = dto.username.trim().toLowerCase();

    // Comprobamos ANTES para poder dar un mensaje útil. Sin esto, el
    // UNIQUE de PostgreSQL lanzaría un error 500 con un texto ilegible
    // del driver ("duplicate key value violates unique constraint...").
    const existente = await this.userRepository.findOne({
      where: [{ email }, { username }], // un arreglo en `where` significa OR
    });

    if (existente) {
      throw new ConflictException(
        existente.email === email
          ? 'Ya existe un usuario con ese correo'
          : 'Ese nombre de usuario ya está tomado',
      );
    }

    const user = this.userRepository.create({
      username,
      email,
      password: await bcrypt.hash(dto.password, RONDAS_BCRYPT),
      role: dto.role ?? 'user',
      isActive: dto.isActive ?? true,
    });

    const guardado = await this.userRepository.save(user);

    // save() devuelve el objeto que le pasamos, que SÍ trae el hash.
    // Lo quitamos antes de devolverlo al controlador.
    delete (guardado as Partial<User>).password;
    return guardado;
  }

  // ── READ ─────────────────────────────────────────────────────────────
  /** En la página 10 este método pasa a recibir QueryDto y devolver paginado. */
  async findAll(): Promise<User[]> {
    return this.userRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`No existe un usuario con el id ${id}`);
    }
    return user;
  }

  async findByUsername(username: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { username: username.trim().toLowerCase() },
    });
    if (!user) {
      throw new NotFoundException(`No existe un usuario con el nombre ${username}`);
    }
    return user;
  }

  async estadisticas() {
    const [total, activos, roles] = await Promise.all([
      this.userRepository.count(),
      this.userRepository.count({ where: { isActive: true } }),
      this.userRepository
        .createQueryBuilder('user')
        .select('user.role', 'role')
        .addSelect('COUNT(*)', 'cantidad')
        .groupBy('user.role')
        .getRawMany<{ role: string; cantidad: string }>(),
    ]);

    // PostgreSQL devuelve COUNT(*) como texto, por eso el Number().
    const porRol: Record<string, number> = { user: 0, admin: 0 };
    for (const fila of roles) {
      porRol[fila.role] = Number(fila.cantidad);
    }

    return { total, activos, inactivos: total - activos, porRol };
  }

  /**
   * Usado por el login (página 7). Es el ÚNICO método que trae el hash,
   * porque la entidad marca password con select: false.
   */
  async findByEmailWithPassword(email: string): Promise<User | null> {
    return this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', { email: email.trim().toLowerCase() })
      .getOne();
  }

  // ── UPDATE ───────────────────────────────────────────────────────────
  async update(id: string, dto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id); // reutiliza el 404

    if (dto.email) {
      const email = dto.email.trim().toLowerCase();
      const ocupado = await this.userRepository.findOne({ where: { email } });
      // El `ocupado.id !== id` permite "cambiar" el correo por el mismo.
      if (ocupado && ocupado.id !== id) {
        throw new ConflictException('Ya existe un usuario con ese correo');
      }
      user.email = email;
    }

    if (dto.username) {
      const username = dto.username.trim().toLowerCase();
      const ocupado = await this.userRepository.findOne({ where: { username } });
      if (ocupado && ocupado.id !== id) {
        throw new ConflictException('Ese nombre de usuario ya está tomado');
      }
      user.username = username;
    }

    // Si llega una contraseña nueva, se vuelve a hashear.
    // NUNCA se guarda en texto plano, ni siquiera "temporalmente".
    if (dto.password) {
      user.password = await bcrypt.hash(dto.password, RONDAS_BCRYPT);
    }

    if (dto.role !== undefined) user.role = dto.role;
    if (dto.isActive !== undefined) user.isActive = dto.isActive;

    const guardado = await this.userRepository.save(user);
    delete (guardado as Partial<User>).password;
    return guardado;
  }

  /** Lanza 409 si el usuario es el último administrador activo. */
  private async verificarUltimoAdmin(user: User): Promise<void> {
    if (user.role !== 'admin' || !user.isActive) return;

    const admins = await this.userRepository.count({
      where: { role: 'admin', isActive: true },
    });
    if (admins <= 1) {
      throw new ConflictException('No puedes eliminar al último administrador');
    }
  }

  // ── DELETE ───────────────────────────────────────────────────────────
  async remove(id: string): Promise<void> {
    const user = await this.findOne(id);
    await this.verificarUltimoAdmin(user);
    await this.userRepository.remove(user);
  }

  /**
   * Alternativa recomendada al borrado físico: desactivar.
   * Si un usuario escribió posts, borrarlo de verdad rompería esas
   * relaciones. Desactivarlo conserva el historial.
   */
  async desactivar(id: string): Promise<User> {
    const user = await this.findOne(id);
    await this.verificarUltimoAdmin(user);
    user.isActive = false;
    return this.userRepository.save(user);
  }
}
