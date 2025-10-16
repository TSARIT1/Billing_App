import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function LoginScreen() {
  const [phone, setPhone] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    router.replace("/(loginpage)/language");
  };

  return (
    <LinearGradient
      colors={["hsla(165, 12%, 93%, 0.00)", "rgba(0, 121, 107, 0)", "rgba(38, 166, 153, 0)"]}
      style={{ flex: 1 }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 15,
          paddingTop: 50, 
        }}
      >
    
        <View>
          <Image
           source={require('./../../assets/images/billbook.png')}
            style={{
              width: 300,
              height: 150,
              resizeMode: "contain",
            
            }}
          />
          
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "rgba(255,255,255,0.15)",
            borderRadius: 20,
            paddingHorizontal: 8,
            paddingVertical: 4,
          }}
        >
        </View>
      </View>
      <View style={{marginLeft:18,marginTop:11}}>
        <Text style={{color:"black",fontFamily:"bold",fontSize:15}}>Hi User's Welcom to Tsar Bill Book</Text>
      </View>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 20,
        }}
      >
        <View
          style={{
            marginTop:"-70%",
            width: "100%",
            backgroundColor: "#fff",
            borderRadius: 20,
            padding: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 3 },
            shadowOpacity: 0.2,
            shadowRadius: 6,
            elevation: 5,
          }}
        >
          <Text
            style={{
              fontSize: 22,
              fontWeight: "600",
              textAlign: "center",
              marginBottom: 20,
              color: "#333",
            }}
          >
            Signup or Login
          </Text>

          <View
            style={{
              flexDirection: "row",
              borderWidth: 1,
              borderColor: "#ddd",
              borderRadius: 10,
              marginBottom: 20,
              alignItems: "center",
              paddingHorizontal: 10,
              height: 50,
            }}
          >
            <Text style={{ fontSize: 16, marginRight: 8 }}>🇮🇳 +91</Text>
            <TextInput
              style={{ flex: 1, fontSize: 16, }}
              placeholder="Enter Mobile Number"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
          </View>
          <TouchableOpacity
            onPress={handleLogin}
            style={{
              backgroundColor: phone.length === 10 ? "#008577" : "#ccc",
              borderRadius: 10,
              paddingVertical: 14,
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: phone.length === 10 ? "#fff" : "#555",
                fontSize: 16,
                fontWeight: "bold",
              }}
            >
              CONFIRM
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </LinearGradient>
  );
}
