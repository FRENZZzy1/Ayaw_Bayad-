export const METHODS = { cash: 'Cash', gcash: 'GCash', maya: 'Maya', bank: 'Bank transfer', other: 'Iba pa' }
// online payments need a reference number so the lender can check it
export const needsRef = m => ['gcash', 'maya', 'bank'].includes(m)
