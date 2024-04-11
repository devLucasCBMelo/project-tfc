import * as jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET || 'secret';

type TokenPayload = {
  email: string,
  password: string,
};

const createToken = (payload: TokenPayload): string => {
  const token = jwt.sign(payload, secret);

  return token;
};

const verifyToken = (token: string): TokenPayload => {
  const payload = jwt.verify(token, secret) as TokenPayload;

  return payload;
};

export default {
  createToken,
  verifyToken,
};
