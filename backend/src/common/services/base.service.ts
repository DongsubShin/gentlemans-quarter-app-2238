import { NotFoundException } from '@nestjs/common';
import { BaseEntity } from '../entities/base.entity';
import { BaseRepository } from '../repositories/base.repository';
import { DeepPartial } from 'typeorm';

export abstract class BaseService<T extends BaseEntity> {
  constructor(
    protected readonly repository: BaseRepository<T>,
    protected readonly entityName: string,
  ) {}

  async findAll(): Promise<T[]> {
    return this.repository.findAll();
  }

  async findByIdOrFail(id: string, relations?: string[]): Promise<T> {
    const entity = await this.repository.findById(id, relations);
    if (!entity) {
      throw new NotFoundException(`${this.entityName} with ID ${id} not found`);
    }
    return entity;
  }

  async create(data: DeepPartial<T>): Promise<T> {
    return this.repository.create(data);
  }

  async update(id: string, data: DeepPartial<T>): Promise<T> {
    await this.findByIdOrFail(id);
    const updated = await this.repository.update(id, data);
    return updated!;
  }

  async remove(id: string): Promise<void> {
    await this.findByIdOrFail(id);
    await this.repository.softDelete(id);
  }
}