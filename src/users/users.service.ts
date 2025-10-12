import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    this.logger.log(`Creating user: ${createUserDto.email}`);
    const user = this.usersRepository.create(createUserDto);
    const saved = await this.usersRepository.save(user);
    this.logger.log(`User created: id=${saved.id}, email=${saved.email}`);
    return saved;
  }

  async findAll(): Promise<User[]> {
    this.logger.log('Fetching all users');
    const users = await this.usersRepository.find();
    this.logger.log(`Users fetched: count=${users.length}`);
    return users;
  }

  async findOne(id: string): Promise<User | undefined> {
    this.logger.log(`Fetching user: id=${id}`);
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) this.logger.warn(`User not found: id=${id}`);
    return user === null ? undefined : user;
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User | undefined> {
    this.logger.log(`Updating user: id=${id}`);
    await this.usersRepository.update(id, updateUserDto);
    const updated = await this.findOne(id);
    this.logger.log(`User updated: id=${id}`);
    return updated;
  }

  async remove(id: string): Promise<void> {
    this.logger.log(`Deleting user: id=${id}`);
    await this.usersRepository.delete(id);
    this.logger.log(`User deleted: id=${id}`);
  }
}
