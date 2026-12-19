import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { TeamService } from './team.service.js';
import { CreateTeamDto } from './DTO/add-team.dto.js';
import { UpdateTeamDto } from './DTO/update-team.dto.js';

@Controller('team')
export class TeamController {
  constructor(private readonly teamService: TeamService) {}

  @Post('add')
  async addTeam(@Body() body: CreateTeamDto) {
    const res = await this.teamService.createTeam(body);
    return { message: 'Team added successfully', id: res.id };
  }

  @Get('all')
  async getAllTeams() {
    const res = await this.teamService.getAllTeams();
    return { teams: res };
  }

  @Get(':id')
  async getTeamById(@Param('id', ParseIntPipe) id: number) {
    const res = await this.teamService.getTeamById(id);
    return { team: res };
  }

  @Put('edit/:id')
  async updateTeam(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateTeamDto,
  ) {
    const res = await this.teamService.updateTeam(id, body);
    return { message: 'Team updated successfully', team: res };
  }

  @Delete('delete/:id')
  async deleteTeam(@Param('id', ParseIntPipe) id: number) {
    await this.teamService.deleteTeam(id);
    return { message: 'Team deleted successfully' };
  }

  @Patch('restore/:id')
  async restoreTeam(@Param('id', ParseIntPipe) id: number) {
    await this.teamService.restoreTeam(id);
    return { message: 'Team restored successfully' };
  }
}
