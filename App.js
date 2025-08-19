import { StyleSheet, StatusBar,Text, SafeAreaView, Platform, View, Image, Dimensions, ImageBackground } from "react-native";
import React from "react";

console.log(Dimensions.get("screen"));

export default function App() {
  return (
    <View style={Styles.container}>
      <ImageBackground
        source={require("./assets/background.jpg")}
        style={Styles.background}
      >
        {/* Logo at the center */}
        <View style={Styles.logoContainer}>
          <Image
            style={{ height: 100, width: 100 }}
            source={require("./assets/logo-red.png")}
          />
          <Text style={{fontSize:20}}>Welcome senior developer</Text>
        </View>
        

        {/* Three sections at bottom */}
        <View style={Styles.bottomSection}>
          <View style={[Styles.box, { backgroundColor: "blue" }]} />
          <View style={[Styles.box, { backgroundColor: "green" }]} />
        </View>
      </ImageBackground>
    </View>
  );
}

const Styles = StyleSheet.create({
  container: {
    flex: 1,
   
  },
  background: {
    flex: 1,
  },
  logoContainer: {
    flex: 1,
    paddingTop: "80", 
    alignItems: "center",
  },
  bottomSection: {
    flexDirection: "column",  // place them side by side
    height:100
  },
  box: {
    flex: 1,
    height: 10,
  },
});
