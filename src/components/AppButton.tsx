import React from 'react';
import { StyleSheet, Text, Pressable } from 'react-native';

type AppButtonProps = {
  title: string;
  onPress: () => void;
  color?: string; // Optionnel : bleu par défaut
};

export function AppButton({ title, onPress, color = '#007BFF' }: AppButtonProps) {
  return (
    <Pressable
      style={[styles.button, { backgroundColor: color }]}
      onPress={onPress}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  text: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});