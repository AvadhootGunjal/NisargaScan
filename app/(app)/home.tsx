// import { View, Text, Button } from 'react-native';
// import { router } from 'expo-router';

// export default function Index() {
//   return (
//     <View
//       style={{
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         padding: 20,
//       }}
//     >

//       <Text style={{ fontSize: 26, marginBottom: 20 }}>
//         NisargaScan 🌱
//       </Text>

//       <Button
//         title="Scan Plant Leaf"
//         onPress={() => router.push('/upload')}
//       />

//       <Button
//         title="View Scan History"
//         onPress={() => router.push('/history')}
//       />

//       <Button
//        title="Monitor Disease"
//        onPress={() => router.push('/monitor')}
//       />

//        <Button
//   title="My Profile"
//   onPress={() => router.push('/profile')}
// />
//     </View>
    
//   );
// }

import { View, Text, Button } from 'react-native';
import { router } from 'expo-router';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase';

export default function Home() {
  const logout = async () => {
    await signOut(auth);
    router.replace('/(public)/login');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, textAlign: 'center', marginBottom: 20 }}>
        Welcome to NisargaScan 🌱
      </Text>

      <Button title="Scan Leaf" onPress={() => router.push('/(app)/upload')} />
      <Button title="History" onPress={() => router.push('/(app)/history')} />
      <Button title="Monitor" onPress={() => router.push('/(app)/monitor')} />
      <Button title="Profile" onPress={() => router.push('/(app)/profile')} />
      <Button title="Logout" color="red" onPress={logout} />
    </View>
  );
}
