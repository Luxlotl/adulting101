// components/SignUpScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import Checkbox from "expo-checkbox";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignUpScreen() {
  const router = useRouter();
  const [isChecked, setIsChecked] = useState(false);

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"} // iOS vs Android
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.container}>
              <Text style={styles.title}>Sign up</Text>

              {/* Row 1: First + Last Name */}
              <View style={styles.row}>
                <View style={styles.halfInput}>
                  <Text style={styles.label}>First Name</Text>
                  <TextInput style={styles.input} placeholder="Enter First Name" />
                </View>
                <View style={styles.halfInput}>
                  <Text style={styles.label}>Last Name</Text>
                  <TextInput style={styles.input} placeholder="Enter Last Name" />
                </View>
              </View>

              {/* Row 2: MI + Suffix */}
              <View style={styles.row}>
                <View style={styles.halfInput}>
                  <Text style={styles.label}>MI</Text>
                  <TextInput style={styles.input} placeholder="MI" />
                </View>
                <View style={styles.halfInput}>
                  <Text style={styles.label}>Suffix</Text>
                  <TextInput style={styles.input} placeholder="Suffix" />
                </View>
              </View>

              {/* Row 3: DOB + Gender */}
              <View style={styles.row}>
                <View style={styles.halfInput}>
                  <Text style={styles.label}>Date of Birth</Text>
                  <TextInput style={styles.input} placeholder="yyyy/mm/dd" />
                  <Text style={styles.helper}>Must be a valid date.</Text>
                </View>
                <View style={styles.halfInput}>
                  <Text style={styles.label}>Gender</Text>
                  <TextInput style={styles.input} placeholder="F/M" />
                </View>
              </View>

              {/* Email */}
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                keyboardType="email-address"
              />
              <Text style={styles.helper}>We'll send a confirmation link.</Text>

              {/* Password */}
              <Text style={styles.label}>Password</Text>
              <TextInput
                style={styles.input}
                placeholder="Create a password"
                secureTextEntry
              />
              <Text style={styles.helper}>Must be at least 8 characters.</Text>

              {/* Confirm Password */}
              <Text style={styles.label}>Confirm Password</Text>
              <TextInput
                style={styles.input}
                placeholder="Re-enter your password"
                secureTextEntry
              />
              <Text style={styles.helper}>Make sure both passwords match.</Text>

              {/* Terms & Conditions */}
              <TouchableOpacity
                style={styles.checkboxRow}
                onPress={() => setIsChecked(!isChecked)}
                activeOpacity={0.8}
              >
                <Checkbox
                  value={isChecked}
                  onValueChange={setIsChecked}
                  style={styles.checkbox}
                />
                <Text style={styles.checkboxLabel}>
                  By creating an account you agree to our{" "}
                  <Text style={{ fontWeight: "700" }}>Terms and Conditions</Text>
                </Text>
              </TouchableOpacity>

              {/* Buttons */}
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[styles.button, styles.cancelButton]}
                  onPress={() => router.replace("/login")}
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.button,
                    styles.signupButton,
                    !isChecked && styles.disabledButton,
                  ]}
                  disabled={!isChecked}
                  onPress={() => router.replace("/Dashboard")}
                  // onPress={() => {
                    // TODO: sign up logic
                  
                >
                  <Text style={styles.signupText}>Sign Up</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  container: {
    width: "100%",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#192D64",
    marginBottom: 20,
    textAlign: "center",
  },
  row: { flexDirection: "row", justifyContent: "space-between" },
  halfInput: { flex: 1, marginRight: 8 },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 6,
    width: "100%",
  },
  helper: { fontSize: 12, color: "#666", marginBottom: 10 },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 12,
    flexWrap: "wrap",
  },
  checkbox: { width: 22, height: 22, marginRight: 10 },
  checkboxLabel: { fontSize: 14, flex: 1 },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 5,
  },
  cancelButton: { backgroundColor: "#2D4CA4" },
  signupButton: { backgroundColor: "#192D64" },
  disabledButton: { backgroundColor: "#CCD9FD" },
  cancelText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  signupText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
