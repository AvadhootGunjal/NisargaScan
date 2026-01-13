// import {
//   View,
//   Text,
//   StyleSheet,
//   Button,
//   TextInput,
//   Alert,
// } from 'react-native';
// import { useEffect, useState } from 'react';
// import { router } from 'expo-router';
// import { signOut, updateProfile } from 'firebase/auth';
// import { auth } from '../firebase';

// export default function Profile() {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [createdAt, setCreatedAt] = useState('');
//   const [editing, setEditing] = useState(false);

//   useEffect(() => {
//     const user = auth.currentUser;

//     if (!user) {
//       router.replace('/login');
//       return;
//     }

//     setName(user.displayName || '');
//     setEmail(user.email || '');

//     if (user.metadata.creationTime) {
//       setCreatedAt(
//         new Date(user.metadata.creationTime).toLocaleDateString()
//       );
//     }
//   }, []);

//   const saveName = async () => {
//     const user = auth.currentUser;
//     if (!user) return;

//     if (!name.trim()) {
//       Alert.alert('Name cannot be empty');
//       return;
//     }

//     try {
//       await updateProfile(user, { displayName: name });
//       setEditing(false);
//       Alert.alert('Name updated successfully');
//     } catch (error: any) {
//       Alert.alert(error.message);
//     }
//   };

//   const handleLogout = async () => {
//     await signOut(auth);
//     router.replace('/login');
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>My Profile 👤</Text>

//       <View style={styles.card}>
//         <Text style={styles.label}>Name</Text>

//         {editing ? (
//           <TextInput
//             value={name}
//             onChangeText={setName}
//             style={styles.input}
//           />
//         ) : (
//           <Text style={styles.value}>{name}</Text>
//         )}

//         <Button
//           title={editing ? 'Save Name' : 'Edit Name'}
//           onPress={editing ? saveName : () => setEditing(true)}
//         />
//       </View>

//       <View style={styles.card}>
//         <Text style={styles.label}>Email</Text>
//         <Text style={styles.value}>{email}</Text>
//       </View>

//       <View style={styles.card}>
//         <Text style={styles.label}>Account Created On</Text>
//         <Text style={styles.value}>{createdAt}</Text>
//       </View>

//       <View style={{ marginTop: 30 }}>
//         <Button
//           title="Logout"
//           color="#C62828"
//           onPress={handleLogout}
//         />
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: '#F6FFF7',
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     textAlign: 'center',
//   },
//   card: {
//     backgroundColor: '#FFFFFF',
//     padding: 15,
//     borderRadius: 8,
//     marginBottom: 15,
//     elevation: 2,
//   },
//   label: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#555',
//     marginBottom: 6,
//   },
//   value: {
//     fontSize: 16,
//     color: '#000',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#CCC',
//     borderRadius: 6,
//     padding: 8,
//     marginBottom: 8,
//   },
// });

import { View, Text, TextInput, Button } from 'react-native';
import { useState } from 'react';
import { auth } from '../../firebase';
import { updateProfile, signOut } from 'firebase/auth';
import { router } from 'expo-router';

export default function Profile() {
  const user = auth.currentUser!;
  const [name, setName] = useState(user.displayName || '');

  const save = async () => {
    await updateProfile(user, { displayName: name });
    alert('Name updated');
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, padding: 10 }}
      />

      <Text>Email: {user.email}</Text>
      <Text>Created: {user.metadata.creationTime}</Text>

      <Button title="Save" onPress={save} />

      <Button
        title="Logout"
        color="red"
        onPress={async () => {
          await signOut(auth);
          router.replace('/(public)/login');
        }}
      />
    </View>
  );
}
