import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CategoryEntity } from './Entity/Category.Entity';
import { CreateCategoryDTO } from './DTO/category.dto';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(CategoryEntity)
    private readonly categoryRepository: Repository<CategoryEntity>,
  ) {}

  public async create(data: CreateCategoryDTO): Promise<CategoryEntity> {
    const category = this.categoryRepository.create(data);
    return this.categoryRepository.save(category);
  }

  public async findOne(id: number): Promise<CategoryEntity | null> {
    return this.categoryRepository.findOne({ where: { id } });
  }

  public async update(
    id: number,
    data: CreateCategoryDTO,
  ): Promise<CategoryEntity> {
    const category = await this.findOne(id);
    if (!category) {
      throw new HttpException(
        'This category does not exist',
        HttpStatus.NOT_FOUND,
      );
    }

    await this.categoryRepository.update(id, data);
    const updatedCategory = await this.findOne(id);
    if (!updatedCategory) {
      throw new HttpException(
        'Failed to update category',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    return updatedCategory;
  }
}
