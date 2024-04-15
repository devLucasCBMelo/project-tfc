import * as sinon from 'sinon';

import * as chai from 'chai';

// @ts-ignore
import chaiHttp = require('chai-http');

import { App } from '../app';

import SequelizeMatches from '../database/models/SequelizeMatches';
import { inProgressMatchesMock, matchesMock, newMatchMock, notInProgressMatchesMock } from './mocks/Match.mock';
import { bearedTokenMocked } from './mocks/User.mock';


chai.use(chaiHttp);

const { app } = new App;

const { expect } = chai;

describe('Match Test', function() {
  beforeEach(function () {sinon.restore()});

  it('Should return all matches with infos', async function() {
    sinon.stub(SequelizeMatches, 'findAll').resolves(matchesMock as any);

    const { status, body } = await chai.request(app).get('/matches');

    expect(status).to.equal(200);
    expect(body).to.deep.equal(matchesMock);
  });

  it('Shoul return just inProgress matches', async function() {
    sinon.stub(SequelizeMatches, 'findAll').resolves(inProgressMatchesMock as any);

    const { status, body } = await chai.request(app).get('/matches').query({ inProgress: 'true' });

    expect(status).to.equal(200);
    expect(body).to.deep.equal(inProgressMatchesMock);
  });

  it('Should return just not inProgress matches', async function() {
    sinon.stub(SequelizeMatches, 'findAll').resolves(notInProgressMatchesMock as any);

    const { status, body } = await chai.request(app).get('/matches').query({ inProgress: 'false' });

    expect(status).to.equal(200);
    expect(body).to.deep.equal(notInProgressMatchesMock);
  });

  it('Should create a match with 2 differents teams', async function() {
    sinon.stub(SequelizeMatches, 'create').resolves(newMatchMock as any);

    const { status, body } = await chai
    .request(app)
    .post('/matches')
    .set('Authorization', bearedTokenMocked)
    .send({ homeTeamId: 16, awayTeamId: 8, homeTeamGoals: 2, awayTeamGoals: 2});

    expect(status).to.equal(201);
    expect(body).to.deep.equal(newMatchMock)
  })
})