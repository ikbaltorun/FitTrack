import { useTheme } from "../context/ThemeContext";
import { Kart, Yazi } from "./UI";

export default function RotaHaritasi({ route = [] }) {
  const { colors } = useTheme();

  if (!route.length) {
    return (
      <Kart
        style={{
          backgroundColor: colors.blue,
        }}
      >
        <Yazi bold>GPS rotası</Yazi>
        <Yazi>
          Henüz geçerli konum verisi alınmadı. Açık alanda tekrar deneyiniz.
        </Yazi>
      </Kart>
    );
  }

  const first = route[0];
  const last = route[route.length - 1];

  return (
    <Kart
      style={{
        backgroundColor: colors.blue,
      }}
    >
      <Yazi bold>GPS rotası (Web görünümü)</Yazi>
      <Yazi>
        Harita önizlemesi mobil cihazlarda görüntülenir. Kaydedilen konum
        noktası: {route.length}
      </Yazi>
      <Yazi style={{ fontSize: 13 }}>
        Başlangıç: {first.latitude.toFixed(5)}, {first.longitude.toFixed(5)}
      </Yazi>
      {route.length > 1 && (
        <Yazi style={{ fontSize: 13 }}>
          Bitiş: {last.latitude.toFixed(5)}, {last.longitude.toFixed(5)}
        </Yazi>
      )}
    </Kart>
  );
}
