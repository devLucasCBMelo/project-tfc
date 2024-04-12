import * as sinon from 'sinon';
import * as chai from 'chai';

// @ts-ignore
import chaiHttp = require('chai-http');

import { App } from '../app';

import SequelizeUsers from '../database/models/SequelizeUsers';

import { user, tokenMocked, emailMocked, passwordMocked, invalidEmailMocked, bearedTokenMocked } from './mocks/User.mock';

chai.use(chaiHttp);

const { app } = new App();

const { expect } = chai;

describe('Users Test', function() {
  beforeEach(function () {sinon.restore()});

  it('Should login without a problem', async function() {
    sinon.stub(SequelizeUsers, 'findOne').resolves(user as any);

    const { status, body } = await chai
      .request(app)
      .post('/login')
      .send({email: emailMocked, password: passwordMocked});
    
    expect(status).to.equal(200);
    expect(body).to.haveOwnProperty('token');
    expect(body.token).to.be.a('string')
  });

  it('Should not login without a email', async function() {
    sinon.stub(SequelizeUsers, 'findOne').resolves(user as any);

    const { status, body } = await chai
      .request(app)
      .post('/login')
      .send({password: passwordMocked});
    
    expect(status).to.equal(400);
    expect(body).to.be.deep.equal({ message: 'All fields must be filled'});
  });

  it('Should not login without a password', async function() {
    sinon.stub(SequelizeUsers, 'findOne').resolves(user as any);

    const { status, body } = await chai
      .request(app)
      .post('/login')
      .send({email: emailMocked});
    
      expect(status).to.equal(400);
      expect(body).to.be.deep.equal({ message: 'All fields must be filled'});
  });

  it('Should not login without a email with no email format', async function() {
    sinon.stub(SequelizeUsers, 'findOne').resolves(user as any);

    const { status, body } = await chai
      .request(app)
      .post('/login')
      .send({email: invalidEmailMocked ,password: passwordMocked});
    
    expect(status).to.equal(401);
    expect(body).to.be.deep.equal({ message: 'Invalid email or password'});
  });

  it('Should not login without a password that have less than 6 characters', async function() {
    sinon.stub(SequelizeUsers, 'findOne').resolves(user as any);

    const { status, body } = await chai
      .request(app)
      .post('/login')
      .send({email: emailMocked ,password: invalidEmailMocked});
    
    expect(status).to.equal(401);
    expect(body).to.be.deep.equal({ message: 'Invalid email or password'});
  });

  it('Should get role with success', async function() {
    sinon.stub(SequelizeUsers, 'findOne').resolves(user as any);

    const { status, body } = await chai
      .request(app)
      .get('/login/role')
      .set('Authorization', bearedTokenMocked);
    
    expect(status).to.equal(200);
    expect(body).to.be.deep.equal({ role: 'admin'});
  });

  it('Should not get role without a token', async function() {
    sinon.stub(SequelizeUsers, 'findOne').resolves(user as any);

    const { status, body } = await chai
      .request(app)
      .get('/login/role');
    
    expect(status).to.equal(401);
    expect(body).to.be.deep.equal({ message: 'Token not found'});
  });
});