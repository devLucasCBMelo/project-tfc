import { NextFunction, Request, Response, Router } from 'express';
import MatchValidation from '../middlewares/match.middleware';
import MatchController from '../controllers/MatchController';
import Validations from '../middlewares/login.middleware';

const matchController = new MatchController();

const router = Router();

router.patch(
  '/:id/finish',
  (req: Request, res: Response, next: NextFunction) => Validations.validateToken(req, res, next),
  (req: Request, res: Response) => matchController.finishInProgressMatch(req, res),
);

router.patch(
  '/:id',
  (req: Request, res: Response, next: NextFunction) => Validations.validateToken(req, res, next),
  (req: Request, res: Response) => matchController.editGoasMatch(req, res),
);

router.get('/', (req: Request, res: Response) => {
  if (!req.query.inProgress) {
    return matchController.getAllMatches(req, res);
  }

  if (req.query.inProgress === 'true') {
    return matchController.getMatchesInProgress(req, res);
  }

  return matchController.getMatchesNotInProgress(req, res);
});

router.post(
  '/',
  (req: Request, res: Response, next: NextFunction) => Validations.validateToken(req, res, next),
  (req: Request, res: Response, next: NextFunction) => MatchValidation
    .validationMatchInfos(req, res, next),
  (req: Request, res: Response) => matchController.registerNewMatch(req, res),
);

export default router;
