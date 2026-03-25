import * as React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function App() {
  const [display, setDisplay] = React.useState('');

  const handlePress = (value) => {
    setDisplay(display + value);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.display}>{display || '0'}</Text>

      {[
        ['C', '/', '*', '-'],
        ['7', '8', '9', '+'],
        ['4', '5', '6', '='],
        ['1', '2', '3', '0'],
      ].map((row, i) => (
        <View key={i} style={styles.row}>
          {row.map((item) => (
            <TouchableOpacity
              key={item}
              style={styles.button}
              onPress={() => handlePress(item)}
            >
              <Text style={styles.buttonText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'flex-end',
    padding: 20,
  },
  display: {
    color: '#fff',
    fontSize: 60,
    textAlign: 'right',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  button: {
    flex: 1,
    backgroundColor: '#1f1f1f',
    margin: 5,
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 24,
  },
});