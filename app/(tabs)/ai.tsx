import { Feather, Ionicons, MaterialIcons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import * as Speech from "expo-speech";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Message = {
  id: string;
  text: string;
  role: "user" | "assistant";
  createdAt: number;
};

export default function Ai() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m1",
      text: "Hello, I’m Ayaz — your AI companion in color and creativity!",
      role: "assistant",
      createdAt: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const flatRef = useRef<FlatList>(null);

  useEffect(() => {
    if (flatRef.current) {
      setTimeout(() => flatRef.current?.scrollToEnd?.({ animated: true }), 100);
    }
  }, [messages]);

  const addMessage = (msg: Message) => setMessages((p) => [...p, msg]);

  const sendMessageToAi = async (text: string) => {
    setIsSending(true);
    const userMsg: Message = {
      id: Date.now() + "-u",
      text,
      role: "user",
      createdAt: Date.now(),
    };
    addMessage(userMsg);

    const placeholder: Message = {
      id: Date.now() + "-a",
      text: "",
      role: "assistant",
      createdAt: Date.now() + 1,
    };
    addMessage(placeholder);

    const simulated = [
      "Thinking...",
      "\nHere’s a spark of imagination:",
      "\n✨ Dream.  Design. Deliver.",
    ];

    for (let i = 0; i < simulated.length; i++) {
      await new Promise((r) => setTimeout(r, 450 + Math.random() * 300));
      setMessages((prev) => {
        const copy = [...prev];
        const index = copy.findIndex((m) => m.id === placeholder.id);
        if (index >= 0) {
          copy[index] = {
            ...copy[index],
            text: copy[index].text + simulated[i],
          };
        }
        return copy;
      });
    }

    setIsSending(false);
  };

  const onSend = () => {
    if (!input.trim()) return;
    sendMessageToAi(input.trim());
    setInput("");
  };

  const pickDocument = async () => {
    const res = await DocumentPicker.getDocumentAsync({});
    if (res.assets && res.assets.length > 0) {
      Speech.speak(`File selected: ${res.assets[0].name}`);
    }
  };

  const pickImage = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });
    if (!res.canceled) {
      Speech.speak("Image selected successfully!");
    }
  };

  const startVoice = async () => {
    Speech.speak("Voice input feature coming soon!");
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isUser = item.role === "user";
    return (
      <View
        style={{
          alignSelf: isUser ? "flex-end" : "flex-start",
          maxWidth: "82%",
          marginVertical: 6,
          backgroundColor: isUser ? "rgba(56,189,248,0.2)" : "rgba(244,114,182,0.15)",
          paddingVertical: 10,
          paddingHorizontal: 14,
          borderRadius: 20,
          borderBottomRightRadius: isUser ? 8 : 20,
          borderBottomLeftRadius: isUser ? 20 : 8,
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowRadius: 4,
        }}
      >
        <Text
          style={{
            color: isUser ? "#0369a1" : "#86198f",
            fontSize: 16,
            lineHeight: 22,
          }}
        >
          {item.text}
        </Text>
        <Text
          style={{
            fontSize: 11,
            color: "#64748b",
            marginTop: 4,
            alignSelf: isUser ? "flex-end" : "flex-start",
          }}
        >
          {new Date(item.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <LinearGradient
        colors={["#f472b6", "#8b5cf6", "#38bdf8"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{
          padding: 16,
          borderBottomLeftRadius: 24,
          borderBottomRightRadius: 24,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/4712/4712035.png",
          }}
          style={{ width: 48, height: 48, borderRadius: 16, marginRight: 12 }}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 18, fontWeight: "700", color: "white" }}>
            Tsar – AI Assistant
          </Text>
          <Text style={{ color: "white", opacity: 0.8, fontSize: 13 }}>
            Chat • Code • Create • Explore
          </Text>
        </View>
      </LinearGradient>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={100}
      >
       <FlatList
          ref={flatRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{
            padding: 16,
            paddingBottom: 120, 
          }}
          showsVerticalScrollIndicator={false}
      />

        <LinearGradient
          colors={["#fdf2f8", "#e0f2fe"]}
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            flexDirection: "row",
            alignItems: "center",
            paddingVertical: 14,
            paddingHorizontal: 10,
            borderTopWidth: 1,
            borderTopColor: "#f1f5f9",
            paddingBottom: Platform.OS === "ios" ? 34 : 24,
           }}
        >
          <View style={{ flex: 1, marginRight: 8 }}>
            <TextInput
              placeholder="Type your colorful thoughts..."
              value={input}
              onChangeText={setInput}
              onSubmitEditing={onSend}
              returnKeyType="send"
              style={{
                backgroundColor: "white",
                borderRadius: 20,
                paddingVertical: 10,
                paddingHorizontal: 14,
                fontSize: 16,
                shadowColor: "#000",
                shadowOpacity: 0.1,
                shadowRadius: 4,
              }}
            />
          </View>

          <TouchableOpacity onPress={pickDocument} style={{ marginHorizontal: 4 }}>
            <Feather name="paperclip" size={22} color="#64748b" />
          </TouchableOpacity>

          <TouchableOpacity onPress={pickImage} style={{ marginHorizontal: 4 }}>
            <Ionicons name="image-outline" size={22} color="#64748b" />
          </TouchableOpacity>

          <TouchableOpacity onPress={startVoice} style={{ marginHorizontal: 4 }}>
            <MaterialIcons name="keyboard-voice" size={22} color="#64748b" />
          </TouchableOpacity>

          <LinearGradient
            colors={isSending ? ["#94a3b8", "#94a3b8"] : ["#0ea5e9", "#8b5cf6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              borderRadius: 16,
              paddingVertical: 10,
              paddingHorizontal: 16,
              marginLeft: 6,
            }}
          >
            <TouchableOpacity onPress={onSend} disabled={isSending}>
              {isSending ? (
                <ActivityIndicator color="white" />
              ) : (
                <Ionicons name="send" size={20} color="white" />
              )}
            </TouchableOpacity>
          </LinearGradient>
        </LinearGradient>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

