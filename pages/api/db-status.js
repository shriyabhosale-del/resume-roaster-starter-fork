const prisma = require('../../lib/db');

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const [database, users, accounts, analyses] = await Promise.all([
      prisma.$queryRawUnsafe('SELECT current_database() AS database'),
      prisma.user.count(),
      prisma.account.count(),
      prisma.resumeAnalysis.count()
    ]);

    return res.status(200).json({
      connected: true,
      database: database?.[0]?.database,
      tables: {
        User: users,
        Account: accounts,
        ResumeAnalysis: analyses
      }
    });
  } catch (error) {
    return res.status(500).json({
      connected: false,
      code: error?.code || null,
      error: error?.meta?.table ? `Missing table: ${error.meta.table}` : 'Database schema or connection unavailable'
    });
  }
}
