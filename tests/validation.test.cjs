const test = require('node:test');
const assert = require('node:assert/strict');
const { validateTransfer } = require('../src/validation.cjs');

test('accepte un montant valide avec virgule et deux décimales', () => {
  const result = validateTransfer({
    iban: 'MA00 0000',
    amount: '125,50',
    otp: '123456',
    expectedOtp: '123456',
    balance: 12450,
  });

  assert.equal(result.valid, true);
  assert.equal(result.amount, 125.5);
});

test('refuse un montant contenant des caractères inattendus', () => {
  const result = validateTransfer({
    iban: 'MA00 0000',
    amount: '12abc',
    otp: '123456',
    expectedOtp: '123456',
    balance: 12450,
  });

  assert.equal(result.valid, false);
  assert.equal(result.message, 'Montant invalide');
});

test('refuse un montant supérieur au solde', () => {
  const result = validateTransfer({
    iban: 'MA00 0000',
    amount: '100',
    otp: '123456',
    expectedOtp: '123456',
    balance: 50,
  });

  assert.equal(result.valid, false);
  assert.equal(result.message, 'Solde insuffisant');
});

test('refuse un OTP incomplet', () => {
  const result = validateTransfer({
    iban: 'MA00 0000',
    amount: '50',
    otp: '123',
    expectedOtp: '123456',
    balance: 12450,
  });

  assert.equal(result.valid, false);
  assert.equal(result.message, 'Code OTP incomplet');
});

test('refuse un OTP incorrect', () => {
  const result = validateTransfer({
    iban: 'MA00 0000',
    amount: '50',
    otp: '000000',
    expectedOtp: '123456',
    balance: 12450,
  });

  assert.equal(result.valid, false);
  assert.equal(result.message, 'Code OTP incorrect : virement refusé');
});
