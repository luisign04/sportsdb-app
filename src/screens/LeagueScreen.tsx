import React, { useEffect, useState } from "react";
import { ScrollView } from "react-native";
import { Card, ActivityIndicator, Text } from "react-native-paper";
import api from "../services/api";
import { useNavigation } from "@react-navigation/native";

type League = {
  idLeague: string;
  strLeague: string;
  strSport: string;
  strLeagueAlternate: string;
};

export default function LeaguesScreen() {
  const [leagues, setLeagues] = useState<League[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<any>();

  useEffect(() => {
    async function loadLeagues() {
      try {
        const response = await api.get("/all_leagues.php");
        setLeagues(response.data.leagues);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    loadLeagues();
  }, []);

  if (loading) {
    return <ActivityIndicator animating={true} style={{ marginTop: 50 }} />;
  }

  return (
    <ScrollView style={{ padding: 10 }}>
      {leagues
        .filter((l) => l.strSport === "Soccer")
        .map((league) => (
          <Card
            key={league.idLeague}
            style={{ marginBottom: 10 }}
            onPress={() =>
              navigation.navigate("LeagueDetails", { id: league.idLeague })
            }
          >
            <Card.Title title={league.strLeague} subtitle={league.strSport} />
          </Card>
        ))}
    </ScrollView>
  );
}
