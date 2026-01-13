// import { Stack } from 'expo-router';
// import { onAuthStateChanged } from 'firebase/auth';
// import { auth } from '../firebase';
// import { useEffect, useState } from 'react';
// import { View, ActivityIndicator } from 'react-native';

// export default function RootLayout() {
//   const [user, setUser] = useState<any>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, (u) => {
//       setUser(u);
//       setLoading(false);
//     });
//     return unsub;
//   }, []);

//   if (loading) {
//     return (
//       <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//         <ActivityIndicator size="large" />
//       </View>
//     );
//   }

//   return (
//     <Stack screenOptions={{ headerShown: false }}>
//       {!user && <Stack.Screen name="(public)" />}
//       {user && <Stack.Screen name="(app)" />}
//     </Stack>
//   );
// }

import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(public)" />
      <Stack.Screen name="(app)" />
    </Stack>
  );
}
