// import { Redirect } from 'expo-router';

// export default function Index() {
//   return <Redirect href="/landing" />;
// }
// import { View, ActivityIndicator } from 'react-native';
// import { useEffect } from 'react';
// import { router } from 'expo-router';
// import { onAuthStateChanged } from 'firebase/auth';
// import { auth } from '../firebase';

// export default function Index() {
//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (user) => {
//       if (user) {
//         router.replace('/home');
//       } else {
//         router.replace('/login');
//       }
//     });

//     return unsubscribe;
//   }, []);

//   return (
//     <View
//       style={{
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//       }}
//     >
//       <ActivityIndicator size="large" />
//     </View>
//   );
// }

// import { useEffect } from 'react';
// import { router } from 'expo-router';
// import { View, ActivityIndicator } from 'react-native';

// export default function Index() {
//   useEffect(() => {
//     router.replace('/home');
//   }, []);

//   return (
//     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//       <ActivityIndicator size="large" />
//     </View>
//   );
// }


// import { View, ActivityIndicator } from 'react-native';

// export default function Index() {
//   return (
//     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//       <ActivityIndicator size="large" />
//     </View>
//   );
// }

import { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import { router } from 'expo-router';

export default function Index() {
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // ✅ User logged in
        router.replace('/home');
      } else {
        // ✅ User not logged in
        router.replace('/landing');
      }
    });

    return unsubscribe;
  }, []);

  // Small loader while checking auth
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" />
    </View>
  );
}

