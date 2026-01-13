import { View, Text, StyleSheet, Button } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../../firebase';


export default function Result() {
  const params = useLocalSearchParams();

  const result = JSON.parse(params.data as string);
  const fromHistory = params.fromHistory === 'true';

  const saveScan = async () => {
    const user = auth.currentUser;

    if (!user) {
      alert('User not logged in');
      return;
    }

    try {
      await addDoc(
        collection(db, 'users', user.uid, 'scans'),
        {
          disease: result.disease,
          severity: result.severity,
          recommendation: result.recommendation,
          imageUri: result.imageUri ?? '',
          timestamp: serverTimestamp(),
        }
      );

      alert('Scan saved successfully!');
      router.replace('/history');
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Prediction Result 🌿</Text>

      <View style={styles.card}>
        <Text style={styles.label}>🦠 Disease</Text>
        <Text style={styles.value}>{result.disease}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>📊 Severity</Text>
        <Text style={styles.value}>
          {(result.severity * 100).toFixed(1)} %
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>💊 Recommendation</Text>
        <Text style={styles.value}>{result.recommendation}</Text>
      </View>

      {/* ✅ SAVE BUTTON ONLY FOR NEW SCANS */}
      {!fromHistory && (
        <View style={{ marginTop: 20 }}>
          <Button title="Save Scan" onPress={saveScan} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5FFF6',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  value: {
    fontSize: 16,
    color: '#333',
  },
});
