import { Request, Response } from 'express';
import MatchService from '../services/MatchService';

export default class MatchController {
  constructor(
    private matchService = new MatchService(),
  ) {}

  public async getAllMatches(_req: Request, res: Response) {
    const serviceResponse = await this.matchService.getAllMatches();

    res.status(200).json(serviceResponse.data);
  }

  public async getMatchesInProgress(_req: Request, res: Response) {
    const serviceResponse = await this.matchService.getMatchesInProgress();

    res.status(200).json(serviceResponse.data);
  }

  public async getMatchesNotInProgress(_req: Request, res: Response) {
    const serviceResponse = await this.matchService.getMatchesNotInProgress();

    res.status(200).json(serviceResponse.data);
  }

  public async finishInProgressMatch(req: Request, res: Response) {
    const { id } = req.params;

    await this.matchService.finishInProgressMatch(Number(id));
    res.status(200).json({ message: 'finished' });
  }

  public async editGoasMatch(req: Request, res: Response) {
    const { id } = req.params;
    const { homeTeamGoals, awayTeamGoals } = req.body;

    const serviceResponse = await this
      .matchService.editGoasMatch(Number(id), homeTeamGoals, awayTeamGoals);

    res.status(200).json(serviceResponse.data);
  }

  public async registerNewMatch(req: Request, res: Response): Promise<Response> {
    console.log('opa');

    const { homeTeamId, awayTeamId, homeTeamGoals, awayTeamGoals } = req.body;

    const serviceResponse = await this.matchService
      .registerNewMatch(homeTeamId, awayTeamId, homeTeamGoals, awayTeamGoals);

    return res.status(201).json(serviceResponse.data);
  }
}
