import { StyleSheet, Text, View } from 'react-native';

export default function TimeScreen() {
  const now = new Date();
  
  // Форматируем дату в вид ДД_ММ_ГГГГ
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  const dateStr = `${day}_${month}_${year}`;

  // Форматируем время ЧЧ:ММ:СС
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const timeStr = `${hours}:${minutes}:${seconds}`;

  return (
    <View style={styles.container}>
      <Text style={styles.timeText}>{timeStr}</Text>
      <Text style={styles.dateText}>{dateStr}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeText: {
    color: '#fff',
    fontSize: 48,
    fontWeight: 'bold',
  },
  dateText: {
    color: '#fff',
    fontSize: 24,
    marginTop: 10,
  },
});