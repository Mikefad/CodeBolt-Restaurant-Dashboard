import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { google } from 'googleapis';
import getSheetsClient from '../src/config/sheetsClient.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const headers = [
  'Date',
  'TotalSales',
  'TotalOrders',
  'NewCustomers',
  'RepeatCustomers',
  'DeliveryOrders',
  'DineInOrders',
  'TopItem',
  'Notes',
];

const sampleRows = [
  ['2025-02-10', 1420.5, 82, 20, 62, 36, 46, 'Smoked Brisket Bowl', 'Local sports night boosted traffic'],
  ['2025-02-09', 1015.75, 64, 11, 53, 28, 36, 'Chicken Burger', ''],
  ['2025-02-08', 1820.3, 110, 34, 76, 40, 70, 'Shrimp Po Boy', 'Weekend brunch special'],
  ['2025-02-07', 1250.1, 79, 17, 62, 32, 47, 'BBQ Wings', ''],
  ['2025-02-06', 940.25, 55, 13, 42, 24, 31, 'Veggie Bowl', 'Heavy rain, slower lunch'],
  ['2025-02-05', 1105.9, 70, 19, 51, 27, 43, 'Chicken Burger', ''],
  ['2025-02-04', 990.6, 61, 16, 45, 26, 35, 'Salmon Bowl', ''],
  ['2025-02-03', 870.4, 52, 10, 42, 20, 32, 'Avocado Toast', ''],
  ['2025-02-02', 1335.8, 88, 24, 64, 35, 53, 'Brunch Board', 'Super Bowl catering trays'],
  ['2025-02-01', 1502.2, 95, 29, 66, 34, 61, 'Spicy Ramen', 'Live music night'],
];

const getWritableSheetsClient = () => {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (!clientEmail || !privateKey) {
    throw new Error('Missing Google service account credentials');
  }

  const auth = new google.auth.JWT(
    clientEmail,
    undefined,
    privateKey,
    ['https://www.googleapis.com/auth/spreadsheets'],
  );

  return google.sheets({ version: 'v4', auth });
};

const seed = async () => {
  try {
    const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
    if (!spreadsheetId) {
      throw new Error('Missing GOOGLE_SHEETS_ID env variable');
    }

    const sheets = getWritableSheetsClient();

    // Ensure headers + data are written, clearing previous contents in the range.
    await sheets.spreadsheets.values.clear({
      spreadsheetId,
      range: 'DailyData!A:I',
    });

    const values = [headers, ...sampleRows];

    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: 'DailyData!A1',
      valueInputOption: 'USER_ENTERED',
      requestBody: { values },
    });

    console.log(`Seeded ${sampleRows.length} rows into DailyData`);
    process.exit(0);
  } catch (error) {
    console.error('Failed to seed sheet:', error.message);
    process.exit(1);
  }
};

seed();
