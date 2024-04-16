import * as sinon from 'sinon';

import * as chai from 'chai';

// @ts-ignore
import chaiHttp = require('chai-http');

import { App } from '../app';
import SequelizeTeams from '../database/models/SequelizeTeams';
import SequelizeMatches from '../database/models/SequelizeMatches';
import { leaderboardAwayOrdernedMock, leaderboardHomeOrdernedMock, leaderboardOrdernedMock } from './mocks/Leaderboard.mock';
import { allTeams, teams } from './mocks/Team.mock';
import { matchesMock } from './mocks/Match.mock';

chai.use(chaiHttp);

const { app } = new App;

const { expect } = chai;

describe('Leaderboard Test', function() {
  
  beforeEach(function () {sinon.restore()});

  it('Should return the leaderboard ordened', async function() {
    sinon.stub(SequelizeMatches, 'findAll').resolves(matchesMock as any);
    sinon.stub(SequelizeTeams, 'findAll').resolves(allTeams as any);

    const { status, body } = await chai.request(app).get('/leaderboard');

    expect(status).to.equal(200);
    expect(body).to.deep.equal(leaderboardOrdernedMock);
  });

  it('Shoud return the leaderboard home teams ordened', async function() {
    sinon.stub(SequelizeMatches, 'findAll').resolves(matchesMock as any);
    sinon.stub(SequelizeTeams, 'findAll').resolves(allTeams as any);

    const { status, body } = await chai.request(app).get('/leaderboard/home');

    expect(status).to.equal(200);
    expect(body).to.deep.equal(leaderboardHomeOrdernedMock);
  });

  it('Shoud return the leaderboard away teams ordened', async function() {
    sinon.stub(SequelizeMatches, 'findAll').resolves(matchesMock as any);
    sinon.stub(SequelizeTeams, 'findAll').resolves(allTeams as any);

    const { status, body } = await chai.request(app).get('/leaderboard/away');

    expect(status).to.equal(200);
    expect(body).to.deep.equal(leaderboardAwayOrdernedMock);
  });
});