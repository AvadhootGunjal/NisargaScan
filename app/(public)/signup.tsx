// import { View, Text, TextInput, Button, Alert } from 'react-native';
// import { useState } from 'react';
// import { router } from 'expo-router';

// import {
//   createUserWithEmailAndPassword,
//   updateProfile,
// } from 'firebase/auth';
// import { auth } from '../firebase';

// export default function Signup() {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   const handleSignup = async () => {
//     if (!name || !email || !password) {
//       Alert.alert('Please fill all fields');
//       return;
//     }

//     if (password.length < 6) {
//       Alert.alert('Password must be at least 6 characters');
//       return;
//     }

//     try {
//       // 🔹 Create account
//       const userCredential = await createUserWithEmailAndPassword(
//         auth,
//         email,
//         password
//       );

//       // 🔹 Save name to Firebase Auth
//       await updateProfile(userCredential.user, {
//         displayName: name,
//       });

//       Alert.alert('Account created successfully!');
//       router.replace('/home');
//     } catch (error: any) {
//       Alert.alert(error.message);
//     }
//   };

//   return (
//     <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
//       <Text style={{ fontSize: 24, marginBottom: 20, textAlign: 'center' }}>
//         Sign Up
//       </Text>

//       {/* 🔹 NAME */}
//       <TextInput
//         placeholder="Full Name"
//         value={name}
//         onChangeText={setName}
//         style={{
//           borderWidth: 1,
//           padding: 10,
//           marginBottom: 15,
//           borderRadius: 5,
//         }}
//       />

//       {/* 🔹 EMAIL */}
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

//       {/* 🔹 PASSWORD */}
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

//       <Button title="Create Account" onPress={handleSignup} />

//       <View style={{ marginTop: 15 }} />

//       <Button
//         title="Already have an account? Login"
//         onPress={() => router.replace('/login')}
//       />
//     </View>
//   );
// }

import { View, Text, TextInput, Button } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import {
  createUserWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../../firebase';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async () => {
    if (!name || !email || !password) {
      alert('Fill all fields');
      return;
    }

    try {
      const userCred = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(userCred.user, {
        displayName: name,
      });

      router.replace('/(app)/home');
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, textAlign: 'center', marginBottom: 20 }}>
        Sign Up
      </Text>

      <TextInput
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, padding: 10, marginBottom: 15 }}
      />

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

      <Button title="Create Account" onPress={handleSignup} />

      <Button
        title="Already have an account?"
        onPress={() => router.push('/(public)/login')}
      />
    </View>
  );
}
