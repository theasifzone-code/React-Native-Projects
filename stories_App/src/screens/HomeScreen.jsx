import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { stories } from '../data/stories';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Stories</Text>

      <FlatList
        data={stories}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Story', { story: item })}
          >
            <Text style={styles.title}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f5f7fa',
    padding: 20,
  },

  header: { 
    fontSize: 28, 
    fontWeight: '700',
    color: '#333',
    marginBottom: 25,
    letterSpacing: 1,
    textAlign:"center"
  },

  card: { 
    padding: 18, 
    backgroundColor: '#c2ca55ff',
    marginBottom: 12, 
    borderRadius: 14,
    elevation: 3,            // Android shadow
    shadowColor: '#000',     // iOS shadow
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  title: { 
    fontSize: 20, 
    fontWeight: '600',
    color: '#333',
    letterSpacing: 0.5,
  },
});
