import React, { useState } from 'react';
import {
  ScrollView,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { DEMO_USER, DEMO_PASS } from '../mockData';

export default function LoginScreen({ onLoginSuccess }) {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (user === DEMO_USER && pass === DEMO_PASS) {
      setError('');
      onLoginSuccess();
    } else {
      setError('Identifiant ou mot de passe incorrect');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          <View style={styles.brand}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>D</Text>
            </View>
            <Text style={styles.brandName}>demobank</Text>
          </View>

          <View style={styles.intro}>
            <Text style={styles.eyebrow}>VOTRE BANQUE, EN TOUTE SIMPLICITÉ</Text>
            <Text style={styles.title}>Ravi de vous revoir.</Text>
            <Text style={styles.subtitle}>
              Connectez-vous pour retrouver vos comptes et gérer vos opérations.
            </Text>
          </View>

          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Connexion</Text>
            <Text style={styles.formSubtitle}>Accédez à votre espace personnel</Text>

            <Text style={styles.label}>Identifiant</Text>
            <TextInput
              style={styles.input}
              placeholder="Votre identifiant"
              placeholderTextColor="#9AA49F"
              value={user}
              onChangeText={setUser}
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="username"
              accessibilityLabel="Identifiant"
            />

            <Text style={styles.label}>Mot de passe</Text>
            <TextInput
              style={styles.input}
              placeholder="Votre mot de passe"
              placeholderTextColor="#9AA49F"
              value={pass}
              onChangeText={setPass}
              secureTextEntry
              textContentType="password"
              accessibilityLabel="Mot de passe"
              onSubmitEditing={handleLogin}
              returnKeyType="go"
            />

            {error ? (
              <Text style={styles.error} accessibilityRole="alert">
                {error}
              </Text>
            ) : null}

            <TouchableOpacity
              style={styles.button}
              onPress={handleLogin}
              activeOpacity={0.85}
              accessibilityRole="button"
            >
              <Text style={styles.buttonText}>Se connecter</Text>
              <Text style={styles.buttonArrow}>→</Text>
            </TouchableOpacity>

            <View style={styles.secureNote}>
              <Text style={styles.secureIcon}>◈</Text>
              <Text style={styles.secureText}>Connexion sécurisée</Text>
            </View>
          </View>

          <View style={styles.demoNote}>
            <Text style={styles.demoTitle}>Espace de démonstration</Text>
            <Text style={styles.demoText}>
              Identifiant : <Text style={styles.demoValue}>demo</Text>
              {'   '}Mot de passe : <Text style={styles.demoValue}>demo1234</Text>
            </Text>
          </View>

          <Text style={styles.footer}>DEMO BANK · APPLICATION FICTIVE PFA-21</Text>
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
    justifyContent: 'center',
    paddingVertical: 28,
  },
  content: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 42,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: '#0E4A38',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800',
    fontStyle: 'italic',
  },
  brandName: {
    marginLeft: 10,
    color: '#173A2E',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  intro: {
    marginBottom: 26,
  },
  eyebrow: {
    marginBottom: 12,
    color: '#43826B',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  title: {
    color: '#172A22',
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '800',
    letterSpacing: -1,
  },
  subtitle: {
    marginTop: 10,
    color: '#718078',
    fontSize: 15,
    lineHeight: 23,
  },
  formCard: {
    padding: 22,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8EDE9',
    shadowColor: '#163B2D',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.06,
    shadowRadius: 24,
    elevation: 3,
  },
  formTitle: {
    color: '#1C3027',
    fontSize: 20,
    fontWeight: '700',
  },
  formSubtitle: {
    marginTop: 5,
    marginBottom: 22,
    color: '#849089',
    fontSize: 13,
  },
  label: {
    marginBottom: 8,
    color: '#405148',
    fontSize: 12,
    fontWeight: '700',
  },
  input: {
    height: 52,
    marginBottom: 17,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#E2E9E4',
    borderRadius: 12,
    backgroundColor: '#FBFCFB',
    color: '#20352A',
    fontSize: 15,
  },
  button: {
    minHeight: 54,
    marginTop: 5,
    paddingHorizontal: 18,
    borderRadius: 13,
    backgroundColor: '#0E4A38',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  buttonArrow: {
    position: 'absolute',
    right: 18,
    color: '#C4E1D2',
    fontSize: 21,
  },
  error: {
    marginBottom: 10,
    color: '#B43C3C',
    fontSize: 13,
  },
  secureNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 17,
  },
  secureIcon: {
    marginRight: 6,
    color: '#43826B',
    fontSize: 13,
  },
  secureText: {
    color: '#849089',
    fontSize: 12,
  },
  demoNote: {
    marginTop: 18,
    padding: 15,
    borderRadius: 14,
    backgroundColor: '#EAF1EC',
  },
  demoTitle: {
    marginBottom: 5,
    color: '#345A47',
    fontSize: 12,
    fontWeight: '700',
  },
  demoText: {
    color: '#64766A',
    fontSize: 12,
    lineHeight: 19,
  },
  demoValue: {
    color: '#234936',
    fontWeight: '700',
  },
  footer: {
    marginTop: 26,
    color: '#9AA69F',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.1,
    textAlign: 'center',
  },
});
