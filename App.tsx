import { createUserWithEmailAndPassword, User } from 'firebase/auth';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { auth } from './firebaseConfig';

export default function App() {

  const [user, setUser] = useState<User>();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const doLogin = async () => {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    setUser(user)
  } 

  return (
    <View style={styles.container}>
      { !user ? (
        <>
          <TextInput placeholder='Email' onChangeText={setEmail}/>
          <TextInput placeholder='Password' onChangeText={setPassword}/>
          <Button title='Login' onPress={doLogin}></Button>
        </>
        ) : (
          <Text>User ID: {user.uid}</Text>
        )
      
      
      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
