import {
  BadRequestException,
  Body,
  Injectable,
  NotFoundException,
  Param,
  Put,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from './student.entity';
import { Repository } from 'typeorm';
import { NotFoundError } from 'rxjs';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private studnetRepository: Repository<Student>,
  ) {}
  async create(student: Partial<Student>) {
    return this.studnetRepository.save(student);
  }
  // async create(data: Partial<Student>) {
  //   try {
  //     const newStudent = this.studnetRepository.create(data);
  //     return await this.create(newStudent);
  //   } catch (error) {
  //     console.log(error);
  //     throw new BadRequestException('Database error');
  //   }
  // }

  async findAll() {
    return await this.studnetRepository.find();
  }
  async findOne(id: number) {
    const student = await this.studnetRepository.findOneBy({ id });
    if (!student) {
      throw new NotFoundException(`student with this ${id}is not available`);
    }
    return student;
  }
  async updatestudent(id: number, updatedStudent: Partial<Student>) {
    const student = await this.studnetRepository.findOneBy({ id });
    if (!student) {
      throw new NotFoundException('invalid student');
    }
    Object.assign(student, updatedStudent);
    return this.studnetRepository.save(student);
  }

  async deleteStudent(id: number): Promise<string> {
    const student = await this.studnetRepository.findOneBy({ id });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    await this.studnetRepository.remove(student);

    return 'Student deleted successfully';
  }
}
