import { GoogleSpreadsheet } from "google-spreadsheet";
import { JWT } from "google-auth-library";

// Initialize auth - see https://theoephraim.github.io/node-google-spreadsheet/#/guides/authentication
const serviceAccountAuth = new JWT({
  email: process.env.CLIENT_EMAIL,
  key: process.env.PRIVATE_KEY ? process.env.PRIVATE_KEY.replace(/\\n/g, "\n") : undefined,
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

const doc = new GoogleSpreadsheet(process.env.SHEET_ID, serviceAccountAuth);

export async function getListings() {
  await doc.loadInfo();

  const sheet = doc.sheetsByIndex[0];
  const rows = await sheet.getRows();

  return rows.map(row => ({
    id: row.get('id'),
    title: row.get('title'),
    location: row.get('location'),
    price: Number(row.get('price')),
    bedrooms: Number(row.get('bedrooms')),
    property_type: row.get('property_type'),
    description: row.get('description'),
    agent_name: row.get('agent_name'),
    agent_phone: row.get('agent_phone'),
    status: row.get('status')
  }));
}