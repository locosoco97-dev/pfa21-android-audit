import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { INITIAL_ACCOUNTS } from './src/mockData';
import LoginScreen from './src/screens/LoginScreen';
import AccountsScreen from './src/screens/AccountsScreen';
import TransferScreen from './src/screens/TransferScreen';

export default function App() {
  const [screen, setScreen] = useState('login'); // 'login' | 'accounts' | 'transfer'
  const [accounts, setAccounts] = useState(INITIAL_ACCOUNTS);
  const [expectedOtp, setExpectedOtp] = useState(null);
  const [variant, setVariant] = useState('avant'); // 'avant' | 'apres'

  const handleDebitPrimaryAccount = (somme) => {
    setAccounts((prev) =>
      prev.map((acc, index) =>
        index === 0 ? { ...acc, balance: Number((acc.balance - somme).toFixed(2)) } : acc
      )
    );
  };

  const handleToggleVariant = () => {
    setVariant((prev) => (prev === 'avant' ? 'apres' : 'avant'));
    setExpectedOtp(null);
  };

  return (
    <>
      <StatusBar style="dark" />
      {screen === 'login' && (
        <LoginScreen onLoginSuccess={() => setScreen('accounts')} />
      )}
      {screen === 'accounts' && (
        <AccountsScreen
          accounts={accounts}
          variant={variant}
          onToggleVariant={handleToggleVariant}
          onOpenTransfer={() => setScreen('transfer')}
          onLogout={() => {
            setExpectedOtp(null);
            setScreen('login');
          }}
        />
      )}
      {screen === 'transfer' && (
        <TransferScreen
          accounts={accounts}
          variant={variant}
          expectedOtp={expectedOtp}
          setExpectedOtp={setExpectedOtp}
          onDebitPrimaryAccount={handleDebitPrimaryAccount}
          onBack={() => setScreen('accounts')}
        />
      )}
    </>
  );
}
