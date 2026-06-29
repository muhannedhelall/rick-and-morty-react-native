import { API_URL } from "@/api/url";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function books() {
  const router = useRouter();
  const [books, setBooks] = useState<book[]>([]);

  const getBooks = async () => {
    try {
      const response = await fetch(`${API_URL}/books`);
      const data = await response.json();

      setBooks(data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    getBooks();
  }, []);

  return (
    <ScrollView>
      {books.map((book) => (
        <Pressable
          key={book.index}
          onPress={() =>
            router.navigate({
              pathname: "/details",
              params: { title: book.title },
            })
          }
          style={styles.bookContainer}
        >
          <Image source={{ uri: book.cover }} style={styles.image} />
          <Text style={styles.name}>{book.title}</Text>
          <View style={styles.flexContainer}>
            <Text style={styles.date}>{book.releaseDate}</Text>
            <Text style={styles.pages}>{book.pages} pages</Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bookContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    marginVertical: 5,
    paddingVertical: 15,
    borderRadius: 20,
    backgroundColor: "#bbbbbb70",
  },
  name: { fontSize: 16, fontWeight: "bold" },
  image: { width: 126, height: 197 },
  flexContainer: { flexDirection: "row", alignItems: "center", gap: 10 },
  date: { fontSize: 14, fontWeight: "thin" },
  pages: { fontSize: 12, fontWeight: "light" },
});
