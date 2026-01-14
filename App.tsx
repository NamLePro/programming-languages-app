import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  ScrollView,
  Image,
  StyleSheet,
  FlatList, // Thêm FlatList
} from 'react-native';

const programmingLanguages = [
  { id: 1, name: 'JavaScript', image: 'https://cdn-icons-png.flaticon.com/512/5968/5968292.png' },
  { id: 2, name: 'Python', image: 'https://cdn-icons-png.flaticon.com/512/5968/5968350.png' },
  { id: 3, name: 'Java', image: 'https://cdn-icons-png.flaticon.com/512/5968/5968282.png' },
  { id: 4, name: 'C++', image: 'https://cdn-icons-png.flaticon.com/512/6132/6132222.png' },
  { id: 5, name: 'Ruby', image: 'https://cdn-icons-png.flaticon.com/512/919/919842.png' },
  { id: 6, name: 'Go', image: 'https://cdn-icons-png.flaticon.com/512/919/919852.png' },
  { id: 7, name: 'TypeScript', image: 'https://cdn-icons-png.flaticon.com/512/5968/5968381.png' },
  { id: 8, name: 'C#', image: 'https://cdn-icons-png.flaticon.com/512/6132/6132221.png' },
];

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Programming Languages</Text>
      </View>

      {/* Horizontal image list - DÙNG FLATLIST */}
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={programmingLanguages}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.imageItem}>
            <Image 
              source={{ uri: item.image }} 
              style={styles.image}
              resizeMode="contain"
            />
            <Text style={styles.imageLabel}>{item.name}</Text>
          </View>
        )}
        contentContainerStyle={styles.imageContainer}
        style={styles.imageScroll}
      />

      {/* Text input */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="What is your favorite programming language from the list above?"
          placeholderTextColor="#999"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingVertical: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  imageScroll: {
    height: 180, // QUAN TRỌNG: Có chiều cao
    marginTop: 10,
  },
  imageContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    alignItems: 'center',
  },
  imageItem: {
    alignItems: 'center',
    marginRight: 25,
    justifyContent: 'center',
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 10,
    backgroundColor: '#f5f5f5',
  },
  imageLabel: {
    marginTop: 8,
    fontSize: 14,
    color: '#555',
    fontWeight: '500',
  },
  inputContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
});