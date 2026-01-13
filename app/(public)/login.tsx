// import { View, Text, TextInput, Button } from 'react-native';
// import { useEffect, useState } from 'react';
// import { router } from 'expo-router';

// import * as WebBrowser from 'expo-web-browser';
// import * as Google from 'expo-auth-session/providers/google';

// import {
//   signInWithEmailAndPassword,
//   GoogleAuthProvider,
//   signInWithCredential,
// } from 'firebase/auth';

// import { auth } from '../firebase';

// WebBrowser.maybeCompleteAuthSession();

// export default function Login() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   // 🔹 Google Auth request (IMPORTANT)
//   const [request, response, promptAsync] = Google.useAuthRequest({
//     clientId: '768727799642-99lpjdfumvih3p7iupvnbfdj0nsk22vt.apps.googleusercontent.com',
//     responseType: 'id_token',
//   });

//   // 🔹 Handle Google login response
//   useEffect(() => {
//     if (response?.type === 'success') {
//       const { id_token } = response.params;

//       const credential = GoogleAuthProvider.credential(id_token);
//       signInWithCredential(auth, credential)
//         .then(() => {
//           router.replace('/home');
//         })
//         .catch((error) => {
//           alert(error.message);
//         });
//     }
//   }, [response]);

//   // 🔹 Email / Password login
//   const handleLogin = async () => {
//     if (!email || !password) {
//       alert('Please enter email and password');
//       return;
//     }

//     try {
//       await signInWithEmailAndPassword(auth, email, password);
//     //   router.replace('/home');
//     router.replace('/(app)/home');
//     } catch (error: any) {
//       alert(error.message);
//     }
//   };

//   return (
//     <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
//       <Text style={{ fontSize: 24, marginBottom: 20, textAlign: 'center' }}>
//         Login
//       </Text>

//       <TextInput
//         placeholder="Email"
//         value={email}
//         onChangeText={setEmail}
//         autoCapitalize="none"
//         style={{
//           borderWidth: 1,
//           padding: 10,
//           marginBottom: 15,
//           borderRadius: 5,
//         }}
//       />

//       <TextInput
//         placeholder="Password"
//         value={password}
//         onChangeText={setPassword}
//         secureTextEntry
//         style={{
//           borderWidth: 1,
//           padding: 10,
//           marginBottom: 20,
//           borderRadius: 5,
//         }}
//       />

//       <Button title="Login" onPress={handleLogin} />

//       <View style={{ marginTop: 15 }} />

// <Button
//   title="New user? Sign up"
//   onPress={() => 
// //   router.push('/signup')
// router.push('/(public)/signup')

//   }
// />


//       <View style={{ marginVertical: 15 }} />

//       <Button
//         title="Sign in with Google"
//         disabled={!request}
//         onPress={() => promptAsync()}
//       />
//     </View>
//   );
// }


import { View, Text, TextInput, Button } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace('/(app)/home');
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, textAlign: 'center', marginBottom: 20 }}>
        Login
      </Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={{ borderWidth: 1, padding: 10, marginBottom: 15 }}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />

      <Button title="Login" onPress={handleLogin} />

      <Button
        title="Create new account"
        onPress={() => router.push('/(public)/signup')}
      />
    </View>
  );
}
