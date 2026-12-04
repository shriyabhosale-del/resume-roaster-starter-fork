const pdf = require('pdf-parse');

async function parseResumePDF(buffer) {
  if (!buffer || buffer.length < 5) {
    throw new Error('The uploaded PDF is empty or invalid.');
  }
  if (!buffer.subarray(0, 5).toString('ascii').startsWith('%PDF-')) {
    throw new Error('The file does not have a valid PDF signature.');
  }

  let parsed;
  try {
    parsed = await pdf(buffer);
  } catch (error) {
    const message = String(error?.message || '').toLowerCase();
    if (message.includes('password')) {
      throw new Error('Password-protected PDFs are not supported. Please upload an unlocked PDF.');
    }
    throw new Error('This PDF could not be read. It may be corrupted or damaged.');
  }

  const text = (parsed.text || '').replace(/\u0000/g, ' ').replace(/\s+/g, ' ').trim();
  if (text.length < 80) {
    throw new Error('We could not extract enough readable text from this PDF. Scanned or image-only resumes need selectable text.');
  }

  return text.slice(0, 30000);
}

module.exports = { parseResumePDF };
