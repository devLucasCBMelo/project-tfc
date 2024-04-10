import { NewEntity } from '../Interfaces';
import { ServiceResponse } from '../Interfaces/ServiceResponse';
import { ITeam } from '../Interfaces/ITeam';
import TeamModel from '../models/TeamModel';

export default class TeamService {
  constructor(
    private teamModel: TeamModel = new TeamModel(),
  ) {}

  public async createTeam(team: NewEntity<ITeam>): Promise<ServiceResponse<ITeam>> {
    const newTeam = await this.teamModel.create(team);

    return { status: 'SUCCESSFUL', data: newTeam };
  }

  public async getAllTeams(): Promise<ServiceResponse<ITeam[]>> {
    const allTeams = await this.teamModel.findAll();

    return { status: 'SUCCESSFUL', data: allTeams };
  }
}
