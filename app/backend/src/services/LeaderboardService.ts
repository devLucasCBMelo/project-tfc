// import { ServiceResponse } from '../Interfaces/ServiceResponse';
import LeaderboardModel from '../models/LeaderboardModel';
import LeaderboardHomeModel from '../models/LeaderboardHomeModel';

export default class LeaderboardService {
  constructor(
    private leaderboardModel = new LeaderboardModel(),
    private leaderboardHomeModel = new LeaderboardHomeModel(),
  ) {}

  public async getLeaderboard() {
    const leaderboard = await this.leaderboardModel.teamInfosArray();

    return { status: 'SUCCESSFUL', data: leaderboard };
  }

  public async getLeaderboardHome() {
    const leaderboard = await this.leaderboardHomeModel.teamHomeInfosArray();

    return { status: 'SUCCESSFUL', data: leaderboard };
  }
}
