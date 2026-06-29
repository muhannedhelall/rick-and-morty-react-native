import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text } from "react-native";

export default function Index() {
  const router = useRouter();

  return (
    <>
      <ScrollView contentContainerClassName="gap-2 m-2">
        <Pressable
          onPress={() => router.navigate("/books")}
          className="h-24 items-center justify-center rounded-xl bg-blue-500"
        >
          <Text className="text-white text-xl">Books</Text>
        </Pressable>
        <Pressable
          onPress={() => router.navigate("/spells")}
          className="h-24 items-center justify-center rounded-xl bg-blue-500"
        >
          <Text className="text-white text-xl">Spells</Text>
        </Pressable>
        <Pressable
          onPress={() => router.navigate("/houses")}
          className="h-24 items-center justify-center rounded-xl bg-blue-500"
        >
          <Text className="text-white text-xl">Houses</Text>
        </Pressable>
        <Pressable
          onPress={() => router.navigate("/characters")}
          className="h-24 items-center justify-center rounded-xl bg-blue-500"
        >
          <Text className="text-white text-xl">Characters</Text>
        </Pressable>
      </ScrollView>
    </>
  );
}
