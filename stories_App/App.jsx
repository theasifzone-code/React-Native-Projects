import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import StoryScreen from './src/screens/StoryScreen';
import { Image, Text, View, StyleSheet } from 'react-native';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            headerTitle: '',
            headerStyle: styles.header,
            headerLeft: () => (
              <View style={styles.leftContainer}>
                <Text style={styles.headerName}>Asif</Text>
              </View>
            ),
            headerRight: () => (
              <View style={styles.rightContainer}>
                <Image
                  source={require('./src/assets/logo.png')}
                  style={styles.logo}
                />
              </View>
            ),
          }}
        />

        <Stack.Screen name="Story"  component={StoryScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#f7f7f7',
    elevation: 4,
    shadowOpacity: 0.2,
    height: 80,
  },
  leftContainer: {
    marginLeft: 15,
  },
  rightContainer: {
    marginRight: 15,
  },
  headerName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
    letterSpacing: 1,
  },
  logo: {
    width: 45,
    height: 45,
    borderRadius: 10,
    resizeMode: 'cover',
  },
});
