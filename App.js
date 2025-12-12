import 'react-native-get-random-values';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, Image } from 'react-native';
import { useState, useEffect } from 'react';

export default function App() {
  const [balance, setBalance] = useState(1254098.55);
  const [usdValue, setUsdValue] = useState(0);
  const [earningRate, setEarningRate] = useState(2.5);
  const [isEarning, setIsEarning] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');

  // Calculate USD value
  useEffect(() => {
    setUsdValue((balance * 0.10).toFixed(2));
  }, [balance]);

  // Earning simulation
  useEffect(() => {
    if (isEarning) {
      const interval = setInterval(() => {
        setBalance(prev => prev + (earningRate / 3600));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isEarning, earningRate]);

  const sendMessage = () => {
    if (!inputText.trim()) return;
    
    setMessages([...messages, 
      { text: inputText, sender: 'user' },
      { text: 'Tämä on demo-vastaus. Oikea AI-backend tulossa pian!', sender: 'ai' }
    ]);
    setInputText('');
  };

  const renderHome = () => (
    <ScrollView style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.logo}>PINNACORE OS</Text>
        <Text style={styles.subtitle}>Ajatuskumppanisi</Text>
      </View>

      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>AJT Saldo</Text>
        <Text style={styles.balanceValue}>{balance.toFixed(2)}</Text>
        <Text style={styles.usdValue}>${usdValue} USD</Text>
        <View style={styles.earningBadge}>
          <Text style={styles.earningText}>+{earningRate} AJT/h</Text>
        </View>
      </View>

      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionBtn} onPress={() => setCurrentPage('chat')}>
          <Text style={styles.actionIcon}>🧠</Text>
          <Text style={styles.actionLabel}>ThoughtMate</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.actionIcon}>🔒</Text>
          <Text style={styles.actionLabel}>TurvaVault</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.actionIcon}>💬</Text>
          <Text style={styles.actionLabel}>TurvaTalk</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.actionIcon}>💳</Text>
          <Text style={styles.actionLabel}>Wallet</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.earningSection}>
        <Text style={styles.sectionTitle}>DePIN Ansainta</Text>
        <TouchableOpacity 
          style={[styles.toggleBtn, isEarning && styles.toggleBtnActive]}
          onPress={() => setIsEarning(!isEarning)}
        >
          <Text style={styles.toggleText}>
            {isEarning ? '✓ Ansainta aktiivinen' : 'Aloita ansainta'}
          </Text>
        </TouchableOpacity>
        
        {isEarning && (
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>CPU</Text>
              <Text style={styles.statValue}>94%</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Uptime</Text>
              <Text style={styles.statValue}>2.5h</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Tasks</Text>
              <Text style={styles.statValue}>12</Text>
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );

  const renderChat = () => (
    <View style={styles.page}>
      <View style={styles.chatHeader}>
        <TouchableOpacity onPress={() => setCurrentPage('home')}>
          <Text style={styles.backBtn}>← Takaisin</Text>
        </TouchableOpacity>
        <Text style={styles.chatTitle}>ThoughtMate AI</Text>
      </View>

      <ScrollView style={styles.chatMessages}>
        {messages.length === 0 && (
          <View style={styles.emptyChat}>
            <Text style={styles.emptyChatIcon}>🧠</Text>
            <Text style={styles.emptyChatText}>Kysy mitä vain!</Text>
          </View>
        )}
        {messages.map((msg, idx) => (
          <View key={idx} style={[styles.message, msg.sender === 'user' ? styles.userMessage : styles.aiMessage]}>
            <Text style={styles.messageText}>{msg.text}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.chatInput}>
        <TextInput
          style={styles.input}
          placeholder="Kirjoita viesti..."
          placeholderTextColor="#666"
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={sendMessage}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={styles.sendBtnText}>Lähetä</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderStats = () => (
    <ScrollView style={styles.page}>
      <Text style={styles.pageTitle}>Tilastot</Text>
      <View style={styles.statCard}>
        <Text style={styles.statCardLabel}>Ansaittu yhteensä</Text>
        <Text style={styles.statCardValue}>{balance.toFixed(2)} AJT</Text>
      </View>
      <View style={styles.statCard}>
        <Text style={styles.statCardLabel}>Ansaintanopeus</Text>
        <Text style={styles.statCardValue}>{earningRate} AJT/h</Text>
      </View>
      <View style={styles.statCard}>
        <Text style={styles.statCardLabel}>Aktiivinen aika</Text>
        <Text style={styles.statCardValue}>2.5 tuntia</Text>
      </View>
      <View style={styles.statCard}>
        <Text style={styles.statCardLabel}>Verkko-nodet</Text>
        <Text style={styles.statCardValue}>10,247</Text>
      </View>
    </ScrollView>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {currentPage === 'home' && renderHome()}
      {currentPage === 'chat' && renderChat()}
      {currentPage === 'stats' && renderStats()}

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navBtn} onPress={() => setCurrentPage('home')}>
          <Text style={[styles.navIcon, currentPage === 'home' && styles.navIconActive]}>🏠</Text>
          <Text style={[styles.navLabel, currentPage === 'home' && styles.navLabelActive]}>Koti</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navBtn} onPress={() => setCurrentPage('stats')}>
          <Text style={[styles.navIcon, currentPage === 'stats' && styles.navIconActive]}>📊</Text>
          <Text style={[styles.navLabel, currentPage === 'stats' && styles.navLabelActive]}>Tilastot</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navBtn} onPress={() => setCurrentPage('chat')}>
          <Text style={[styles.navIcon, currentPage === 'chat' && styles.navIconActive]}>🧠</Text>
          <Text style={[styles.navLabel, currentPage === 'chat' && styles.navLabelActive]}>Chat</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navBtn}>
          <Text style={styles.navIcon}>⚙️</Text>
          <Text style={styles.navLabel}>Asetukset</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0e27',
  },
  page: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    paddingBottom: 100,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    fontSize: 28,
    fontWeight: '900',
    color: '#00d4ff',
  },
  subtitle: {
    fontSize: 16,
    color: '#a0aec0',
    marginTop: 5,
  },
  balanceCard: {
    backgroundColor: 'rgba(0, 212, 255, 0.1)',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(0, 212, 255, 0.3)',
  },
  balanceLabel: {
    fontSize: 14,
    color: '#a0aec0',
    marginBottom: 10,
  },
  balanceValue: {
    fontSize: 42,
    fontWeight: '900',
    color: '#fff',
  },
  usdValue: {
    fontSize: 18,
    color: '#00d4ff',
    marginTop: 5,
  },
  earningBadge: {
    backgroundColor: 'rgba(0, 255, 136, 0.2)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 50,
    marginTop: 15,
  },
  earningText: {
    color: '#00ff88',
    fontWeight: '700',
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  actionBtn: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  actionLabel: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  earningSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 15,
  },
  toggleBtn: {
    backgroundColor: 'rgba(0, 212, 255, 0.2)',
    padding: 15,
    borderRadius: 50,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 212, 255, 0.5)',
  },
  toggleBtnActive: {
    backgroundColor: 'rgba(0, 255, 136, 0.2)',
    borderColor: 'rgba(0, 255, 136, 0.5)',
  },
  toggleText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    color: '#a0aec0',
    fontSize: 12,
    marginBottom: 5,
  },
  statValue: {
    color: '#00d4ff',
    fontSize: 20,
    fontWeight: '700',
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  backBtn: {
    color: '#00d4ff',
    fontSize: 16,
    marginRight: 20,
  },
  chatTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  chatMessages: {
    flex: 1,
    padding: 20,
  },
  emptyChat: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  emptyChatIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyChatText: {
    color: '#a0aec0',
    fontSize: 18,
  },
  message: {
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    maxWidth: '80%',
  },
  userMessage: {
    backgroundColor: 'rgba(0, 212, 255, 0.2)',
    alignSelf: 'flex-end',
  },
  aiMessage: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignSelf: 'flex-start',
  },
  messageText: {
    color: '#fff',
    fontSize: 16,
  },
  chatInput: {
    flexDirection: 'row',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    paddingBottom: 100,
  },
  input: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    color: '#fff',
    marginRight: 10,
  },
  sendBtn: {
    backgroundColor: '#00d4ff',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 25,
    justifyContent: 'center',
  },
  sendBtnText: {
    color: '#0a0e27',
    fontWeight: '700',
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 30,
  },
  statCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statCardLabel: {
    color: '#a0aec0',
    fontSize: 14,
    marginBottom: 10,
  },
  statCardValue: {
    color: '#00d4ff',
    fontSize: 28,
    fontWeight: '700',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: 'rgba(10, 14, 39, 0.98)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 212, 255, 0.2)',
    paddingBottom: 20,
    paddingTop: 10,
  },
  navBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  navIcon: {
    fontSize: 24,
    marginBottom: 5,
    opacity: 0.5,
  },
  navIconActive: {
    opacity: 1,
  },
  navLabel: {
    color: '#a0aec0',
    fontSize: 12,
  },
  navLabelActive: {
    color: '#00d4ff',
    fontWeight: '700',
  },
});
