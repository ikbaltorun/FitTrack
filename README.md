# FitTrack — Fiziksel Aktivite ve Adım Takip Uygulaması

FitTrack; React Native, Expo Router, JavaScript ve Firebase (Authentication & Cloud Firestore) kullanılarak geliştirilmiş çapraz platform (Android & iOS) bir fiziksel aktivite, rota ve adım takip mobil uygulamasıdır.

Pastel mavi, lavanta, gül kurusu ve şeftali tonlarından oluşan tasarımı; başlıklarda **Marck Script**, gövde metinlerinde **Andika** fontlarıyla sunar ve **Açık / Koyu Tema** desteği içerir.

---

## Temel Özellikler

- **Kimlik Doğrulama (Firebase Auth):** E-posta ve şifre ile kayıt olma, giriş yapma, şifre sıfırlama ve `AsyncStorage` ile kalıcı oturum yönetimi.
- **Ana Sayfa (Dashboard):** Günlük adım hedefi ilerleme halkası (`HedefGostergesi`), günlük mesafe, tahmini kalori, aktif süre, kazanılan rozet özeti ve alt ekranlara hızlı erişim.
- **Canlı & Manuel Aktivite Takibi:**
  - Yürüyüş, Koşu ve Bisiklet türleri.
  - `expo-location` ile GPS rota takibi (`RotaHaritasi` üzerinde `react-native-maps` ile canlı çizim), Haversine mesafe hesabı ve hız/sıçrama filtreleme.
  - `expo-sensors` (Pedometer) ile gerçek zamanlı adım sayımı veya manuel giriş seçeneği.
  - Başlat, duraklat, devam et, bitir, sıfırla ve sekme/arka plana geçince otomatik duraklatma.
- **Aktivite Geçmişi (CRUD):** Aktivite türüne göre filtreleme (Tümü, Yürüyüş, Koşu, Bisiklet), kaydedilmiş GPS rotasını haritada görüntüleme, düzenleme ve silme.
- **İstatistikler:** Günlük (1 gün), haftalık (7 gün) ve aylık (30 gün) özet kartlar, `react-native-svg` ile günlük adım çubuk grafiği ve aktivite türü dağılımı.
- **Kişisel Rekorlar:** Tüm zamanlardaki en uzun süreli aktivite, en uzun mesafe, en yüksek günlük adım sayısı ve en uzun aktivite serisi.
- **Rozet Sistemi:** _İlk Adım_, _Hedef Avcısı_, _Kaşif (5 km)_, _İstikrar (3 gün seri)_, _Aktif Hafta (7 gün seri)_ ve _Maraton Yolcusu (42,195 km)_ rozetleri; Firestore transaction ile tek seferlik kazanım kaydı.
- **Cihaz Sensörleri:** Accelerometer (İvmeölçer) ve Gyroscope (Jiroskop) verilerinin X/Y/Z eksenleri, vektör büyüklüğü ve gerçek zamanlı SVG çizgi grafiği.
- **Profil, Bildirimler ve Tema Yönetimi:**
  - Profil adı ve günlük adım hedefi (5.000 / 8.000 / 10.000 veya özel değer) güncelleme.
  - `expo-notifications` ile günlük hatırlatıcı saat/dakika ayarlama, test bildirimi ve hedef/rozet anlık bildirimleri.
  - Açık ve koyu tema arasında anlık geçiş; tercih `AsyncStorage` (`fittrack_theme`) üzerinde saklanır.

---

## Geliştirilen Ek Özellikler

Laboratuvar föyü kapsamındaki temel yapıya ek olarak aşağıdaki modüller ve geliştirmeler entegre edilmiştir:

1. **Otomatik Rozet ve Günlük Hedef Bildirim Motoru (`basarilariKontrolEt` — `app/(main)/aktivite.js`):** Aktivite kaydı tamamlandığında kullanıcının tüm geçmiş aktivitelerini analiz ederek hak edilen yeni rozetleri Firestore `achievements` alt koleksiyonuna tek seferlik kaydeder; günlük adım hedefine ulaşıldığında aynı gün içinde mükerrer bildirimi `AsyncStorage` (`fittrack_goal_{uid}_{date}`) anahtarı ile engelleyerek anlık bildirim gönderir ve kazanılan rozetleri kullanıcıya uyarı penceresinde bildirir.
2. **Oturum Bazlı Hatırlatıcı Senkronizasyonu (`bildirimleriEsitle` — `context/AuthContext.js`):** Kullanıcı giriş yaptığında veya uygulama yeniden açıldığında Firestore profilindeki `reminderEnabled`, `reminderHour` ve `reminderMinute` tercihlerini okuyarak yerel bildirim zamanlayıcısını otomatik eşitler; işlem sırasında oturum kapatılırsa bekleyen hatırlatıcıları güvenli şekilde iptal eder.
3. **Dinamik SVG Dairesel Hedef Göstergesi (`components/HedefGostergesi.js`):** `react-native-svg` kullanarak günlük adım hedefi ilerlemesini dairesel halka grafiği olarak çizer; hedef aşıldığında çember doluluğunu %100'de sabit tutarken yüzde değerini dinamik olarak görüntüler.
4. **Native İzin ve Eklenti Yapılandırması (`app.json`):** `expo-router`, `expo-location`, `expo-sensors` ve `expo-notifications` eklentileri ile Android (`ACTIVITY_RECOGNITION`, paket kimliği) ve iOS (`bundleIdentifier`) yapılandırmaları projeye uyarlanmıştır.

---

## Teknoloji Yığını

- **Framework:** React Native (`0.88.2`), Expo (`~58.1.3`), Expo Router (`~58.1.0`)
- **Dil:** JavaScript (ES6+ — TypeScript kullanılmamıştır)
- **Backend / Veritabanı:** Firebase (`^13.5.0`) — Authentication & Cloud Firestore
- **Yerel Depolama:** `@react-native-async-storage/async-storage`
- **Harita & Sensörler:** `react-native-maps`, `expo-location`, `expo-sensors`, `react-native-svg`
- **Bildirim & Geri Bildirim:** `expo-notifications`, `expo-haptics`, `expo-system-ui`, `expo-status-bar`
- **Fontlar:** `@expo-google-fonts/marck-script`, `@expo-google-fonts/andika`

---

## Proje Yapısı

```text
FitTrack/
├── app/
│   ├── _layout.js              # Kök düzen (Font yükleme, ThemeProvider, AuthProvider, StatusBar)
│   ├── index.js                # Oturum durumuna göre yönlendirme
│   ├── (auth)/
│   │   ├── _layout.js          # Giriş/kayıt stack düzeni
│   │   ├── giris.js            # Giriş ve şifre sıfırlama ekranı
│   │   └── kayit.js            # Yeni hesap oluşturma ekranı
│   └── (main)/
│       ├── _layout.js          # Alt sekme (Tabs) ve gizli alt ekran yönlendirmeleri
│       ├── dashboard.js        # Ana Sayfa
│       ├── aktivite.js         # Canlı ve manuel aktivite kaydı
│       ├── gecmis.js           # Aktivite geçmişi, harita ve düzenleme/silme
│       ├── rozetler.js         # Kazanılan ve kilitli rozetler
│       ├── profil.js           # Profil, günlük hedef, hatırlatıcı ve açık/koyu tema ayarı
│       ├── istatistik.js       # Günlük / haftalık / aylık istatistikler ve grafik
│       ├── rekorlar.js         # Kişisel rekorlar ekranı
│       └── sensorler.js        # İvmeölçer ve jiroskop canlı grafiği
├── components/
│   ├── UI.js                   # Tema duyarlı Sayfa, Baslik, Yazi, Kart, Alan, Buton, Yukleniyor
│   ├── HedefGostergesi.js      # SVG dairesel adım hedefi göstergesi
│   └── RotaHaritasi.js         # GPS rota haritası bileşeni
├── config/
│   └── firebase.js             # Firebase App, Auth (AsyncStorage kalıcılığı) ve Firestore kurulumu
├── constants/
│   ├── badges.js               # Rozet tanımları, enUzunSeri ve kazanilabilirRozetler
│   └── theme.js                # LIGHT_COLORS, DARK_COLORS, THEMES, COLORS ve FONTS
├── context/
│   ├── AuthContext.js          # Oturum durumu ve bildirim senkronizasyonu
│   └── ThemeContext.js         # AsyncStorage kalıcılıklı açık/koyu tema sağlayıcısı
├── hooks/
│   ├── useFitTrack.js          # useActivities, useProfile, useBadges (data, loading, error)
│   └── useWorkout.js           # Kronometre, GPS rota ve Pedometer yönetimi
├── services/
│   ├── firestoreService.js     # Firestore aktivite, profil ve rozet CRUD işlemleri
│   └── notificationService.js  # Günlük hatırlatıcı, anlık ve test bildirimleri
└── utils/
    └── calculations.js         # Tarih, süre, hız, kalori, Haversine, toplam ve rekor hesaplamaları
```
## Kurulum ve Çalıştırma

### 1. Bağımlılıkları Yükleyin

    npm install

### 2. Firebase Bağlantı Adımları
1. [Firebase Console](https://console.firebase.google.com/) üzerinden yeni bir proje oluşturun ve projeye bir **Web uygulaması** (`</>`) ekleyin.
2. **Security → Authentication** bölümünden **Email/Password** giriş sağlayıcısını etkinleştirin.
3. **Databases & Storage → Firestore Database** bölümünden **Standard edition** ve Avrupa sunucu bölgesi (`eur3` / `europe-west1`) seçerek **Production mode** ile veritabanını oluşturun.
4. Firebase Console'dan aldığınız yapılandırma bilgilerini `config/firebase.js` dosyasına girin.

> **Gizlilik ve Güvenlik Notu:** Güvenlik ve gizlilik ilkeleri gereği gerçek kullanıcı şifreleri, kişisel aktivite kayıtları, GPS rotaları ve Firebase yönetici anahtarları bu depoda paylaşılmamıştır. Depodaki `config/firebase.js` dosyası yer tutucu (placeholder) değerler içermektedir; uygulamayı kendi ortamınızda çalıştırmak için kendi Firebase proje kimlik bilgilerinizi girmeniz yeterlidir.

### 3. Firestore Veri Modeli ve Güvenlik Kuralları

**Veri Modeli:**
* `users/{uid}` — Kullanıcı profili: `name`, `email`, `dailyGoal`, `reminderEnabled`, `reminderHour`, `reminderMinute`, `createdAt`
* `users/{uid}/activities/{activityId}` — Aktivite kayıtları: `type`, `steps`, `stepSource`, `duration`, `distance`, `distanceSource`, `calories`, `speed`, `date`, `goalAtSave`, `route`, `createdAt`
* `users/{uid}/achievements/{badgeId}` — Kazanılan rozetler: `name`, `earnedAt`

**Firestore Güvenlik Kuralları (Rules):**
Her kullanıcının yalnızca kendi profiline, aktivitelerine ve rozetlerine okuyup yazabilmesi için aşağıdaki kurallar tanımlanmıştır:

    rules_version = '2';
    service cloud.firestore {
      match /databases/{database}/documents {
        match /users/{userId} {
          allow read, write: if request.auth != null && request.auth.uid == userId;

          match /activities/{activityId} {
            allow read, write: if request.auth != null && request.auth.uid == userId;
          }

          match /achievements/{badgeId} {
            allow read, write: if request.auth != null && request.auth.uid == userId;
          }
        }
      }
    }

### 4. Uygulamayı Başlatın

    npx expo start

Açılan menüden fiziksel cihazınızda **Expo Go** ile QR kodu okutarak veya Android emülatör (`a`) / iOS simülatör (`i`) üzerinden çalıştırabilirsiniz.

> **Not:** Konum, pedometre, harita ve yerel bildirim özelliklerini tam test etmek için fiziksel cihaz kullanmanız önerilir. Yerel modüller içeren bir geliştirme derlemesi oluşturmak için `npx expo run:android` / `npx expo run:ios` veya EAS Build kullanabilirsiniz.

**Kullanışlı Komutlar:**

    npx expo start          # Expo geliştirme sunucusunu başlatır
    npx expo start -c       # Metro önbelleğini temizleyerek başlatır
    npx expo start --android
    npx expo start --ios
    npx expo start --web
    npx expo-doctor         # Bağımlılık ve yapılandırma sorunlarını denetler

---
## Yapay Zekâ Kullanım Raporu

| Başlık | Öğrenci Açıklaması |
| :--- | :--- |
| **Geliştirilen özellik** | • `AsyncStorage` ile saklanan Açık/Koyu tema geçişi (Marck Script ve Andika fontları ile pastel tonlar korunarak).<br>• En uzun süre, en uzun mesafe, en yüksek günlük adım ve en uzun aktivite serisini gösteren Rekorlar ekranı. |
| **Kullanılan yapay zekâ aracı** | Antigravity (Gemini 4 Hydrogen) |
| **Kullanılan prompt** | *"FitTrack uygulamasına AsyncStorage tabanlı açık/koyu tema geçişi ve en uzun süre, en uzun mesafe, en yüksek günlük adım ve en uzun aktivite serisini gösteren bir ekran eklenmesi (mevcut mimari, fontlar, Firestore modeli ve fonksiyonlar korunarak, TypeScript kullanmadan)."* |
| **Eklenen kütüphaneler** | Yeni kütüphane eklenmedi (`@react-native-async-storage/async-storage`, `expo-system-ui` ve `expo-status-bar` zaten kurulu). |
| **Değiştirilen dosyalar** | **Yeni:** `context/ThemeContext.js`, `app/(main)/rekorlar.js`<br>**Güncellenen:** `constants/theme.js`, `constants/badges.js`, `utils/calculations.js`, `app.json`, `app/_layout.js`, `app/(auth)/_layout.js`, `app/(main)/_layout.js`, `components/UI.js`, `components/HedefGostergesi.js`, `components/RotaHaritasi.js`, `app/(main)/profil.js`, `app/(main)/dashboard.js`, `app/(main)/aktivite.js`, `app/(main)/gecmis.js`, `app/(main)/istatistik.js`, `app/(main)/rozetler.js`, `app/(main)/sensorler.js`, `app/(auth)/giris.js`, `app/(auth)/kayit.js` |
| **Eklenen fonksiyonların görevi** | • `ThemeProvider`, `useTheme`, `setTheme`, `toggleTheme`: Tema durumunu yönetir ve `AsyncStorage`'da saklar.<br>• `enUzunSureliAktivite`: En uzun süreli aktiviteyi bulur.<br>• `enUzunMesafeliAktivite`: En uzun mesafeli aktiviteyi bulur.<br>• `enYuksekGunlukAdim`: Günlük adım toplamlarından en yüksek günü bulur.<br>• `enUzunSeri` (export edildi): En uzun ardışık aktivite günü serisini hesaplar.<br>• `Rekorlar` / `RekorKarti`: 4 rekoru kartlar halinde ekranda gösterir. |
| **Karşılaşılan sorunlar** | • Ekranlarda sabit `COLORS` kullanımı nedeniyle tema dinamik değişmiyordu.<br>• Bazı zeminlerde kullanılan `COLORS.white` koyu temada kontrastı bozuyordu.<br>• `enUzunSeri` dışa aktarılmamıştı ve `app.json` açık temaya kilitliydi. |
| **Uygulanan çözümler** | • Tüm bileşen ve ekranlar `useTheme()` ile dinamik `colors` yapısına geçirildi.<br>• Zemin kullanımları `colors.surface` yapıldı, `onPrimary` ve `chartBike` renkleri eklendi.<br>• `enUzunSeri` yeniden yazılmadan export edildi; `app.json` `"userInterfaceStyle": "automatic"` olarak güncellendi. |
| **Öğrencinin yaptığı değişiklikler** | Gereksinimler ve mimari kurallar belirlendi. |
| **Gerçek cihaz test sonuçları** | Kodda 20 JS dosyasının Babel derlemesi ve hesaplama/seri birim kontrolleri geçti; fiziksel cihaz testleri tamamlandı. |
| **Öğrenilen kavramlar** | React Context API ile tema yönetimi, `AsyncStorage` ile kalıcı veri saklama, Expo SystemUI / StatusBar uyumu, Expo Router gizli rota (`href: null`) ve mevcut fonksiyonları yeniden kullanma. |

## Uygulama Ekran Görüntüleri

| Ana Sayfa & Bildirim | Rozetler | Profil & Koyu Tema | Aktivite Geçmişi |
| :---: | :---: | :---: | :---: |
| <img src="https://github.com/user-attachments/assets/3ef1b245-03b9-4622-bede-e2b5d2aa5e1d" width="200" /> | <img src="https://github.com/user-attachments/assets/529ca558-adfd-487a-9c50-458dae5841c2 " width="200" /> | <img src="https://github.com/user-attachments/assets/955027c2-27d9-4cd9-a368-60b63bcae5f7" width="200" /> | <img src="https://github.com/user-attachments/assets/06e41d10-6b60-44d5-8067-d6734a0bf4df" width="200" />




