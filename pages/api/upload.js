import { getServerSession } from 'next-auth/next';
import { authOptions } from './auth/[...nextauth]';
import formidable from 'formidable';
import fs from 'fs';

const prisma = require('../../lib/db');
const { parseResumePDF } = require('../../lib/pdfParser');
const { analyzeResume } = require('../../lib/groq');

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const session = await getServerSession(req, res, authOptions);
  if (!session?.user?.email) return res.status(401).json({ error: 'Please sign in to analyze a resume.' });

  const form = formidable({
    multiples: false,
    maxFileSize: 5 * 1024 * 1024,
    keepExtensions: true
  });

  try {
    const [fields, files] = await form.parse(req);
    const file = Array.isArray(files.resume) ? files.resume[0] : files.resume;
    if (!file) return res.status(400).json({ error: 'No resume PDF was uploaded.' });

    const originalName = file.originalFilename || 'resume.pdf';
    if (!originalName.toLowerCase().endsWith('.pdf')) {
      return res.status(400).json({ error: 'Only PDF files are accepted.' });
    }
    if (file.mimetype !== 'application/pdf') {
      return res.status(400).json({ error: 'The uploaded file is not a valid PDF MIME type.' });
    }

    const buffer = await fs.promises.readFile(file.filepath);
    if (buffer.length > 5 * 1024 * 1024) {
      return res.status(400).json({ error: 'The PDF exceeds the 5 MB size limit.' });
    }

    const resumeText = await parseResumePDF(buffer);
    const analysis = await analyzeResume(resumeText);

    const user = await prisma.user.upsert({
      where: { email: session.user.email },
      update: { name: session.user.name || null, image: session.user.image || null },
      create: { email: session.user.email, name: session.user.name || null, image: session.user.image || null }
    });

    const record = await prisma.resumeAnalysis.create({
      data: {
        userId: user.id,
        originalFileName: originalName,
        overallScore: analysis.overallScore,
        roastSummary: analysis.roastSummary,
        analysisResult: analysis
      }
    });

    await fs.promises.unlink(file.filepath).catch(() => {});
    return res.status(200).json({ id: record.id, analysis });
  } catch (error) {
    if (error?.code === 1009 || /maxFileSize/i.test(error?.message || '')) {
      return res.status(400).json({ error: 'The PDF exceeds the 5 MB size limit.' });
    }
    console.error('Resume upload failed:', error?.message || error);
    return res.status(500).json({ error: error?.message || 'The resume could not be analyzed.' });
  }
}
