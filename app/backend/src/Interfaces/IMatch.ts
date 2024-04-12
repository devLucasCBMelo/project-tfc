interface HomeTeam {
  homeTeam?: any,
  awayTeam?: any,
}

export interface IMatch extends HomeTeam {
  id: number,
  homeTeamId: number,
  homeTeamGoals: number,
  awayTeamId: number,
  awayTeamGoals: number,
  inProgress: boolean,
}
