import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Pressable,
  Alert,
} from 'react-native';
import { useEffect, useState } from 'react';
import { router } from 'expo-router';

import {
  collection,
  getDocs,
  orderBy,
  query,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { auth, db } from '../../firebase';


type Scan = {
  id: string;
  disease: string;
  severity: number;
  recommendation: string;
  timestamp: any;
};

export default function History() {
  const [history, setHistory] = useState<Scan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      const user = auth.currentUser;

      if (!user) {
        router.replace('/login');
        return;
      }

      try {
        const q = query(
          collection(db, 'users', user.uid, 'scans'),
          orderBy('timestamp', 'desc')
        );

        const snapshot = await getDocs(q);

        const data: Scan[] = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...(docSnap.data() as Omit<Scan, 'id'>),
        }));

        setHistory(data);
      } catch (error: any) {
        alert(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  /* 🔹 DELETE HANDLER */
  const confirmDelete = (scanId: string) => {
    Alert.alert(
      'Delete Scan',
      'Are you sure you want to delete this scan?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteScan(scanId),
        },
      ]
    );
  };

  const deleteScan = async (scanId: string) => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      await deleteDoc(
        doc(db, 'users', user.uid, 'scans', scanId)
      );

      setHistory((prev) =>
        prev.filter((item) => item.id !== scanId)
      );
    } catch (error: any) {
      alert(error.message);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading scan history...</Text>
      </View>
    );
  }

  if (history.length === 0) {
    return (
      <View style={styles.center}>
        <Text>No scans found 🌱</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scan History 📜</Text>

      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.disease}>{item.disease}</Text>

            <Text>
              Severity: {(item.severity * 100).toFixed(1)}%
            </Text>

            <Text style={styles.date}>
              {item.timestamp?.toDate
                ? item.timestamp.toDate().toLocaleString()
                : ''}
            </Text>

            {/* 🔹 ACTION BUTTONS */}
            <View style={styles.actionRow}>
              <Pressable
                style={styles.viewBtn}
                onPress={() =>
                  router.push({
                    pathname: '/result',
                    params: {
                      data: JSON.stringify({
                        disease: item.disease,
                        severity: item.severity,
                        recommendation: item.recommendation,
                      }),
                      fromHistory: 'true',
                    },
                  })
                }
              >
                <Text style={styles.btnText}>View Details</Text>
              </Pressable>

              <Pressable
                style={styles.deleteBtn}
                onPress={() => confirmDelete(item.id)}
              >
                <Text style={styles.btnText}>Delete</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F6FFF7',
  },
  title: {
    fontSize: 24,
    marginBottom: 15,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 2,
  },
  disease: {
    fontSize: 18,
    fontWeight: '600',
  },
  date: {
    marginTop: 5,
    fontSize: 12,
    color: '#555',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  viewBtn: {
    backgroundColor: '#2E7D32',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  deleteBtn: {
    backgroundColor: '#C62828',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
