import * as sinon from 'sinon';

import * as chai from 'chai';

// @ts-ignore
import chaiHttp = require('chai-http');

import { App } from '../app';

import SequelizeMatches from '../database/models/SequelizeMatches';
import { inProgressMatchesMock, matchesMock, newMatchMock, notInProgressMatchesMock, wrongNewMatchMock, wrongTeamIdNewMatchMock } from './mocks/Match.mock';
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
  });

  it('Should not create a match with 2 equal teams', async function() {
    sinon.stub(SequelizeMatches, 'create').resolves(wrongNewMatchMock as any);

    const { status, body } = await chai
    .request(app)
    .post('/matches')
    .set('Authorization', bearedTokenMocked)
    .send({ homeTeamId: 16, awayTeamId: 16, homeTeamGoals: 2, awayTeamGoals: 2});

    expect(status).to.equal(422);
    expect(body).to.be.deep.equal({ message: 'It is not possible to create a match with two equal teams'})
  });

  it('Should not create a match if one of teams id no exists in database', async function() {
    sinon.stub(SequelizeMatches, 'create').resolves(wrongTeamIdNewMatchMock as any);

    const { status, body } = await chai
    .request(app)
    .post('/matches')
    .set('Authorization', bearedTokenMocked)
    .send({ homeTeamId: 999, awayTeamId: 880, homeTeamGoals: 2, awayTeamGoals: 2});

    expect(status).to.equal(404);
    expect(body).to.be.deep.equal({ message: 'There is no team with such id!'})
  });
})