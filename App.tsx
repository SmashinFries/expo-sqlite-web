import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SQLiteProvider, useSQLiteContext } from "expo-sqlite";

export default function App() {
  return (
    <SQLiteProvider
      databaseName="test.db"
      assetSource={{ assetId: require("./assets/test.db") }}
    >
      <Main />
    </SQLiteProvider>
  );
}

function Main() {
  const db = useSQLiteContext();
  const [text, setText] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>SQLite Example</Text>

      <View style={styles.flexRow}>
        <TextInput
          onChangeText={(text) => setText(text)}
          onSubmitEditing={async () => {
            // await addItemAsync(db, text);
            // await refetchItems();
            setText("");
          }}
          placeholder="what do you need to do?"
          style={styles.input}
          value={text}
        />
      </View>

      <ScrollView style={styles.listArea}>
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionHeading}>Todo</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    flex: 1,
    paddingTop: 64,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  flexRow: {
    flexDirection: "row",
  },
  input: {
    borderColor: "#4630eb",
    borderRadius: 4,
    borderWidth: 1,
    flex: 1,
    height: 48,
    margin: 16,
    padding: 8,
  },
  listArea: {
    backgroundColor: "#f0f0f0",
    flex: 1,
    paddingTop: 16,
  },
  sectionContainer: {
    marginBottom: 16,
    marginHorizontal: 16,
  },
  sectionHeading: {
    fontSize: 18,
    marginBottom: 8,
  },
  item: {
    backgroundColor: "#fff",
    borderColor: "#000",
    borderWidth: 1,
    padding: 8,
  },
  itemDone: {
    backgroundColor: "#1c9963",
  },
  itemText: {
    color: "#000",
  },
  itemTextDone: {
    color: "#fff",
  },
});

//#endregion
