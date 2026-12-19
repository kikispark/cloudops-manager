import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TeamEntity } from './entities/team.entity.js';
import { Repository } from 'typeorm';
import { CreateTeamDto } from './DTO/add-team.dto.js';
import { UpdateTeamDto } from './DTO/update-team.dto.js';

@Injectable()
export class TeamService {
  constructor(
    @InjectRepository(TeamEntity)
    private readonly teamRepo: Repository<TeamEntity>,
  ) {}
  async getAllTeams() {
    return await this.teamRepo.find();
  }
  async getTeamById(id: number) {
    const res = await this.teamRepo.findOne({ where: { id: id } });
    if (!res) {
      throw new NotFoundException(`Team with ID ${id} not found`);
    }
    return res;
  }

  async createTeam(newTeam: CreateTeamDto) {
    const existingTeam = await this.teamRepo.findOne({
      where: { name: newTeam.name },
      withDeleted: true,
    });
    if (existingTeam) {
      throw new ConflictException(`Team "${newTeam.name}" already exists`);
    }
    return await this.teamRepo.save(newTeam);
  }

  async updateTeam(id: number, newData: UpdateTeamDto) {
    if (newData.name) {
      const existingTeam = await this.teamRepo.findOne({
        where: { name: newData.name },
        withDeleted: true,
      });
      if (existingTeam && existingTeam.id !== id) {
        throw new ConflictException(`Team "${newData.name}" already exists`);
      }
    }

    const updated = await this.teamRepo.preload({
      id: id,
      ...newData,
    });
    if (!updated) {
      throw new NotFoundException(`Team with ID ${id} not found`);
    }
    return await this.teamRepo.save(updated);
  }
  async deleteTeam(id: number) {
    const res = await this.teamRepo.softDelete({ id: id });
    if (res.affected === 0) {
      throw new NotFoundException(`Team with ID ${id} not found`);
    }
  }

  async restoreTeam(id: number) {
    const res = await this.teamRepo.restore({ id: id });
    if (res.affected === 0) {
      throw new NotFoundException(`Team with ID ${id} not found`);
    }
  }
}
