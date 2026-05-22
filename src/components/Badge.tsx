import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type BadgeProps = {
  text: string;
  isPrimary?: boolean; // Pour changer la couleur selon si c'est important ou non
};

export function Badge({ text, isPrimary = false }: BadgeProps) {
  return (
    <View style={[styles.badge, isPrimary ? styles.primaryBg : styles.secondaryBg]}>
      <Text style={[styles.text, isPrimary ? styles.primaryText : styles.secondaryText]}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  primaryBg: {
    backgroundColor: '#e7f5ff',
  },
  secondaryBg: {
    backgroundColor: '#e9ecef',
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
  primaryText: {
    color: '#228be6',
  },
  secondaryText: {
    color: '#495057',
  },
});