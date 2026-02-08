import React from "react";
import { StyleSheet, View, Text, Button, Alert, ScrollView } from "react-native";

export default function Index() {
  const handleAlert = () => {
    Alert.alert("Alert Button pressed");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.username}>OOTD_EVERYDAY</Text>
        <Text style={styles.postsText}>Posts</Text>
      </View>

      {/* Post */}
      <ScrollView style={styles.postContainer}>
        {/* Post Image */}
        <View style={styles.postImage}></View>

        {/* Post Buttons */}
        <View style={styles.postButtons}>
          <View style={styles.leftButtons}>
            <Text style={styles.buttonText}>Like</Text>
            <Text style={styles.buttonText}>Comment</Text>
            <Text style={styles.buttonText}>Share</Text>
          </View>
          <Text style={styles.saveButton}>Save</Text>
        </View>

        {/* Likes */}
        <Text style={styles.likes}>Liked by user1, user2 and 7 others</Text>

        {/* Example comment */}
        <Text>
          <Text style={styles.commentUser}>frenchie_fry39 </Text>
          <Text style={styles.commentText}>Fresh shot on a sunny day!</Text>
        </Text>

        {/* View all comments */}
        <Text style={styles.comments}>View all 12 comments</Text>

        {/* Timestamp */}
        <Text style={styles.timestamp}>1 day ago</Text>
      </ScrollView>

      {/* Alert Button */}
      <View style={styles.alertButton}>
        <Button title="Alert" onPress={handleAlert} />
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomBar}>
        <Text style={styles.bottomButton}>Home</Text>
        <Text style={styles.bottomButton}>Search</Text>
        <Text style={styles.bottomButton}>Reels</Text>
        <Text style={styles.bottomButton}>Shop</Text>
        <Text style={styles.bottomButton}>Profile</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 50 },
  header: {
    alignItems: "center",
    marginBottom: 10,
  },
  username: { fontWeight: "300", fontSize: 18, color: "#555" }, // light like timestamp
  postsText: { fontWeight: "bold", fontSize: 16, marginTop: 2, color: "#555" },
  postContainer: { flex: 1, paddingHorizontal: 10 },
  postImage: {
    height: 250,
    backgroundColor: "#ddd",
    marginBottom: 10,
  },
  postButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  leftButtons: {
    flexDirection: "row",
  },
  buttonText: {
    fontWeight: "bold",
    marginRight: 15,
  },
  saveButton: {
    fontWeight: "bold",
  },
  likes: { fontWeight: "bold", marginBottom: 2 },
  commentUser: { fontWeight: "bold" },
  commentText: { fontWeight: "300", color: "#555" },
  comments: { color: "#555", marginBottom: 2 },
  timestamp: { color: "#aaa", fontSize: 12, marginBottom: 10 },
  alertButton: { padding: 10, borderTopWidth: 1, borderTopColor: "#ccc" },
  bottomBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    height: 50,
    borderTopWidth: 1,
    borderTopColor: "#ccc",
    alignItems: "center",
  },
  bottomButton: { fontSize: 14 },
});
