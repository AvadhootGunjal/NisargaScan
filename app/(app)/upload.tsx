// import { View, Text, Button, Image } from 'react-native';
// import { useState } from 'react';
// import * as ImagePicker from 'expo-image-picker';
// import { router } from 'expo-router';

// export default function Upload() {
//   const [imageUri, setImageUri] = useState<string | null>(null);

//   const pickFromGallery = async () => {
//     const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
//     if (!permission.granted) {
//       alert('Gallery permission required');
//       return;
//     }

//     const result = await ImagePicker.launchImageLibraryAsync({
//       allowsEditing: true,
//       quality: 1,
//     });

//     if (!result.canceled) {
//       setImageUri(result.assets[0].uri);
//     }
//   };

//   const captureFromCamera = async () => {
//     const permission = await ImagePicker.requestCameraPermissionsAsync();
//     if (!permission.granted) {
//       alert('Camera permission required');
//       return;
//     }

//     const result = await ImagePicker.launchCameraAsync({
//       allowsEditing: true,
//       quality: 1,
//     });

//     if (!result.canceled) {
//       setImageUri(result.assets[0].uri);
//     }
//   };

//   // ✅ THIS FUNCTION WAS MISSING / OUT OF SCOPE
//   const analyzeLeaf = async () => {
//     if (!imageUri) return;

//     const formData = new FormData();
//     formData.append('file', {
//       uri: imageUri,
//       name: 'leaf.jpg',
//       type: 'image/jpeg',
//     } as any);

//     try {
//       const response = await fetch('http://YOUR_IP:5000/predict', {
//         method: 'POST',
//         body: formData,
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       });

//       const data = await response.json();

//       router.push({
//         pathname: '/result',
//         params: { data: JSON.stringify(data) },
//       });
//     } catch (error) {
//       alert('Failed to analyze image');
//     }
//   };

//   return (
//     <View style={{ padding: 20 }}>
//       <Text style={{ fontSize: 18, marginBottom: 10 }}>
//         Upload Leaf Image
//       </Text>

//       <Button title="Choose from Gallery" onPress={pickFromGallery} />
//       <View style={{ marginVertical: 10 }} />
//       <Button title="Capture Using Camera" onPress={captureFromCamera} />

//       {imageUri && (
//         <>
//           <Image
//             source={{ uri: imageUri }}
//             style={{ width: 220, height: 220, marginTop: 20 }}
//           />

//           <View style={{ marginTop: 20 }}>
//             <Button title="Analyze Leaf" onPress={analyzeLeaf} />
//           </View>
//         </>
//       )}
//     </View>
//   );
// }


import { View, Text, Button, Image } from 'react-native';
import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';

export default function Upload() {
  const [imageUri, setImageUri] = useState<string | null>(null);

  // 📂 Pick image from gallery
  const pickFromGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert('Gallery permission is required');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  // 📸 Capture image using camera
  const captureFromCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      alert('Camera permission is required');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  // 🧠 Analyze leaf (MOCK LOGIC – no backend yet)
  const analyzeLeaf = async () => {
  if (!imageUri) return;

  // 🔹 Mock analysis response (FULL DATA)
  const mockResult = {
    disease: 'Leaf Blight',
    severity: 3,              // numeric severity (good for graph)
    confidence: 92,           // percentage
    recommendation:
      'Remove infected leaves and apply a suitable fungicide',
    imageUri: imageUri,       // 🔥 IMPORTANT
  };

  router.push({
    pathname: '/result',
    params: { data: JSON.stringify(mockResult) },
  });
};


  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 15 }}>
        Upload Leaf Image
      </Text>

      <Button title="Choose from Gallery" onPress={pickFromGallery} />
      <View style={{ marginVertical: 10 }} />
      <Button title="Capture Using Camera" onPress={captureFromCamera} />

      {imageUri && (
        <>
          <Image
            source={{ uri: imageUri }}
            style={{
              width: 220,
              height: 220,
              marginTop: 20,
              borderRadius: 8,
            }}
          />

          <View style={{ marginTop: 20 }}>
            <Button title="Analyze Leaf" onPress={analyzeLeaf} />
          </View>
        </>
      )}
    </View>
  );
}
