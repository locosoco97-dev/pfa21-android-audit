function validateTransfer({ iban, amount, otp, expectedOtp, balance }) {
  if (!String(iban || '').trim()) {
    return { valid: false, amount: null, message: 'IBAN requis' };
  }

  const montantNormalise = String(amount || '').trim().replace(',', '.');
  const montantValide = /^\d+(?:\.\d{1,2})?$/.test(montantNormalise);
  const somme = Number(montantNormalise);

  if (!montantValide || !Number.isFinite(somme) || somme <= 0) {
    return { valid: false, amount: null, message: 'Montant invalide' };
  }
  if (!Number.isFinite(balance) || somme > balance) {
    return { valid: false, amount: somme, message: 'Solde insuffisant' };
  }
  if (String(otp).length !== 6) {
    return { valid: false, amount: somme, message: 'Code OTP incomplet' };
  }
  if (expectedOtp === null || String(otp) !== String(expectedOtp)) {
    return { valid: false, amount: somme, message: 'Code OTP incorrect : virement refusé' };
  }

  return { valid: true, amount: somme, message: null };
}

module.exports = { validateTransfer };
