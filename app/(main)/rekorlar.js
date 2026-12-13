import { StyleSheet, View } from "react-native";

import { useRouter } from "expo-router";

import { Ionicons } from "@expo/vector-icons";

import { enUzunSeri } from "../../constants/badges";

import { useTheme } from "../../context/ThemeContext";

import { useActivities } from "../../hooks/useFitTrack";

import {
  enUzunMesafeliAktivite,
  enUzunSureliAktivite,
  enYuksekGunlukAdim,
  sayiFormatla,
  sureFormatla,
} from "../../utils/calculations";

import {
  Baslik,
  Buton,
  Kart,
  Sayfa,
  Yazi,
  Yukleniyor,
} from "../../components/UI";

function RekorKarti({ icon, title, value, detail, color, accentColor }) {
  return (
    <Kart style={{ backgroundColor: color }}>
      <View style={styles.header}>
        <Ionicons name={icon} size={26} color={accentColor} />
        <Yazi bold style={{ flex: 1, fontSize: 16 }}>
          {title}
        </Yazi>
      </View>

      <Yazi bold style={{ fontSize: 30 }}>
        {value}
      </Yazi>

      <Yazi>{detail}</Yazi>
    </Kart>
  );
}

export default function Rekorlar() {
  const router = useRouter();
  const { colors } = useTheme();
  const { data: activities, loading, error } = useActivities();

  if (loading) return <Yukleniyor />;

  const longestDuration = enUzunSureliAktivite(activities);
  const longestDistance = enUzunMesafeliAktivite(activities);
  const highestDailySteps = enYuksekGunlukAdim(activities);
  const longestStreak = enUzunSeri(activities);

  const records = [
    {
      key: "duration",
      icon: "time-outline",
      title: "En uzun süreli aktivite",
      value: longestDuration
        ? sureFormatla(longestDuration.duration)
        : "00:00:00",
      detail: longestDuration
        ? `${longestDuration.type} · ${longestDuration.date || "Tarih belirtilmedi"}`
        : "Henüz süreli aktivite kaydı yok.",
      color: colors.lavender,
      accentColor: colors.primary,
    },
    {
      key: "distance",
      icon: "navigate-outline",
      title: "En uzun mesafe",
      value: longestDistance
        ? `${Number(longestDistance.distance).toFixed(2)} km`
        : "0.00 km",
      detail: longestDistance
        ? `${longestDistance.type} · ${longestDistance.date || "Tarih belirtilmedi"}`
        : "Henüz mesafe kaydı yok.",
      color: colors.blue,
      accentColor: colors.secondary,
    },
    {
      key: "steps",
      icon: "footsteps-outline",
      title: "En yüksek günlük adım sayısı",
      value: highestDailySteps
        ? `${sayiFormatla(highestDailySteps.steps)} adım`
        : "0 adım",
      detail: highestDailySteps
        ? `Tarih: ${highestDailySteps.date}`
        : "Henüz günlük adım kaydı yok.",
      color: colors.rose,
      accentColor: colors.accent,
    },
    {
      key: "streak",
      icon: "flame-outline",
      title: "En uzun aktivite serisi",
      value: `${longestStreak} gün`,
      detail:
        longestStreak > 0
          ? "Üst üste aktivite kaydedilen en uzun gün serisi."
          : "İlk aktiviteni kaydederek serini başlatabilirsin.",
      color: colors.peach,
      accentColor: colors.accent,
    },
  ];

  return (
    <Sayfa>
      <Baslik>Kişisel rekorlarım</Baslik>

      <Yazi>Tüm zamanlardaki en iyi performansların.</Yazi>

      {error && (
        <Yazi style={{ color: colors.danger }}>Rekor verileri yüklenemedi.</Yazi>
      )}

      {records.map((item) => (
        <RekorKarti
          key={item.key}
          icon={item.icon}
          title={item.title}
          value={item.value}
          detail={item.detail}
          color={item.color}
          accentColor={item.accentColor}
        />
      ))}

      {activities.length === 0 && (
        <Buton
          baslik="+ İlk Aktiviteyi Başlat"
          onPress={() => router.navigate("/aktivite")}
        />
      )}

      <Buton
        baslik="Ayrıntılı İstatistikler"
        renk={colors.lavender}
        metinRengi={colors.text}
        onPress={() => router.navigate("/istatistik")}
      />
    </Sayfa>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
});
