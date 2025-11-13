import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import LeaguesScreen from "../screens/LeagueScreen";
import LeagueDetailsScreen from "../screens/LeagueDetailsScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Leagues"
          component={LeaguesScreen}
          options={{ title: "Ligas de Futebol" }}
        />
        <Stack.Screen
          name="LeagueDetails"
          component={LeagueDetailsScreen}
          options={{ title: "Detalhes da Liga" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
