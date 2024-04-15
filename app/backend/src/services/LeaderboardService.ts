// import { ServiceResponse } from '../Interfaces/ServiceResponse';
import LeaderboardModel from '../models/LeaderboardModel';

export default class LeaderboardService {
  constructor(
    private leaderboardModel = new LeaderboardModel(),
  ) {}

  public async getLeaderboard() {
    const leaderboard = await this.leaderboardModel.teamInfosArray();

    return { status: 'SUCCESSFUL', data: leaderboard };
  }
}
