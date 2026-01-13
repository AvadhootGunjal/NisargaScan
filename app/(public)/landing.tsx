// import { View, Text, Button } from 'react-native';
// import { router } from 'expo-router';

// export default function Landing() {
//   return (
//     <View
//       style={{
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         padding: 20,
//       }}
//     >
//       <Text style={{ fontSize: 28, fontWeight: 'bold', marginBottom: 10 }}>
//         NisargaScan 🌱
//       </Text>

//       <Text style={{ textAlign: 'center', marginBottom: 30 }}>
//         AI-powered Plant Disease Detection and Monitoring
//       </Text>

//       <Button title="Get Started" onPress={() => router.push('/login')} />
//     </View>
//   );
// }

import { View, Text, Button } from 'react-native';
import { router } from 'expo-router';

export default function Landing() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
      }}
    >
      <Text style={{ fontSize: 28, fontWeight: 'bold', marginBottom: 10 }}>
        NisargaScan 🌱
      </Text>

      <Text style={{ textAlign: 'center', marginBottom: 30 }}>
        AI-based Plant Disease Detection & Monitoring
      </Text>

      <Button
        title="Login"
        onPress={() => router.push('/(public)/login')}
      />

      <Button
        title="Create Account"
        onPress={() => router.push('/(public)/signup')}
      />
    </View>
  );
}
