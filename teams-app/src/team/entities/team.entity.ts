import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { TimeStamp } from '../../generics/timestamp.js';

@Entity('team')
export class TeamEntity extends TimeStamp {
    
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;
}
