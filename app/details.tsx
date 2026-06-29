import "@/global.css";
import { Stack, useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

export default function details() {
  const { title } = useLocalSearchParams<{ title: string }>();
  return (
    <>
      <Stack.Screen
        options={{
          title: title,
          // presentation: "formSheet",
          // sheetAllowedDetents: [0.5, 0.75, 1],
          // sheetGrabberVisible: true,
          // headerShown: true,
        }}
      />
      <View>
        <Text>Details</Text>
      </View>
    </>
  );
}
