import { Ionicons } from "@expo/vector-icons"; // expo install @expo/vector-icons
import React, { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type IProps = {
  unit?: string;
  step?: number;
  min?: number;
  max?: number;
  initial: number;
  color: string;
  onChange(value: number): void
}

export function SpinnerInput({ unit, step = 1, min = 0, max = 999, initial, onChange, color }: IProps) {
  const [value, setValue] = useState(initial);
  const timeoutRef = useRef<number | null>(null);

  const changeValue = (delta: number) => {
    setValue(prev => {
      const next = prev + delta * step;
      if (next > max) return max;
      if (next < min) return min;
      return next;
    });
  };

  const startLoop = (delta: number, speed = 200) => {
    timeoutRef.current = setTimeout(() => {
      changeValue(delta);
      startLoop(delta, Math.max(10, speed - 20));
    }, speed);
  };

  const stopLoop = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleLongPressIn = (delta: number) => {
    startLoop(delta);
  };

  useEffect(() => {
    onChange(value);
  }, [value])

  
  useEffect(() => {
    return () => stopLoop()
  }, []);


  return (
    <View style={styles.container}>
      <Pressable
        style={styles.arrowButton}
        onPressIn={() => changeValue(-1)}
        onPressOut={stopLoop}
        onTouchCancel={stopLoop}
        onLongPress={() => handleLongPressIn(-1)}
      >
        <Ionicons name="chevron-down" size={20} color={color} />
      </Pressable>

      <View style={styles.valueBox}>
        <Text style={[styles.valueText, { color }]}>
          {step >= 1 ? value : value.toFixed(2).replace(".", ",")}
        </Text>

        {unit && <Text style={[styles.unitText, { color }]}>{unit}</Text>}
      </View>

      <Pressable
        style={styles.arrowButton}
        onPressIn={() => changeValue(1)}
        onPressOut={stopLoop}
        onTouchCancel={stopLoop}
        onLongPress={() => handleLongPressIn(1)}
      >
        <Ionicons name="chevron-up" size={20} color={color} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: 'space-between',
    backgroundColor: "white",
    borderRadius: 50,
    maxHeight: 60,
    width: '100%',
    height: '100%',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  arrowButton: {
    padding: 8,
  },
  valueBox: {
    flexDirection: "row",
    alignItems: "center",
  },
  valueText: {
    fontSize: 22,
    fontWeight: "bold",
  },
  unitText: {
    fontSize: 16,
    marginLeft: 5,
    fontWeight: "bold",
  },
});
