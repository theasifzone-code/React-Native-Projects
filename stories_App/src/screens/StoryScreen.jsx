import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function StoryScreen({ route }) {
  const { story } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.title}>{story.title}</Text>
      <Text style={styles.content}>{story.content}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f5f7fa', // soft light background
  },
  title: { 
    fontSize: 26, 
    fontWeight: '700', 
    color: '#333', 
    marginBottom: 15,
    letterSpacing: 0.5,
    textAlign:'center'
  },
  content: { 
    fontSize: 18, 
    lineHeight: 28, // better readability
    color: '#555', 
    textAlign: 'justify', // clean reading experience
  },
});
