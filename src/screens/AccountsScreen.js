import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { requestNotificationPermission, syncTransactions } from '../services';

export default function AccountsScreen({
  accounts,
  variant,
  onToggleVariant,
  onOpenTransfer,
  onLogout,
}) {
  const [syncStatus, setSyncStatus] = useState('');
  const totalBalance = accounts.reduce((total, account) => total + account.balance, 0);

  useEffect(() => {
    requestNotificationPermission();
  }, []);

  const handleSync = async () => {
    const enLigne = await syncTransactions();
    setSyncStatus(
      enLigne
        ? 'Synchronisation réussie (réseau disponible)'
        : 'Synchronisation impossible (hors ligne)'
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.brand}>
              <View style={styles.logo}>
                <Text style={styles.logoText}>D</Text>
              </View>
              <Text style={styles.brandName}>demobank</Text>
            </View>
            <TouchableOpacity
              style={styles.logoutButton}
              onPress={onLogout}
              accessibilityRole="button"
              accessibilityLabel="Se déconnecter"
            >
              <Text style={styles.logoutText}>Quitter</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.greeting}>
            <Text style={styles.eyebrow}>ESPACE PERSONNEL</Text>
            <Text style={styles.title}>Bonjour 👋</Text>
            <Text style={styles.subtitle}>Voici un aperçu de vos finances.</Text>
          </View>

          <View style={styles.balanceCard}>
            <View style={styles.balanceCardTop}>
              <Text style={styles.balanceLabel}>SOLDE TOTAL</Text>
              <View style={styles.activeBadge}>
                <View style={styles.activeDot} />
                <Text style={styles.activeText}>À jour</Text>
              </View>
            </View>
            <Text style={styles.totalBalance}>
              {totalBalance.toFixed(2)} <Text style={styles.currency}>MAD</Text>
            </Text>
            <Text style={styles.accountCount}>
              Répartis sur {accounts.length} comptes
            </Text>
            <View style={styles.cardDivider} />
            <View style={styles.cardBottom}>
              <View>
                <Text style={styles.primaryAccountLabel}>COMPTE PRINCIPAL</Text>
                <Text style={styles.primaryAccountName}>
                  {accounts[0]?.label || 'Aucun compte'}
                </Text>
              </View>
              <View style={styles.cardChip}>
                <View style={styles.chipLine} />
                <View style={styles.chipLine} />
              </View>
            </View>
            <View style={styles.decorCircle} />
            <View style={styles.decorCircleSmall} />
          </View>

          <TouchableOpacity
            style={styles.transferButton}
            onPress={onOpenTransfer}
            activeOpacity={0.85}
            accessibilityRole="button"
          >
            <View style={styles.transferIcon}>
              <Text style={styles.transferIconText}>↗</Text>
            </View>
            <View style={styles.transferCopy}>
              <Text style={styles.transferTitle}>Nouveau virement</Text>
              <Text style={styles.transferSubtitle}>Envoyer de l’argent en toute simplicité</Text>
            </View>
            <Text style={styles.transferArrow}>›</Text>
          </TouchableOpacity>

          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>Mes comptes</Text>
            <Text style={styles.sectionCount}>{accounts.length} comptes</Text>
          </View>

          <View style={styles.accountList}>
            {accounts.map((account, index) => (
              <View key={account.id} style={styles.accountItem}>
                <View style={styles.accountTop}>
                  <View style={[styles.accountIcon, index === 1 && styles.savingsIcon]}>
                    <Text style={styles.accountIconText}>{index === 1 ? '↗' : '▤'}</Text>
                  </View>
                  <View style={styles.accountDetails}>
                    <Text style={styles.accountLabel}>{account.label}</Text>
                    <Text style={styles.accountIban}>{account.iban}</Text>
                  </View>
                  <Text style={styles.accountChevron}>›</Text>
                </View>
                <View style={styles.accountDivider} />
                <View style={styles.accountBalanceRow}>
                  <Text style={styles.accountBalanceLabel}>Solde disponible</Text>
                  <Text style={styles.accountBalance}>
                    {account.balance.toFixed(2)} <Text style={styles.accountCurrency}>MAD</Text>
                  </Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.toolsHeading}>
            <Text style={styles.sectionTitle}>Outils &amp; sécurité</Text>
            <Text style={styles.toolsCaption}>DÉMO PFA-21</Text>
          </View>
          <View style={styles.variantBox}>
            <View style={styles.variantTop}>
              <View style={styles.variantIcon}>
                <Text style={styles.variantIconText}>◇</Text>
              </View>
              <View style={styles.variantCopy}>
                <Text style={styles.variantTitle}>Mode pédagogique</Text>
                <Text style={styles.variantDescription}>État de protection du récepteur OTP</Text>
              </View>
              <View style={[styles.variantBadge, variant === 'avant' ? styles.badgeDanger : styles.badgeSafe]}>
                <Text style={[styles.variantBadgeText, variant === 'avant' ? styles.dangerText : styles.safeText]}>
                  {variant === 'avant' ? 'AVANT' : 'APRÈS'}
                </Text>
              </View>
            </View>
            <Text style={styles.variantDetail}>
              {variant === 'avant'
                ? 'Récepteur exporté — une autre application peut injecter un code.'
                : 'Récepteur protégé — les broadcasts externes sont bloqués.'}
            </Text>
            <TouchableOpacity
              style={styles.variantButton}
              onPress={onToggleVariant}
              accessibilityRole="button"
            >
              <Text style={styles.variantButtonText}>
                Passer à la variante {variant === 'avant' ? 'APRÈS' : 'AVANT'}
              </Text>
              <Text style={styles.variantButtonArrow}>→</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.syncButton}
            onPress={handleSync}
            activeOpacity={0.8}
            accessibilityRole="button"
          >
            <Text style={styles.syncIcon}>⟳</Text>
            <Text style={styles.syncButtonText}>Synchroniser les transactions</Text>
          </TouchableOpacity>
          {syncStatus ? <Text style={styles.syncStatus}>{syncStatus}</Text> : null}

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
    paddingVertical: 18,
  },
  content: {
    width: '100%',
    maxWidth: 620,
    alignSelf: 'center',
    paddingHorizontal: 22,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#0E4A38',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
    fontStyle: 'italic',
  },
  brandName: {
    marginLeft: 9,
    color: '#173A2E',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  logoutButton: {
    paddingVertical: 9,
    paddingHorizontal: 13,
    borderRadius: 10,
    backgroundColor: '#E8EFEA',
  },
  logoutText: {
    color: '#476555',
    fontSize: 12,
    fontWeight: '700',
  },
  greeting: {
    marginTop: 28,
    marginBottom: 19,
  },
  eyebrow: {
    marginBottom: 7,
    color: '#57836C',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  title: {
    color: '#172A22',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  subtitle: {
    marginTop: 5,
    color: '#7C8981',
    fontSize: 14,
  },
  balanceCard: {
    overflow: 'hidden',
    minHeight: 198,
    padding: 21,
    borderRadius: 22,
    backgroundColor: '#104B38',
    shadowColor: '#0D4434',
    shadowOffset: { width: 0, height: 9 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 5,
  },
  balanceCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  balanceLabel: {
    color: '#B7D2C3',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.3,
  },
  activeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    paddingHorizontal: 9,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  activeDot: {
    width: 6,
    height: 6,
    marginRight: 6,
    borderRadius: 3,
    backgroundColor: '#7BE0A6',
  },
  activeText: {
    color: '#E0F3E7',
    fontSize: 10,
    fontWeight: '600',
  },
  totalBalance: {
    marginTop: 13,
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  currency: {
    color: '#B9D7C6',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0,
  },
  accountCount: {
    marginTop: 3,
    color: '#B6CFC1',
    fontSize: 12,
  },
  cardDivider: {
    height: 1,
    marginTop: 18,
    marginBottom: 13,
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  cardBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  primaryAccountLabel: {
    color: '#A8C7B6',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  primaryAccountName: {
    marginTop: 4,
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  cardChip: {
    width: 31,
    height: 22,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    borderRadius: 6,
    justifyContent: 'space-between',
  },
  chipLine: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  decorCircle: {
    position: 'absolute',
    width: 200,
    height: 200,
    top: -105,
    right: -52,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.035)',
  },
  decorCircleSmall: {
    position: 'absolute',
    width: 145,
    height: 145,
    top: -76,
    right: -23,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 73,
  },
  transferButton: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 75,
    marginTop: 14,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#E5EBE6',
    borderRadius: 17,
    backgroundColor: '#FFFFFF',
  },
  transferIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#EAF3ED',
    alignItems: 'center',
    justifyContent: 'center',
  },
  transferIconText: {
    color: '#1C6A4D',
    fontSize: 24,
    fontWeight: '600',
  },
  transferCopy: {
    flex: 1,
    marginLeft: 12,
  },
  transferTitle: {
    color: '#20362B',
    fontSize: 14,
    fontWeight: '700',
  },
  transferSubtitle: {
    marginTop: 4,
    color: '#87938C',
    fontSize: 11,
  },
  transferArrow: {
    marginLeft: 8,
    color: '#7B8C81',
    fontSize: 27,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 26,
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#1C3027',
    fontSize: 17,
    fontWeight: '700',
  },
  sectionCount: {
    color: '#87948C',
    fontSize: 11,
    fontWeight: '600',
  },
  accountList: {
    gap: 10,
  },
  accountItem: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#E8EDE9',
    borderRadius: 17,
    backgroundColor: '#FFFFFF',
  },
  accountTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accountIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: '#EEF3F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  savingsIcon: {
    backgroundColor: '#F2F0E8',
  },
  accountIconText: {
    color: '#3D765A',
    fontSize: 20,
    fontWeight: '700',
  },
  accountDetails: {
    flex: 1,
    marginLeft: 11,
  },
  accountLabel: {
    color: '#25382E',
    fontSize: 14,
    fontWeight: '700',
  },
  accountIban: {
    marginTop: 4,
    color: '#8B9690',
    fontSize: 10,
    letterSpacing: 0.25,
  },
  accountChevron: {
    color: '#9BA69F',
    fontSize: 24,
  },
  accountDivider: {
    height: 1,
    marginVertical: 13,
    backgroundColor: '#EEF1EF',
  },
  accountBalanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  accountBalanceLabel: {
    color: '#829087',
    fontSize: 11,
  },
  accountBalance: {
    color: '#21533B',
    fontSize: 15,
    fontWeight: '800',
  },
  accountCurrency: {
    color: '#64806F',
    fontSize: 10,
    fontWeight: '700',
  },
  toolsHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 27,
    marginBottom: 11,
  },
  toolsCaption: {
    color: '#98A39C',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  variantBox: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#E5EBE6',
    borderRadius: 17,
    backgroundColor: '#FFFFFF',
  },
  variantTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  variantIcon: {
    width: 37,
    height: 37,
    borderRadius: 12,
    backgroundColor: '#F2F3ED',
    alignItems: 'center',
    justifyContent: 'center',
  },
  variantIconText: {
    color: '#657451',
    fontSize: 21,
  },
  variantCopy: {
    flex: 1,
    marginLeft: 10,
  },
  variantTitle: {
    color: '#2A3D32',
    fontSize: 13,
    fontWeight: '700',
  },
  variantDescription: {
    marginTop: 3,
    color: '#8A958E',
    fontSize: 10,
  },
  variantBadge: {
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 7,
  },
  badgeDanger: {
    backgroundColor: '#FBECE9',
  },
  badgeSafe: {
    backgroundColor: '#E8F4EB',
  },
  variantBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  dangerText: {
    color: '#AD5145',
  },
  safeText: {
    color: '#39724E',
  },
  variantDetail: {
    marginTop: 12,
    color: '#78857D',
    fontSize: 11,
    lineHeight: 17,
  },
  variantButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 13,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#EDF0ED',
  },
  variantButtonText: {
    color: '#276347',
    fontSize: 11,
    fontWeight: '700',
  },
  variantButtonArrow: {
    color: '#458262',
    fontSize: 17,
  },
  syncButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 47,
    marginTop: 11,
    borderWidth: 1,
    borderColor: '#DDE6DF',
    borderRadius: 13,
    backgroundColor: '#F8FAF8',
  },
  syncIcon: {
    marginRight: 8,
    color: '#4C8064',
    fontSize: 18,
  },
  syncButtonText: {
    color: '#4D6858',
    fontSize: 12,
    fontWeight: '700',
  },
  syncStatus: {
    marginTop: 9,
    color: '#477459',
    fontSize: 12,
    textAlign: 'center',
  },
  footer: {
    marginTop: 24,
    marginBottom: 8,
    color: '#A0AAA3',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.1,
    textAlign: 'center',
  },
});
