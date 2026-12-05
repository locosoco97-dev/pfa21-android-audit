import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { notifyTransfer, showToast } from '../services';
const { validateTransfer } = require('../validation.cjs');

export default function TransferScreen({
  accounts,
  variant,
  expectedOtp,
  setExpectedOtp,
  onDebitPrimaryAccount,
  onBack,
}) {
  const [iban, setIban] = useState('');
  const [amount, setAmount] = useState('');
  const [otp, setOtp] = useState('');
  const [otpHint, setOtpHint] = useState('Demandez un code pour sécuriser votre opération.');
  const [result, setResult] = useState('');

  const receiveOtpInternal = (code) => {
    setExpectedOtp(code);
    console.log('[DemoBank] OTP attendu mis a jour');
    showToast('OTP attendu mis a jour');
  };

  const simulateExternalBroadcastAttack = () => {
    if (variant === 'avant') {
      receiveOtpInternal('000000');
    } else {
      console.log('[DemoBank] Broadcast externe bloque (exported=false)');
    }
  };

  const handleRequestOtp = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    receiveOtpInternal(code);
    setOtpHint(`SMS simulé — code : ${code}`);
    setResult('');
  };

  const handleConfirm = async () => {
    const compte = accounts[0];
    const validation = validateTransfer({
      iban,
      amount,
      otp,
      expectedOtp,
      balance: compte?.balance,
    });

    if (!validation.valid) {
      setResult(validation.message);
      return;
    }

    const somme = validation.amount;
    if (compte) {
      onDebitPrimaryAccount(somme);
      setExpectedOtp(null);
      const msg = `Virement de ${somme.toFixed(2)} MAD validé`;
      setResult(msg);
      setIban('');
      setAmount('');
      setOtp('');
      setOtpHint('Demandez un code pour sécuriser votre prochaine opération.');
      await notifyTransfer(`Virement de ${somme.toFixed(2)} MAD effectué`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.backButton}
            accessibilityRole="button"
          >
            <Text style={styles.backArrow}>‹</Text>
            <Text style={styles.backText}>Mes comptes</Text>
          </TouchableOpacity>

          <View style={styles.heading}>
            <View style={styles.stepBadge}>
              <Text style={styles.stepText}>01</Text>
            </View>
            <View>
              <Text style={styles.eyebrow}>OPÉRATION</Text>
              <Text style={styles.title}>Nouveau virement</Text>
            </View>
          </View>
          <Text style={styles.subtitle}>
            Renseignez les informations du bénéficiaire et confirmez votre envoi.
          </Text>

          <View style={styles.sourceCard}>
            <View style={styles.sourceIcon}>
              <Text style={styles.sourceIconText}>▤</Text>
            </View>
            <View style={styles.sourceCopy}>
              <Text style={styles.sourceLabel}>COMPTE À DÉBITER</Text>
              <Text style={styles.sourceName}>{accounts[0]?.label || 'Compte principal'}</Text>
              <Text style={styles.sourceIban}>{accounts[0]?.iban || '—'}</Text>
            </View>
            <View style={styles.sourceBalance}>
              <Text style={styles.sourceBalanceAmount}>
                {(accounts[0]?.balance || 0).toFixed(2)}
              </Text>
              <Text style={styles.sourceBalanceCurrency}>MAD</Text>
            </View>
          </View>

          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Détails du virement</Text>

            <Text style={styles.label}>IBAN du bénéficiaire</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex. MA00 0000 0000 0000"
              placeholderTextColor="#A0AAA4"
              value={iban}
              onChangeText={setIban}
              autoCapitalize="characters"
              autoCorrect={false}
              accessibilityLabel="IBAN du bénéficiaire"
            />

            <Text style={styles.label}>Montant à envoyer</Text>
            <View style={styles.amountInputWrap}>
              <TextInput
                style={styles.amountInput}
                placeholder="0,00"
                placeholderTextColor="#A0AAA4"
                value={amount}
                onChangeText={setAmount}
                keyboardType="decimal-pad"
                accessibilityLabel="Montant en MAD"
              />
              <Text style={styles.amountCurrency}>MAD</Text>
            </View>

            <View style={styles.otpHeading}>
              <View>
                <Text style={styles.label}>Confirmation sécurisée</Text>
                <Text style={styles.otpDescription}>Un code à usage unique protège votre virement.</Text>
              </View>
              <View style={styles.lockBadge}>
                <Text style={styles.lockIcon}>◇</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.requestButton}
              onPress={handleRequestOtp}
              activeOpacity={0.8}
              accessibilityRole="button"
            >
              <Text style={styles.requestButtonText}>Demander un code OTP</Text>
              <Text style={styles.requestArrow}>→</Text>
            </TouchableOpacity>
            <Text style={styles.otpHint}>{otpHint}</Text>

            <Text style={styles.label}>Code de confirmation</Text>
            <TextInput
              style={styles.input}
              placeholder="Saisissez le code à 6 chiffres"
              placeholderTextColor="#A0AAA4"
              value={otp}
              onChangeText={setOtp}
              keyboardType="number-pad"
              maxLength={6}
              accessibilityLabel="Code OTP"
            />

            {result ? (
              <View style={[styles.resultBox, result.includes('validé') ? styles.successBox : styles.errorBox]}>
                <Text style={[styles.resultText, result.includes('validé') ? styles.successText : styles.errorText]}>
                  {result}
                </Text>
              </View>
            ) : null}

            <TouchableOpacity
              style={styles.confirmButton}
              onPress={handleConfirm}
              activeOpacity={0.85}
              accessibilityRole="button"
            >
              <Text style={styles.confirmButtonText}>Confirmer le virement</Text>
              <Text style={styles.confirmArrow}>→</Text>
            </TouchableOpacity>
            <Text style={styles.disclaimer}>
              Application de démonstration — aucun transfert réel ne sera effectué.
            </Text>
          </View>

          <View style={styles.demoBox}>
            <View style={styles.demoHeader}>
              <View style={styles.demoIcon}>
                <Text style={styles.demoIconText}>!</Text>
              </View>
              <View style={styles.demoHeadingCopy}>
                <Text style={styles.demoTitle}>Démonstration de sécurité</Text>
                <Text style={styles.demoTag}>PFA-21 · VARIANTE {variant.toUpperCase()}</Text>
              </View>
            </View>
            <Text style={styles.demoDesc}>
              Testez l’injection d’un code OTP externe dans le cadre de cette démonstration pédagogique.
            </Text>
            <TouchableOpacity
              style={styles.attackButton}
              onPress={simulateExternalBroadcastAttack}
              activeOpacity={0.8}
              accessibilityRole="button"
            >
              <Text style={styles.attackButtonText}>Simuler l’injection OTP « 000000 »</Text>
            </TouchableOpacity>
            <Text style={styles.demoFootnote}>
              {variant === 'avant'
                ? 'Variante AVANT : le récepteur est exporté.'
                : 'Variante APRÈS : le récepteur est protégé.'}
            </Text>
          </View>

          <Text style={styles.footer}>DEMO BANK · DONNÉES FICTIVES</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6F3',
  },
  scrollContent: {
    flexGrow: 1,
    paddingVertical: 16,
  },
  content: {
    width: '100%',
    maxWidth: 620,
    alignSelf: 'center',
    paddingHorizontal: 22,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 22,
    paddingVertical: 5,
    paddingRight: 10,
  },
  backArrow: {
    marginRight: 6,
    color: '#347354',
    fontSize: 26,
    lineHeight: 27,
  },
  backText: {
    color: '#4C705B',
    fontSize: 12,
    fontWeight: '700',
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepBadge: {
    width: 43,
    height: 43,
    marginRight: 12,
    borderRadius: 14,
    backgroundColor: '#E4EFE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    color: '#2D6A4D',
    fontSize: 13,
    fontWeight: '800',
  },
  eyebrow: {
    marginBottom: 3,
    color: '#71907D',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.3,
  },
  title: {
    color: '#172A22',
    fontSize: 25,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    marginTop: 10,
    marginBottom: 19,
    color: '#78857D',
    fontSize: 13,
    lineHeight: 20,
  },
  sourceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderWidth: 1,
    borderColor: '#E4EBE5',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  sourceIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: '#EEF4EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sourceIconText: {
    color: '#3D765A',
    fontSize: 20,
  },
  sourceCopy: {
    flex: 1,
    marginLeft: 10,
  },
  sourceLabel: {
    color: '#8C9990',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1,
  },
  sourceName: {
    marginTop: 4,
    color: '#2A3D32',
    fontSize: 12,
    fontWeight: '700',
  },
  sourceIban: {
    marginTop: 3,
    color: '#8B9690',
    fontSize: 9,
  },
  sourceBalance: {
    alignItems: 'flex-end',
    marginLeft: 6,
  },
  sourceBalanceAmount: {
    color: '#22563D',
    fontSize: 13,
    fontWeight: '800',
  },
  sourceBalanceCurrency: {
    marginTop: 2,
    color: '#829087',
    fontSize: 9,
    fontWeight: '700',
  },
  formCard: {
    marginTop: 15,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E7ECE8',
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
  },
  formTitle: {
    marginBottom: 19,
    color: '#20352A',
    fontSize: 16,
    fontWeight: '700',
  },
  label: {
    marginBottom: 7,
    color: '#495B50',
    fontSize: 11,
    fontWeight: '700',
  },
  input: {
    height: 48,
    marginBottom: 16,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: '#E3EAE4',
    borderRadius: 11,
    backgroundColor: '#FBFCFB',
    color: '#20352A',
    fontSize: 13,
  },
  amountInputWrap: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: '#E3EAE4',
    borderRadius: 11,
    backgroundColor: '#FBFCFB',
  },
  amountInput: {
    flex: 1,
    height: '100%',
    color: '#20352A',
    fontSize: 14,
  },
  amountCurrency: {
    color: '#718078',
    fontSize: 11,
    fontWeight: '700',
  },
  otpHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  otpDescription: {
    marginTop: -2,
    color: '#8A958E',
    fontSize: 10,
  },
  lockBadge: {
    width: 32,
    height: 32,
    borderRadius: 11,
    backgroundColor: '#EEF4EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockIcon: {
    color: '#4A7B5D',
    fontSize: 18,
  },
  requestButton: {
    minHeight: 43,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: '#DDE8DF',
    borderRadius: 11,
    backgroundColor: '#F5F9F5',
  },
  requestButtonText: {
    color: '#37694C',
    fontSize: 12,
    fontWeight: '700',
  },
  requestArrow: {
    color: '#5A896A',
    fontSize: 17,
  },
  otpHint: {
    marginTop: 8,
    marginBottom: 15,
    color: '#7E8C82',
    fontSize: 10,
    lineHeight: 15,
  },
  resultBox: {
    marginBottom: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  successBox: {
    backgroundColor: '#EAF5EC',
  },
  errorBox: {
    backgroundColor: '#FBEEEB',
  },
  resultText: {
    fontSize: 12,
    fontWeight: '700',
  },
  successText: {
    color: '#36704A',
  },
  errorText: {
    color: '#A94B40',
  },
  confirmButton: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
    borderRadius: 12,
    backgroundColor: '#104B38',
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  confirmArrow: {
    position: 'absolute',
    right: 15,
    color: '#C4E1D2',
    fontSize: 19,
  },
  disclaimer: {
    marginTop: 10,
    color: '#9AA49D',
    fontSize: 9,
    lineHeight: 14,
    textAlign: 'center',
  },
  demoBox: {
    marginTop: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E9E5D9',
    borderRadius: 16,
    backgroundColor: '#FAF8F1',
  },
  demoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  demoIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: '#F1EBDD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  demoIconText: {
    color: '#927747',
    fontSize: 17,
    fontWeight: '800',
  },
  demoHeadingCopy: {
    flex: 1,
    marginLeft: 9,
  },
  demoTitle: {
    color: '#4D493D',
    fontSize: 12,
    fontWeight: '700',
  },
  demoTag: {
    marginTop: 3,
    color: '#9B8C6B',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  demoDesc: {
    marginTop: 11,
    marginBottom: 12,
    color: '#7B7566',
    fontSize: 10,
    lineHeight: 16,
  },
  attackButton: {
    minHeight: 41,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#E7D9D4',
    borderRadius: 10,
    backgroundColor: '#FFFDFC',
  },
  attackButtonText: {
    color: '#9C5144',
    fontSize: 11,
    fontWeight: '700',
  },
  demoFootnote: {
    marginTop: 8,
    color: '#948A74',
    fontSize: 9,
  },
  footer: {
    marginTop: 20,
    marginBottom: 8,
    color: '#A0AAA3',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.1,
    textAlign: 'center',
  },
});
