// How people can give to Najdah. The M-Pesa account name tells Najdah what the gift is for.
// Keep `account` in step with ACCOUNTS in the backend (najdah-website-backend/src/routes/donations.js).
export const PAYBILL = '4167235'
export const PAYBILL_NAME = 'Najdah Organization for Relief and Development' // confirmed by Najdah, 2026-10-16

export const GIVING_TYPES = [
  { name: 'Sadaqah', account: 'SADAQAH' },
  { name: 'Zakat', account: 'ZAKAT' },
  { name: 'Qurbani', account: 'QURBANI' },
  { name: 'Humanitarian Relief', account: 'RELIEF' },
  { name: 'Orphan Support', account: 'ORPHANS' },
  { name: 'General', account: 'GENERAL' },
]

export const accountFor = (type: string) => GIVING_TYPES.find((t) => t.name === type)?.account ?? 'GENERAL'

export const BANK = {
  accountName: 'Najdah Organization', // Najdah asked for the short name on the site
  accountNumber: '0700009101',
  bank: 'Gulf African Bank',
  branch: 'Kenyatta Avenue, Nakuru',
  currency: 'KES',
  swift: 'GAFRKENA',
  bankCode: '72',
  branchCode: '020',
}
