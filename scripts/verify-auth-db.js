const prisma = require('../lib/db');

(async () => {
  const email = `auth-verification-${Date.now()}@example.com`;
  const user = await prisma.user.create({ data: { email, name: 'Auth Verification' } });
  const found = await prisma.user.findUnique({ where: { email } });
  await prisma.user.delete({ where: { id: user.id } });
  console.log(JSON.stringify({ created: true, found: Boolean(found) }));
})()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
