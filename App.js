import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Keyboard,
  ScrollView,
  Platform,
  Dimensions,
} from 'react-native';
import Task from './Components/task';

const { width, height } = Dimensions.get('window');

export default function App() {
  const [task, setTask] = useState('');
  const [taskItems, setTaskItems] = useState([]);

  const handleAddTask = () => {
    if (!task.trim()) return;
    Keyboard.dismiss();
    setTaskItems([...taskItems, task]);
    setTask('');
  };

  const completeTask = (index) => {
    let itemsCopy = [...taskItems];
    itemsCopy.splice(index, 1);
    setTaskItems(itemsCopy);
  };

  const renderGrid = () => {
    const gridLines = [];
    const spacing = 40;
    const horizontalLines = Math.ceil(height / spacing);
    const verticalLines = Math.ceil(width / spacing);

    for (let i = 1; i < horizontalLines; i++) {
      gridLines.push(
        <View
          key={`h-${i}`}
          style={[styles.gridLine, { top: i * spacing, width }]}
        />
      );
    }

    for (let j = 1; j < verticalLines; j++) {
      gridLines.push(
        <View
          key={`v-${j}`}
          style={[styles.gridLineVertical, { left: j * spacing, height }]}
        />
      );
    }

    return gridLines;
  };

  return (
    <View style={styles.container}>
      <View style={styles.gridContainer}>{renderGrid()}</View>

      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.tasksWrapper}>
          <Text style={styles.sectionTitle}>Today's Tasks</Text>
          <View style={styles.items}>
            {taskItems.map((item, index) => (
              <Task
                key={index}
                text={item}
                onComplete={() => completeTask(index)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.writeTaskWrapper}
      >
        <TextInput
          style={styles.input}
          placeholder="Write a task"
          value={task}
          onChangeText={(text) => setTask(text)}
          placeholderTextColor="#999"
        />
        <TouchableOpacity onPress={handleAddTask}>
          <View style={styles.addWrapper}>
            <Text style={styles.addText}>+</Text>
          </View>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E8EAED' },
  gridContainer: { position: 'absolute', width: '100%', height: '100%', zIndex: 0 },
  gridLine: { position: 'absolute', height: 1, backgroundColor: 'rgba(0,0,0,0.05)' },
  gridLineVertical: { position: 'absolute', width: 1, backgroundColor: 'rgba(0,0,0,0.05)' },
  tasksWrapper: { paddingTop: 80, paddingHorizontal: 20, zIndex: 1 },
  sectionTitle: { fontSize: 26, fontWeight: 'bold', color: '#333' },
  items: { marginTop: 30 },
  writeTaskWrapper: {
    position: 'absolute',
    bottom: 60,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 20,
    zIndex: 1,
  },
  input: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: '#FFF',
    borderRadius: 60,
    borderColor: '#C0C0C0',
    borderWidth: 1,
    width: '70%',
    fontSize: 16,
    color: '#333',
  },
  addWrapper: {
    width: 70,
    height: 70,
    backgroundColor: '#FFF',
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#C0C0C0',
    borderWidth: 1,
  },
  addText: { fontSize: 28, color: '#333' },
});
