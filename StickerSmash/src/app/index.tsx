 import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Button, StyleSheet, View } from 'react-native';
   
   export default function Index() {
     const [image, setImage] = useState<string | null>(null);
   
     const pickImageAsync = async () => {
       let result = await ImagePicker.launchImageLibraryAsync({
         allowsEditing: true,
         quality: 1,
       });
   
       if (!result.canceled) {
         setImage(result.assets[0].uri);
       } else {
         alert('You did not select any image.');
       }
     };
   
     return (
       <View style={styles.container}>
         {image ? (
           <Image source={{ uri: image }} style={styles.image} />
         ) : (
           <View style={styles.placeholder} />
         )}
         <Button title="Choose a photo" onPress={pickImageAsync} />
       </View>
     );
   }
   
   const styles = StyleSheet.create({
     container: {
       flex: 1,
       backgroundColor: '#25292e',
       alignItems: 'center',
       justifyContent: 'center',
     },
     image: {
       width: 300,
       height: 300,
     },
     placeholder: {
       width: 300,
       height: 300,
       backgroundColor: '#555',
     },
   });