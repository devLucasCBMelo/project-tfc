const user = {
  username: 'Admin',
  role: 'admin',
  email: 'admin@admin.com',
  password: '$2a$08$xi.Hxk1czAO0nZR..B393u10aED0RQ1N3PAEXQ7HxtLjKPEZBu.PW'
    // senha: secret_admin
}

const tokenMocked = {token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImFkbWluQGFkbWluLmNvbSIsInBhc3N3b3JkIjoic2VjcmV0X2FkbWluIiwiaWF0IjoxNzEyOTUxNTYwfQ.DNtRnW3PjR8Oq74p3x1PH2HrLsld6X7YL4FPUqX3xzM"};
const bearedTokenMocked = "Beared eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImFkbWluQGFkbWluLmNvbSIsInBhc3N3b3JkIjoic2VjcmV0X2FkbWluIiwiaWF0IjoxNzEyOTUxNTYwfQ.DNtRnW3PjR8Oq74p3x1PH2HrLsld6X7YL4FPUqX3xzM"

const emailMocked = 'admin@admin.com';
const passwordMocked = 'secret_admin';

const invalidEmailMocked = 'admin@admin';
const invalidPasswordMocked = '12345';

export {
  user,
  tokenMocked,
  emailMocked,
  passwordMocked,
  invalidEmailMocked,
  invalidPasswordMocked,
  bearedTokenMocked,
}
