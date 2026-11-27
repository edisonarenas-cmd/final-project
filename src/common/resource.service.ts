import { NotFoundException } from '@nestjs/common';
import { DeepPartial, FindOptionsRelations, ObjectLiteral, Repository } from 'typeorm';

export class ResourceService<T extends ObjectLiteral> {
  constructor(protected readonly repo: Repository<T>, private readonly relations: FindOptionsRelations<T> = {}) {}
  findAll() { return this.repo.find({ relations: this.relations }); }
  async findOne(id: number) {
    const value = await this.repo.findOne({ where: { [this.repo.metadata.primaryColumns[0].propertyName]: id } as any, relations: this.relations });
    if (!value) throw new NotFoundException('Resource not found');
    return value;
  }
  private relationsFromIds(input: any) {
    const value = { ...input };
    for (const relation of this.repo.metadata.relations) {
      const join = relation.joinColumns[0];
      if (!join) continue;
      const foreignKey = join.propertyName;
      if (value[foreignKey] !== undefined) {
        value[relation.propertyName] = { [relation.inverseEntityMetadata.primaryColumns[0].propertyName]: value[foreignKey] };
        delete value[foreignKey];
      }
    }
    return value;
  }
  create(input: DeepPartial<T>) { return this.repo.save(this.repo.create(this.relationsFromIds(input) as DeepPartial<T>)); }
  async update(id: number, input: DeepPartial<T>) {
    const value = await this.repo.preload({ [this.repo.metadata.primaryColumns[0].propertyName]: id, ...this.relationsFromIds(input) } as DeepPartial<T>);
    if (!value) throw new NotFoundException('Resource not found');
    return this.repo.save(value);
  }
  async remove(id: number) {
    const result = await this.repo.delete(id);
    if (!result.affected) throw new NotFoundException('Resource not found');
    return { deleted: true, id };
  }
}
