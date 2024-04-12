import { Request, Response, Router } from 'express';
import MatchController from '../controllers/MatchController';

const matchController = new MatchController();

const router = Router();

router.get('/', (req: Request, res: Response) => {
  if (!req.query.inProgress) {
    return matchController.getAllMatches(req, res);
  }
  if (req.query.inProgress === 'true') {
    return matchController.getMatchesInProgress(req, res);
  }
  return matchController.getMatchesNotInProgress(req, res);
});

export default router;
