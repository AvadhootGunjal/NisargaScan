import {
  View,
  Text,
  Dimensions,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useEffect, useState } from 'react';
import { LineChart } from 'react-native-chart-kit';

import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { auth, db } from '../../firebase';


type Scale = 'weekly' | 'monthly';

type RawScan = {
  severity: number;
  date: Date;
};

const WINDOW_SIZE = 4;   // weeks visible at a time
const MAX_WEEKS = 8;     // limit history depth

export default function Monitor() {
  const [rawData, setRawData] = useState<RawScan[]>([]);
  const [labels, setLabels] = useState<string[]>([]);
  const [values, setValues] = useState<number[]>([]);
  const [scale, setScale] = useState<Scale>('weekly');
  const [startIndex, setStartIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  /* 🔹 FETCH RAW DATA */
  useEffect(() => {
    const fetchData = async () => {
      const user = auth.currentUser;
      if (!user) return;

      try {
        const q = query(
          collection(db, 'users', user.uid, 'scans'),
          orderBy('timestamp', 'asc')
        );

        const snapshot = await getDocs(q);

        const temp: RawScan[] = [];
        snapshot.forEach((doc) => {
          const d = doc.data();
          temp.push({
            severity: d.severity * 100,
            date: d.timestamp.toDate(),
          });
        });

        setRawData(temp);
      } catch (error: any) {
        alert(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  /* 🔹 PROCESS DATA (WEEKLY / MONTHLY) */
  useEffect(() => {
    if (rawData.length === 0) return;

    const grouped: Record<string, number[]> = {};

    rawData.forEach((item) => {
      let key = '';

      if (scale === 'weekly') {
        const week = Math.ceil(item.date.getDate() / 7);
        key = `Week ${week}`;
      }

      if (scale === 'monthly') {
        key = item.date.toLocaleString('default', {
          month: 'short',
          year: 'numeric',
        });
      }

      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(item.severity);
    });

    let newLabels = Object.keys(grouped);
    let newValues = newLabels.map(
      (k) =>
        grouped[k].reduce((a, b) => a + b, 0) /
        grouped[k].length
    );

    /* 🔹 LIMIT TO LAST 8 WEEKS (IMPORTANT) */
    if (scale === 'weekly' && newLabels.length > MAX_WEEKS) {
      newLabels = newLabels.slice(-MAX_WEEKS);
      newValues = newValues.slice(-MAX_WEEKS);
    }

    setLabels(newLabels);
    setValues(newValues);

    /* 🔹 SHOW LATEST WEEKS BY DEFAULT */
    setStartIndex(
      Math.max(0, newLabels.length - WINDOW_SIZE)
    );
  }, [scale, rawData]);

  /* 🔹 SIMPLE INSIGHT */
  const getInsight = () => {
    if (values.length < 2) {
      return 'Tracking disease progression...';
    }

    const first = values[0];
    const last = values[values.length - 1];

    if (last > first) {
      return 'Disease severity is increasing over time';
    }

    if (last < first) {
      return 'Disease severity is improving over time';
    }

    return 'Disease severity is stable';
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading monitoring data...</Text>
      </View>
    );
  }

  if (values.length === 0) {
    return (
      <View style={styles.center}>
        <Text>No monitoring data available 🌱</Text>
      </View>
    );
  }

  const visibleLabels =
    scale === 'weekly'
      ? labels.slice(startIndex, startIndex + WINDOW_SIZE)
      : labels;

  const visibleValues =
    scale === 'weekly'
      ? values.slice(startIndex, startIndex + WINDOW_SIZE)
      : values;

  const latest = visibleValues[visibleValues.length - 1];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Disease Progress Over Time 🌿</Text>

      {/* 🔹 CURRENT CONDITION */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Current Condition</Text>
        <Text style={styles.summaryValue}>
          {latest.toFixed(1)}%
        </Text>
      </View>

      {/* 🔹 SCALE TOGGLE */}
      <View style={styles.scaleRow}>
        <Text
          style={[
            styles.scaleBtn,
            scale === 'weekly' && styles.scaleActive,
          ]}
          onPress={() => setScale('weekly')}
        >
          WEEKLY
        </Text>

        <Text
          style={[
            styles.scaleBtn,
            scale === 'monthly' && styles.scaleActive,
          ]}
          onPress={() => setScale('monthly')}
        >
          MONTHLY
        </Text>
      </View>

      {/* 🔹 WEEK NAVIGATION */}
      {scale === 'weekly' && (
        <View style={styles.weekNav}>
          <Text
            style={styles.navBtn}
            onPress={() =>
              setStartIndex(Math.max(0, startIndex - WINDOW_SIZE))
            }
          >
            ◀ Previous
          </Text>

          <Text
            style={styles.navBtn}
            onPress={() =>
              setStartIndex(
                Math.min(
                  labels.length - WINDOW_SIZE,
                  startIndex + WINDOW_SIZE
                )
              )
            }
          >
            Next ▶
          </Text>
        </View>
      )}

      {/* 🔹 INSIGHT */}
      <Text style={styles.insightText}>{getInsight()}</Text>

      {/* 🔹 GRAPH */}
      <LineChart
        data={{
          labels: visibleLabels,
          datasets: [{ data: visibleValues }],
        }}
        width={Dimensions.get('window').width - 20}
        height={240}
        yAxisSuffix="%"
        chartConfig={{
          backgroundGradientFrom: '#E8F5E9',
          backgroundGradientTo: '#E8F5E9',
          decimalPlaces: 1,
          color: () => '#2E7D32',
          labelColor: () => '#000',
          propsForDots: {
            r: '5',
            strokeWidth: '2',
            stroke: '#1B5E20',
          },
        }}
        style={styles.chart}
      />

      {/* 🔹 LEGEND */}
      <View style={styles.legend}>
        <Text>🟢 Mild (0–30%)</Text>
        <Text>🟡 Moderate (30–60%)</Text>
        <Text>🔴 Severe (60–100%)</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#F6FFF7',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  summaryValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  scaleRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 8,
  },
  scaleBtn: {
    paddingVertical: 6,
    paddingHorizontal: 18,
    borderRadius: 20,
    backgroundColor: '#E0E0E0',
    fontSize: 12,
  },
  scaleActive: {
    backgroundColor: '#2E7D32',
    color: '#FFFFFF',
  },
  weekNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
    paddingHorizontal: 10,
  },
  navBtn: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: '600',
  },
  insightText: {
    textAlign: 'center',
    marginBottom: 10,
    fontSize: 14,
  },
  chart: {
    borderRadius: 10,
    marginVertical: 10,
  },
  legend: {
    alignItems: 'center',
    marginTop: 5,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
