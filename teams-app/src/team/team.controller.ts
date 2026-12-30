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
  UseGuards,
} from '@nestjs/common';
import { TeamService } from './team.service.js';
import { CreateTeamDto } from './DTO/add-team.dto.js';
import { UpdateTeamDto } from './DTO/update-team.dto.js';
import { JwtAuthGuard } from '../jwt-auth-guard/jwt-auth-guard.guard.js';
import { JwtAdminGuard } from '../jwt-admin-guard/jwt-admin-guard.guard.js';
import { ApiBearerAuth } from '@nestjs/swagger';
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('team')
export class TeamController {
  constructor(private readonly teamService: TeamService) {}
  @UseGuards(JwtAdminGuard)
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
  @UseGuards(JwtAdminGuard)
  @Put('edit/:id')
  async updateTeam(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateTeamDto,
  ) {
    const res = await this.teamService.updateTeam(id, body);
    return { message: 'Team updated successfully', team: res };
  }
  @UseGuards(JwtAdminGuard)
  @Delete('delete/:id')
  async deleteTeam(@Param('id', ParseIntPipe) id: number) {
    await this.teamService.deleteTeam(id);
    return { message: 'Team deleted successfully' };
  }
  @UseGuards(JwtAdminGuard)
  @Patch('restore/:id')
  async restoreTeam(@Param('id', ParseIntPipe) id: number) {
    await this.teamService.restoreTeam(id);
    return { message: 'Team restored successfully' };
  }
}
