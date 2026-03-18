import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Student {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: '100', nullable: true })
  name?: string;

  @Column({ type: 'int' })
  age: number;
}
