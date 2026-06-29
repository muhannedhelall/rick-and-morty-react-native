import { API_URL } from "@/api/url";
import { spell } from "@/types/spell.type";
import React, { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

export default function spells() {
  const [randomSpell, setRandomSpell] = useState<spell | null>(null);

  const getRandomSpell = async () => {
    try {
      const response = await fetch(`${API_URL}/spells/random`);
      const data = await response.json();

      setRandomSpell(data);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <ScrollView contentContainerClassName="m-2 gap-4">
      <Pressable
        onPress={getRandomSpell}
        className="items-center bg-blue-500 py-2 rounded-xl"
      >
        <Text className="text-white text-xl">Get a Random Spell</Text>
      </Pressable>
      {randomSpell && (
        <View className="relative bg-gray-300 rounded">
          <Pressable
            onPress={() => setRandomSpell(null)}
            className="absolute z-10 top-0 right-5 w-12 h-12 items-center p-2 rounded-full"
          >
            <Text className="text-red-500 text-xl">x</Text>
          </Pressable>
          <Text className="text-center text-xl pt-5 pb-2">
            {randomSpell?.spell}
          </Text>
          <Text className="text-center text-lg ptp-2 pb-5">
            {randomSpell?.use}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}
