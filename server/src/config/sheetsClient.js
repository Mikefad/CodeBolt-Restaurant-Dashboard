import { google } from 'googleapis';

/**
 * Creates an authenticated Google Sheets client using service account credentials.
 * The private key arrives via env var with literal \n, so convert to real newlines.
 */
const getSheetsClient = () => {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (!clientEmail || !privateKey) {
    throw new Error('Missing Google service account credentials');
  }

  const auth = new google.auth.JWT(
    clientEmail,
    undefined,
    privateKey,
    ['https://www.googleapis.com/auth/spreadsheets.readonly'],
  );

  return google.sheets({ version: 'v4', auth });
};

export default getSheetsClient;
