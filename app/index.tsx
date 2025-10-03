import { Image } from 'expo-image';
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

import { SolverController } from '../controllers/SolverController';
import { SolverModel, SolverState } from '../models/SolverModel';

const solverModel = new SolverModel();
const solverController = new SolverController(solverModel);

export default function HomeScreen() {

  const [solver_state, set_solver_sate] = useState<SolverState>(solverController.get_solver_state())

  const [a_input, set_a_input] = useState("");
  const [b_input, set_b_input] = useState("");
  const [c_input, set_c_input] = useState("");

  useEffect(() => {
    const handleStateUpdate = (state: SolverState) => {
      set_solver_sate(state);
    };

    solverController.subscribeToSolverState(handleStateUpdate);
    
    return () => {
      solverController.unsubscribeFromSolverState(handleStateUpdate);
    };
  }, []);

  const handlePress = () => {
    const result = solverController.validate_and_calculate(a_input, b_input, c_input);
    
    if (!result.success) {
      Alert.alert("Error", result.error);
      return;
    }
    
    Alert.alert("Calculation completed!");
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/math-icons.png')}
          style={styles.mathLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Quadratic Equation</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <Image
          source={require('@/assets/images/equation-icon.png')}
          style={styles.equationImg}
        />
      </ThemedView>
      <ThemedView style={styles.inputContainer}>
        <ThemedText style={styles.inputLabel}>
          a: 
        </ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Write the quadratic term's coeficient..."
          value={a_input}
          onChangeText={text => {
            const regex = /^-?\d*\.?\d*$/;
            if (regex.test(text)) {
              set_a_input(text);
            }
          }}
        >
        </TextInput>
      </ThemedView>
      <ThemedView style={styles.inputContainer}>
        <ThemedText style={styles.inputLabel}>
          b: 
        </ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Write the linear term's coeficient..."
          value={b_input}
          onChangeText={text => {
            const regex = /^-?\d*\.?\d*$/;
            if (regex.test(text)) {
              set_b_input(text);
            }
          }}
        >
        </TextInput>
      </ThemedView>
      <ThemedView style={styles.inputContainer}>
        <ThemedText style={styles.inputLabel}>
          c: 
        </ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Write the constant term's coeficient..."
          value={c_input}
          onChangeText={text => {
            const regex = /^-?\d*\.?\d*$/;
            if (regex.test(text)) {
              set_c_input(text);
            }
          }}
        >
        </TextInput>
      </ThemedView>
      <ThemedView style={styles.submitContainer}>
        <TouchableOpacity style={styles.submit_button} onPress={() => handlePress()}>
          <ThemedText style={styles.submit_button_text}>Submit</ThemedText>
        </TouchableOpacity>
      </ThemedView>
      <ThemedView style={styles.answerContainer}>
        <ThemedView style={styles.rootContainer}>
          <ThemedText style={styles.root_title_text}>Root 1</ThemedText>
          <ThemedText>{solver_state.root_1 || "--"}</ThemedText>
        </ThemedView>
        <ThemedView style={styles.rootContainer}>
          <ThemedText style={styles.root_title_text}>Root 2</ThemedText>
          <ThemedText>{solver_state.root_2 || "--"}</ThemedText>
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    fontSize: 14,
    fontWeight: '700',
    height: 50,
    width: '90%',
    color: "#ccc",
  },
  inputLabel: {
    fontSize: 24,
  },
  mathLogo: {
    height: 178,
    width: '100%',
    bottom: 10,
    left: 0,
    position: 'absolute',
  },
  equationImg: {
    height: 50,
    width: '100%',
  },
  submitContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  submit_button: {
    backgroundColor: "#ccc",
    padding: 8,
    width: '50%',
    borderRadius: 8,
    alignItems: "center",
  },
  submit_button_text: {
    color: "black",
    fontSize: 16,
    fontWeight: "bold",
  },
  answerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 100,
  },
  rootContainer:{
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    gap: 10,
  },
  root_title_text: {
    fontSize: 16,
    fontWeight: "bold",
  }

});
