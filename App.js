
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Pressable,
  SafeAreaView,
  StatusBar,
  TextInput,
  Alert,
} from 'react-native';

const merchants = [
  {
    name: 'Kopi Kenangan',
    rating: '4.9',
    distance: '1.2 km',
    image: require('./assets/kopken.png'),
  },
  {
    name: 'Mie Gacoan',
    rating: '4.8',
    distance: '2.1 km',
    image: require('./assets/mie gacoan.png'),
  },
  {
    name: 'Chatime',
    rating: '4.9',
    distance: '1.5 km',
    image: require('./assets/chatime.jpg'),
  },
  {
    name: 'Roti O',
    rating: '4.8',
    distance: '900 m',
    image: require('./assets/roti o.jpg'),
  },
];

const services = [
  { name: 'GoRide', emoji: '🏍️', color: '#E5F7EC' },
  { name: 'GoCar', emoji: '🚗', color: '#E5F7EC' },
  { name: 'GoFood', emoji: '🍔', color: '#FFF0E8' },
  { name: 'GoSend', emoji: '📦', color: '#FFF0E8' },
  { name: 'GoMart', emoji: '🛒', color: '#E8F2FF' },
  { name: 'GoPulsa', emoji: '📱', color: '#E8F2FF' },
  { name: 'GoTagihan', emoji: '🧾', color: '#F2EAFE' },
  { name: 'Lainnya', emoji: '•••', color: '#F2EAFE' },
];

const initialTransactions = [
  {
    title: 'GoFood',
    description: 'Pembelian makanan',
    amount: '-Rp35.000',
    date: '22 Desember 2026',
    icon: '🍔',
  },
  {
    title: 'Top Up GoPay',
    description: 'Isi saldo GoPay',
    amount: '+Rp100.000',
    date: '21 Desember 2026',
    icon: '💳',
  },
  {
    title: 'GoRide',
    description: 'Perjalanan ke Medan',
    amount: '-Rp15.000',
    date: '20 Desember 2026',
    icon: '🏍️',
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [selectedService, setSelectedService] = useState(null);
  const [selectedFeature, setSelectedFeature] = useState(null);

  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [phone, setPhone] = useState('');
  const [nominal, setNominal] = useState('Rp20.000');
  const [billType, setBillType] = useState('Listrik');
  const [customerNumber, setCustomerNumber] = useState('');
  const [category, setCategory] = useState('Makanan');

  const [balance, setBalance] = useState(250000);
  const [topupAmount, setTopupAmount] = useState('100000');
  const [transferAmount, setTransferAmount] = useState('');
  const [bank, setBank] = useState('BCA');
  const [accountNumber, setAccountNumber] = useState('');
  const [recipientName, setRecipientName] = useState('');

  const [transactions, setTransactions] = useState(initialTransactions);

  const formatRupiah = (number) => {
    return 'Rp' + Number(number).toLocaleString('id-ID');
  };

  const addTransaction = (title, description, amount, icon) => {
    setTransactions((previous) => [
      {
        title,
        description,
        amount,
        date: '22 Desember 2026',
        icon,
      },
      ...previous,
    ]);
  };

  const resetService = () => {
    setSelectedService(null);
    setPickup('');
    setDestination('');
    setPhone('');
    setCustomerNumber('');
  };

  const resetFeature = () => {
    setSelectedFeature(null);
    setTransferAmount('');
    setAccountNumber('');
    setRecipientName('');
  };

  const openFeature = (feature) => {
    resetService();
    setSelectedFeature(feature);
  };

  const showConfirmation = (message) => {
    Alert.alert('Konfirmasi', message, [
      { text: 'Kembali', style: 'cancel' },
      { text: 'OK', onPress: resetService },
    ]);
  };

  const servicesPage = () => {
    const transportServices = ['GoRide', 'GoCar', 'GoSend'];

    if (selectedService === 'Lainnya') {
      return (
        <View style={styles.page}>
          <Pressable onPress={resetService}>
            <Text style={styles.backButton}>‹ Kembali</Text>
          </Pressable>
          <Text style={styles.pageTitle}>Layanan Lainnya</Text>

          {['GoClub', 'GoTransit', 'GoBluebird'].map((item) => (
            <Pressable
              key={item}
              style={styles.optionCard}
              onPress={() => Alert.alert(item, 'Fitur simulasi layanan.')}
            >
              <Text style={styles.optionText}>{item}</Text>
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          ))}
        </View>
      );
    }

    return (
      <ScrollView style={styles.page} keyboardShouldPersistTaps="handled">
        <Pressable onPress={resetService}>
          <Text style={styles.backButton}>‹ Kembali</Text>
        </Pressable>

        <Text style={styles.pageTitle}>{selectedService}</Text>

        {transportServices.includes(selectedService) && (
          <>
            <Text style={styles.label}>Lokasi penjemputan</Text>
            <TextInput
              style={styles.input}
              placeholder="Masukkan lokasi penjemputan"
              value={pickup}
              onChangeText={setPickup}
            />

            <Text style={styles.label}>Lokasi tujuan</Text>
            <TextInput
              style={styles.input}
              placeholder="Masukkan lokasi tujuan"
              value={destination}
              onChangeText={setDestination}
            />

            <Pressable
              style={styles.mainButton}
              onPress={() => {
                if (!pickup || !destination) {
                  Alert.alert('Perhatian', 'Isi lokasi penjemputan dan tujuan dahulu.');
                  return;
                }
                showConfirmation(
                  `Layanan: ${selectedService}\nDari: ${pickup}\nTujuan: ${destination}`
                );
              }}
            >
              <Text style={styles.mainButtonText}>Cari Sekarang</Text>
            </Pressable>
          </>
        )}

        {selectedService === 'GoPulsa' && (
          <>
            <Text style={styles.label}>Nomor HP</Text>
            <TextInput
              style={styles.input}
              placeholder="Masukkan nomor HP"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />

            <Text style={styles.label}>Pilih nominal pulsa</Text>
            <View style={styles.nominalGrid}>
              {['Rp10.000', 'Rp20.000', 'Rp50.000', 'Rp100.000'].map((item) => (
                <Pressable
                  key={item}
                  style={[
                    styles.nominalButton,
                    nominal === item && styles.selectedNominal,
                  ]}
                  onPress={() => setNominal(item)}
                >
                  <Text style={nominal === item ? styles.selectedText : styles.nominalText}>
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Pressable
              style={styles.mainButton}
              onPress={() => {
                if (!phone) {
                  Alert.alert('Perhatian', 'Masukkan nomor HP dahulu.');
                  return;
                }
                showConfirmation(`Nomor: ${phone}\nNominal: ${nominal}`);
              }}
            >
              <Text style={styles.mainButtonText}>Lanjutkan</Text>
            </Pressable>
          </>
        )}

        {selectedService === 'GoTagihan' && (
          <>
            <Text style={styles.label}>Jenis tagihan</Text>
            <View style={styles.nominalGrid}>
              {['Listrik', 'Air', 'Internet', 'BPJS'].map((item) => (
                <Pressable
                  key={item}
                  style={[
                    styles.nominalButton,
                    billType === item && styles.selectedNominal,
                  ]}
                  onPress={() => setBillType(item)}
                >
                  <Text style={billType === item ? styles.selectedText : styles.nominalText}>
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.label}>Nomor pelanggan</Text>
            <TextInput
              style={styles.input}
              placeholder="Masukkan nomor pelanggan"
              keyboardType="number-pad"
              value={customerNumber}
              onChangeText={setCustomerNumber}
            />

            <Pressable
              style={styles.mainButton}
              onPress={() => {
                if (!customerNumber) {
                  Alert.alert('Perhatian', 'Masukkan nomor pelanggan dahulu.');
                  return;
                }
                showConfirmation(
                  `Jenis tagihan: ${billType}\nNomor pelanggan: ${customerNumber}`
                );
              }}
            >
              <Text style={styles.mainButtonText}>Cek Tagihan</Text>
            </Pressable>
          </>
        )}

        {(selectedService === 'GoFood' || selectedService === 'GoMart') && (
          <>
            <Text style={styles.label}>
              {selectedService === 'GoFood' ? 'Kategori makanan' : 'Kategori belanja'}
            </Text>

            <View style={styles.nominalGrid}>
              {(selectedService === 'GoFood'
                ? ['Makanan', 'Fast Food', 'Minuman', 'Dessert']
                : ['Sembako', 'Minuman', 'Perawatan', 'Snack']
              ).map((item) => (
                <Pressable
                  key={item}
                  style={[
                    styles.nominalButton,
                    category === item && styles.selectedNominal,
                  ]}
                  onPress={() => setCategory(item)}
                >
                  <Text style={category === item ? styles.selectedText : styles.nominalText}>
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Pressable
              style={styles.mainButton}
              onPress={() => showConfirmation(`Kategori: ${category}`)}
            >
              <Text style={styles.mainButtonText}>Lihat Pilihan</Text>
            </Pressable>
          </>
        )}
      </ScrollView>
    );
  };

  // HALAMAN TOP UP
  const renderTopUp = () => (
    <ScrollView style={styles.page}>
      <Pressable onPress={resetFeature}>
        <Text style={styles.backButton}>‹ Kembali</Text>
      </Pressable>

      <Text style={styles.pageTitle}>Top Up GoPay</Text>

      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Saldo GoPay kamu</Text>
        <Text style={styles.balanceAmount}>{formatRupiah(balance)}</Text>
      </View>

      <Text style={styles.label}>Pilih nominal top up</Text>

      <View style={styles.nominalGrid}>
        {['50000', '100000', '150000', '200000', '300000', '500000'].map((item) => (
          <Pressable
            key={item}
            style={[
              styles.nominalButton,
              topupAmount === item && styles.selectedNominal,
            ]}
            onPress={() => setTopupAmount(item)}
          >
            <Text style={topupAmount === item ? styles.selectedText : styles.nominalText}>
              {formatRupiah(item)}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Atau masukkan nominal sendiri</Text>
      <TextInput
        style={styles.input}
        placeholder="Contoh: 75000"
        keyboardType="number-pad"
        value={topupAmount}
        onChangeText={setTopupAmount}
      />

      <Text style={styles.label}>Metode pembayaran</Text>
      <View style={styles.optionCard}>
        <Text style={styles.optionText}>🏦 Transfer Bank</Text>
        <Text style={styles.arrow}>›</Text>
      </View>
      <View style={styles.optionCard}>
        <Text style={styles.optionText}>🏪 Minimarket</Text>
        <Text style={styles.arrow}>›</Text>
      </View>

      <Pressable
        style={styles.mainButton}
        onPress={() => {
          const amount = Number(topupAmount);
          if (!amount || amount < 10000) {
            Alert.alert('Perhatian', 'Masukkan nominal minimal Rp10.000.');
            return;
          }

          Alert.alert(
            'Konfirmasi Top Up',
            `Top up sebesar ${formatRupiah(amount)}?`,
            [
              { text: 'Batal', style: 'cancel' },
              {
                text: 'Konfirmasi',
                onPress: () => {
                  setBalance((old) => old + amount);
                  addTransaction(
                    'Top Up GoPay',
                    'Simulasi isi saldo',
                    `+${formatRupiah(amount)}`,
                    '💳'
                  );
                  resetFeature();
                  Alert.alert('Berhasil', 'Saldo simulasi kamu sudah bertambah.');
                },
              },
            ]
          );
        }}
      >
        <Text style={styles.mainButtonText}>Top Up Sekarang</Text>
      </Pressable>
    </ScrollView>
  );

  // HALAMAN BAYAR
  const renderPay = () => (
    <ScrollView style={styles.page}>
      <Pressable onPress={resetFeature}>
        <Text style={styles.backButton}>‹ Kembali</Text>
      </Pressable>

      <Text style={styles.pageTitle}>Bayar</Text>

      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Saldo GoPay</Text>
        <Text style={styles.balanceAmount}>{formatRupiah(balance)}</Text>
      </View>

      <View style={styles.qrCard}>
        <Text style={styles.qrTitle}>Kode QR Pembayaran</Text>
        <View style={styles.qrBox}>
          <Text style={styles.qrEmoji}>▦</Text>
          <Text style={styles.qrCaption}>SIMULASI QR</Text>
        </View>
        <Text style={styles.qrDescription}>
          Tunjukkan kode QR ini kepada kasir untuk simulasi pembayaran.
        </Text>
      </View>

      <Pressable
        style={styles.mainButton}
        onPress={() =>
          Alert.alert(
            'Pembayaran',
            'Ini merupakan tampilan simulasi pembayaran. Tidak terhubung ke QRIS asli.'
          )
        }
      >
        <Text style={styles.mainButtonText}>Tampilkan Pembayaran</Text>
      </Pressable>

      <Text style={styles.sectionTitle}>Cara pembayaran</Text>
      <View style={styles.optionCard}>
        <Text style={styles.optionText}>1. Buka halaman Bayar.</Text>
      </View>
      <View style={styles.optionCard}>
        <Text style={styles.optionText}>2. Tunjukkan QR kepada kasir.</Text>
      </View>
      <View style={styles.optionCard}>
        <Text style={styles.optionText}>3. Konfirmasi pembayaran.</Text>
      </View>
    </ScrollView>
  );

  // HALAMAN TRANSFER
  const renderTransfer = () => (
    <ScrollView style={styles.page} keyboardShouldPersistTaps="handled">
      <Pressable onPress={resetFeature}>
        <Text style={styles.backButton}>‹ Kembali</Text>
      </Pressable>

      <Text style={styles.pageTitle}>Transfer</Text>

      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Saldo GoPay kamu</Text>
        <Text style={styles.balanceAmount}>{formatRupiah(balance)}</Text>
      </View>

      <Text style={styles.label}>Pilih bank tujuan</Text>
      <View style={styles.nominalGrid}>
        {['BCA', 'BRI', 'BNI', 'Mandiri'].map((item) => (
          <Pressable
            key={item}
            style={[
              styles.nominalButton,
              bank === item && styles.selectedNominal,
            ]}
            onPress={() => setBank(item)}
          >
            <Text style={bank === item ? styles.selectedText : styles.nominalText}>
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Nomor rekening</Text>
      <TextInput
        style={styles.input}
        placeholder="Masukkan nomor rekening"
        keyboardType="number-pad"
        value={accountNumber}
        onChangeText={setAccountNumber}
      />

      <Text style={styles.label}>Nama penerima</Text>
      <TextInput
        style={styles.input}
        placeholder="Masukkan nama penerima"
        value={recipientName}
        onChangeText={setRecipientName}
      />

      <Text style={styles.label}>Nominal transfer</Text>
      <TextInput
        style={styles.input}
        placeholder="Masukkan nominal transfer"
        keyboardType="number-pad"
        value={transferAmount}
        onChangeText={setTransferAmount}
      />

      <Pressable
        style={styles.mainButton}
        onPress={() => {
          const amount = Number(transferAmount);

          if (!accountNumber || !recipientName || !amount) {
            Alert.alert('Perhatian', 'Lengkapi semua data transfer dahulu.');
            return;
          }

          if (amount > balance) {
            Alert.alert('Saldo tidak cukup', 'Saldo GoPay kamu tidak mencukupi.');
            return;
          }

          Alert.alert(
            'Konfirmasi Transfer',
            `Bank: ${bank}\nRekening: ${accountNumber}\nPenerima: ${recipientName}\nNominal: ${formatRupiah(amount)}`,
            [
              { text: 'Batal', style: 'cancel' },
              {
                text: 'Transfer',
                onPress: () => {
                  setBalance((old) => old - amount);
                  addTransaction(
                    'Transfer Bank',
                    `Transfer ke ${recipientName}`,
                    `-${formatRupiah(amount)}`,
                    '🏦'
                  );
                  resetFeature();
                  Alert.alert('Berhasil', 'Transfer simulasi berhasil.');
                },
              },
            ]
          );
        }}
      >
        <Text style={styles.mainButtonText}>Lanjut Transfer</Text>
      </Pressable>
    </ScrollView>
  );

  // HALAMAN ACTIVITY
  const renderActivity = () => (
    <ScrollView style={styles.page}>
      <Text style={styles.pageTitle}>Aktivitas</Text>

      <View style={styles.activitySummary}>
        <Text style={styles.activitySummaryTitle}>Riwayat transaksi kamu</Text>
        <Text style={styles.activitySummaryText}>
          Lihat aktivitas dan transaksi terakhir.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Transaksi terbaru</Text>

      {transactions.map((item, index) => (
        <View key={`${item.title}-${index}`} style={styles.transactionCard}>
          <View style={styles.transactionIcon}>
            <Text style={{ fontSize: 23 }}>{item.icon}</Text>
          </View>

          <View style={styles.transactionInfo}>
            <Text style={styles.transactionTitle}>{item.title}</Text>
            <Text style={styles.transactionDescription}>{item.description}</Text>
            <Text style={styles.transactionDate}>{item.date}</Text>
          </View>

          <Text
            style={[
              styles.transactionAmount,
              item.amount.startsWith('+') && styles.positiveAmount,
            ]}
          >
            {item.amount}
          </Text>
        </View>
      ))}
    </ScrollView>
  );

  // HALAMAN INBOX
  const renderInbox = () => {
    const messages = [
      {
        icon: '🎉',
        title: 'Promo spesial untuk kamu!',
        desc: 'Ada banyak penawaran menarik yang bisa kamu nikmati.',
        time: 'Hari ini',
      },
      {
        icon: '💚',
        title: 'Selamat datang di Gojek!',
        desc: 'Nikmati berbagai layanan dalam satu aplikasi.',
        time: 'Kemarin',
      },
      {
        icon: '🔔',
        title: 'Informasi layanan',
        desc: 'Jangan lupa cek promo dan layanan terbaru.',
        time: '20 Desember 2026',
      },
    ];

    return (
      <ScrollView style={styles.page}>
        <Text style={styles.pageTitle}>Inbox</Text>
        <Text style={styles.inboxSubtitle}>Notifikasi dan pesan untuk kamu</Text>

        {messages.map((item, index) => (
          <Pressable
            key={index}
            style={styles.messageCard}
            onPress={() =>
              Alert.alert(item.title, item.desc)
            }
          >
            <View style={styles.messageIcon}>
              <Text style={{ fontSize: 23 }}>{item.icon}</Text>
            </View>

            <View style={styles.messageInfo}>
              <Text style={styles.messageTitle}>{item.title}</Text>
              <Text style={styles.messageDescription}>{item.desc}</Text>
              <Text style={styles.messageTime}>{item.time}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    );
  };

  // HALAMAN ACCOUNT
  const renderAccount = () => (
    <ScrollView style={styles.page}>
      <Text style={styles.pageTitle}>Akun Saya</Text>

      <View style={styles.profileCard}>
        <View style={styles.largeProfileCircle}>
          <Text style={styles.largeProfileText}>C</Text>
        </View>

        <Text style={styles.accountName}>Cherene Lim</Text>
        <Text style={styles.accountPhone}>Pengguna Gojek</Text>
        <Text style={styles.accountLocation}>📍 Medan, Sumatera Utara</Text>

        <Pressable
          style={styles.editButton}
          onPress={() =>
            Alert.alert('Edit Profil', 'Fitur edit profil merupakan simulasi.')
          }
        >
          <Text style={styles.editButtonText}>Edit Profil</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Akun dan pengaturan</Text>

      {[
        ['👤', 'Data pribadi'],
        ['🔒', 'Keamanan akun'],
        ['💳', 'Metode pembayaran'],
        ['🎁', 'Promo dan voucher'],
        ['⚙️', 'Pengaturan'],
        ['❓', 'Bantuan'],
        ['📄', 'Syarat dan ketentuan'],
      ].map(([icon, title]) => (
        <Pressable
          key={title}
          style={styles.accountMenu}
          onPress={() => Alert.alert(title, `Halaman ${title} (simulasi).`)}
        >
          <Text style={styles.accountMenuIcon}>{icon}</Text>
          <Text style={styles.accountMenuTitle}>{title}</Text>
          <Text style={styles.arrow}>›</Text>
        </Pressable>
      ))}

      <Pressable
        style={styles.logoutButton}
        onPress={() =>
          Alert.alert('Keluar', 'Ini hanya simulasi tombol keluar.')
        }
      >
        <Text style={styles.logoutText}>Keluar</Text>
      </Pressable>

      <Text style={styles.versionText}>Gojek Clone App • Versi 1.0.0</Text>
      <View style={{ height: 25 }} />
    </ScrollView>
  );

  // HALAMAN HOME
  const renderHome = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Selamat malam, Cherene!</Text>
        <Text style={styles.location}>📍 Medan, Sumatera Utara</Text>

        <View style={styles.profileCircle}>
          <Text style={styles.profileText}>C</Text>
        </View>
      </View>

      <View style={styles.gopayCard}>
        <Text style={styles.gopayTitle}>GoPay</Text>
        <Text style={styles.gopayBalance}>{formatRupiah(balance)}</Text>
        <Text style={styles.gopaySub}>Saldo kamu</Text>

        <View style={styles.gopayActions}>
          <Pressable
            style={styles.gopayActionItem}
            onPress={() => openFeature('TopUp')}
          >
            <Text style={styles.gopayActionIcon}>＋</Text>
            <Text style={styles.gopayAction}>Top Up</Text>
          </Pressable>

          <Pressable
            style={styles.gopayActionItem}
            onPress={() => openFeature('Bayar')}
          >
            <Text style={styles.gopayActionIcon}>▦</Text>
            <Text style={styles.gopayAction}>Bayar</Text>
          </Pressable>

          <Pressable
            style={styles.gopayActionItem}
            onPress={() => openFeature('Transfer')}
          >
            <Text style={styles.gopayActionIcon}>⇄</Text>
            <Text style={styles.gopayAction}>Transfer</Text>
          </Pressable>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Layanan</Text>

      <View style={styles.servicesGrid}>
        {services.map((service) => (
          <Pressable
            key={service.name}
            style={styles.serviceItem}
            onPress={() => setSelectedService(service.name)}
          >
            <View
              style={[
                styles.serviceIcon,
                { backgroundColor: service.color },
              ]}
            >
              <Text style={styles.serviceEmoji}>{service.emoji}</Text>
            </View>
            <Text style={styles.serviceName}>{service.name}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Promo spesial buat kamu</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={[styles.promoCard, { backgroundColor: '#00AA5B' }]}>
          <Text style={styles.promoTitle}>HEMAT SETIAP HARI!</Text>
          <Text style={styles.promoText}>Nikmati berbagai promo menarik.</Text>
        </View>

        <View style={[styles.promoCard, { backgroundColor: '#F07835' }]}>
          <Text style={styles.promoTitle}>PESAN MAKANAN</Text>
          <Text style={styles.promoText}>Ada banyak pilihan kuliner.</Text>
        </View>

        <View style={[styles.promoCard, { backgroundColor: '#3979D8' }]}>
          <Text style={styles.promoTitle}>JALAN LEBIH MUDAH</Text>
          <Text style={styles.promoText}>Gunakan layanan transportasi.</Text>
        </View>
      </ScrollView>

      <Text style={styles.sectionTitle}>Rekomendasi di Sekitarmu</Text>

      {merchants.map((merchant) => (
        <Pressable
          key={merchant.name}
          style={styles.merchantCard}
          onPress={() =>
            Alert.alert(merchant.name, 'Ini adalah simulasi pilihan merchant.')
          }
        >
          <Image
            source={merchant.image}
            style={styles.merchantImage}
            resizeMode="contain"
          />

          <View style={styles.merchantInfo}>
            <Text style={styles.merchantName}>{merchant.name}</Text>
            <Text style={styles.merchantDetail}>
              ⭐ {merchant.rating} • {merchant.distance}
            </Text>
            <Text style={styles.merchantCategory}>
              Rekomendasi untuk kamu
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </Pressable>
      ))}

      <View style={{ height: 25 }} />
    </ScrollView>
  );

  const renderCurrentPage = () => {
    if (selectedService) return servicesPage();

    if (selectedFeature === 'TopUp') return renderTopUp();
    if (selectedFeature === 'Bayar') return renderPay();
    if (selectedFeature === 'Transfer') return renderTransfer();

    if (activeTab === 'Home') return renderHome();
    if (activeTab === 'Activity') return renderActivity();
    if (activeTab === 'Inbox') return renderInbox();
    if (activeTab === 'Account') return renderAccount();

    return renderHome();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {renderCurrentPage()}

      <View style={styles.bottomNav}>
        {[
          { name: 'Home', icon: '⌂' },
          { name: 'Activity', icon: '▤' },
          { name: 'Inbox', icon: '✉' },
          { name: 'Account', icon: '◉' },
        ].map((tab) => (
          <Pressable
            key={tab.name}
            style={styles.navItem}
            onPress={() => {
              resetService();
              resetFeature();
              setActiveTab(tab.name);
            }}
          >
            <Text
              style={[
                styles.navIcon,
                activeTab === tab.name && styles.activeNav,
              ]}
            >
              {tab.icon}
            </Text>
            <Text
              style={[
                styles.navText,
                activeTab === tab.name && styles.activeNav,
              ]}
            >
              {tab.name}
            </Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

// STYLE APLIKASI
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F7F8',
  },

  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 20,
    position: 'relative',
  },

  greeting: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#202124',
  },

  location: {
    color: '#777777',
    marginTop: 7,
    fontSize: 13,
  },

  profileCircle: {
    position: 'absolute',
    right: 20,
    top: 18,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#00AA5B',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
  },

  gopayCard: {
    backgroundColor: '#FFFFFF',
    margin: 15,
    padding: 18,
    borderRadius: 15,
    elevation: 2,
  },

  gopayTitle: {
    color: '#00AA5B',
    fontWeight: 'bold',
    fontSize: 17,
  },

  gopayBalance: {
    fontWeight: 'bold',
    fontSize: 23,
    marginTop: 7,
    color: '#222222',
  },

  gopaySub: {
    color: '#888888',
    fontSize: 12,
    marginTop: 3,
  },

  gopayActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },

  gopayActionItem: {
    alignItems: 'center',
    gap: 4,
  },

  gopayActionIcon: {
    color: '#00AA5B',
    fontSize: 23,
    fontWeight: 'bold',
  },

  gopayAction: {
    color: '#00AA5B',
    fontWeight: 'bold',
    fontSize: 12,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    marginHorizontal: 17,
    marginTop: 18,
    marginBottom: 13,
    color: '#222222',
  },

  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    backgroundColor: '#FFFFFF',
    paddingVertical: 15,
  },

  serviceItem: {
    width: '25%',
    alignItems: 'center',
    marginVertical: 10,
  },

  serviceIcon: {
    width: 53,
    height: 53,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },

  serviceEmoji: {
    fontSize: 25,
  },

  serviceName: {
    fontSize: 11,
    color: '#444444',
    marginTop: 7,
  },

  promoCard: {
    width: 230,
    height: 110,
    borderRadius: 13,
    marginLeft: 15,
    padding: 17,
    justifyContent: 'center',
  },

  promoTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },

  promoText: {
    color: '#FFFFFF',
    marginTop: 8,
    fontSize: 12,
  },

  merchantCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginBottom: 10,
    padding: 12,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
  },

  merchantImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },

  merchantInfo: {
    flex: 1,
    marginLeft: 13,
  },

  merchantName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222222',
  },

  merchantDetail: {
    color: '#777777',
    fontSize: 12,
    marginTop: 5,
  },

  merchantCategory: {
    color: '#00AA5B',
    fontSize: 11,
    marginTop: 4,
  },

  page: {
    flex: 1,
    padding: 20,
  },

  backButton: {
    fontSize: 16,
    color: '#00AA5B',
    fontWeight: 'bold',
    marginBottom: 20,
  },

  pageTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 22,
    color: '#222222',
  },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 9,
    marginTop: 15,
    color: '#333333',
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 10,
    padding: 14,
    fontSize: 14,
  },

  mainButton: {
    backgroundColor: '#00AA5B',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 25,
  },

  mainButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },

  nominalGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  nominalButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 10,
    padding: 14,
    minWidth: '45%',
    alignItems: 'center',
  },

  selectedNominal: {
    borderColor: '#00AA5B',
    backgroundColor: '#E5F7EC',
  },

  nominalText: {
    color: '#333333',
    fontWeight: '500',
  },

  selectedText: {
    color: '#00AA5B',
    fontWeight: 'bold',
  },

  optionCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  optionText: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#333333',
  },

  arrow: {
    fontSize: 25,
    color: '#AAAAAA',
  },

  balanceCard: {
    backgroundColor: '#00AA5B',
    padding: 22,
    borderRadius: 15,
    marginBottom: 15,
  },

  balanceLabel: {
    color: '#FFFFFF',
    fontSize: 13,
  },

  balanceAmount: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 8,
  },

  qrCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginTop: 10,
  },

  qrTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  qrBox: {
    width: 190,
    height: 190,
    borderWidth: 5,
    borderColor: '#222222',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#F5F5F5',
  },

  qrEmoji: {
    fontSize: 100,
    color: '#222222',
  },

  qrCaption: {
    fontWeight: 'bold',
    fontSize: 12,
  },

  qrDescription: {
    textAlign: 'center',
    color: '#777777',
    fontSize: 12,
    marginTop: 15,
    lineHeight: 19,
  },

  activitySummary: {
    backgroundColor: '#E5F7EC',
    borderRadius: 13,
    padding: 17,
  },

  activitySummaryTitle: {
    color: '#008F4C',
    fontSize: 16,
    fontWeight: 'bold',
  },

  activitySummaryText: {
    color: '#555555',
    fontSize: 12,
    marginTop: 6,
  },

  transactionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 13,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  transactionIcon: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#F1F3F4',
    alignItems: 'center',
    justifyContent: 'center',
  },

  transactionInfo: {
    flex: 1,
    marginLeft: 12,
  },

  transactionTitle: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#222222',
  },

  transactionDescription: {
    fontSize: 11,
    color: '#777777',
    marginTop: 3,
  },

  transactionDate: {
    fontSize: 10,
    color: '#999999',
    marginTop: 4,
  },

  transactionAmount: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#E05252',
  },

  positiveAmount: {
    color: '#00AA5B',
  },

  inboxSubtitle: {
    color: '#777777',
    marginTop: -12,
    marginBottom: 18,
  },

  messageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  messageIcon: {
    width: 45,
    height: 45,
    backgroundColor: '#F1F3F4',
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },

  messageInfo: {
    flex: 1,
    marginLeft: 12,
  },

  messageTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#222222',
  },

  messageDescription: {
    fontSize: 11,
    color: '#777777',
    marginTop: 5,
    lineHeight: 16,
  },

  messageTime: {
    color: '#AAAAAA',
    fontSize: 10,
    marginTop: 5,
  },

  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    alignItems: 'center',
    padding: 22,
  },

  largeProfileCircle: {
    width: 75,
    height: 75,
    borderRadius: 38,
    backgroundColor: '#00AA5B',
    alignItems: 'center',
    justifyContent: 'center',
  },

  largeProfileText: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
  },

  accountName: {
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 12,
  },

  accountPhone: {
    color: '#777777',
    fontSize: 12,
    marginTop: 5,
  },

  accountLocation: {
    color: '#777777',
    fontSize: 12,
    marginTop: 7,
  },

  editButton: {
    borderWidth: 1,
    borderColor: '#00AA5B',
    paddingVertical: 9,
    paddingHorizontal: 25,
    borderRadius: 20,
    marginTop: 15,
  },

  editButtonText: {
    color: '#00AA5B',
    fontWeight: 'bold',
  },

  accountMenu: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
  },

  accountMenuIcon: {
    fontSize: 19,
    width: 35,
  },

  accountMenuTitle: {
    flex: 1,
    fontSize: 14,
    color: '#333333',
  },

  logoutButton: {
    borderWidth: 1,
    borderColor: '#E05252',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginTop: 15,
  },

  logoutText: {
    color: '#E05252',
    fontWeight: 'bold',
  },

  versionText: {
    textAlign: 'center',
    color: '#AAAAAA',
    fontSize: 11,
    marginTop: 18,
  },

  bottomNav: {
    height: 65,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },

  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },

  navIcon: {
    fontSize: 23,
    color: '#999999',
  },

  navText: {
    fontSize: 11,
    color: '#999999',
    marginTop: 3,
  },

  activeNav: {
    color: '#00AA5B',
    fontWeight: 'bold',
  },
});
