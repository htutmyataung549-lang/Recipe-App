// import { Text, View } from "react-native";
// import HomeScreen from "./components/customs/HomeScreen"

// export default function index() {
//   return (
//     <View className="flex-1 bg-slate-50">
//       <HomeScreen/>
//     </View>
//   );
// }
import { Redirect } from "expo-router";

export default function Index() {
  return <Redirect href="/(tabs)" />;
}