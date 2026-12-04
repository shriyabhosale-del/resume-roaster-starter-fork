const prisma = require('../lib/db');

prisma.$queryRawUnsafe('SELECT current_database(), current_user')
  .then((rows) => {
    console.log(JSON.stringify(rows));
  })
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });

Promise.all([
  prisma.user.count(),
  prisma.account.count(),
  prisma.session.count(),
  prisma.resumeAnalysis.count()
])
  .then(([users, accounts, sessions, analyses]) => {
    console.log(JSON.stringify({ users, accounts, sessions, analyses }));
  })
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
