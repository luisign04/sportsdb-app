import React, { useEffect, useState } from "react";
import { ScrollView } from "react-native";
import { Card, Text, ActivityIndicator } from "react-native-paper";
import api from "../services/api";
import { RouteProp, useRoute } from "@react-navigation/native";

type League = {
  strLeague: string;
  strCountry: string;
  strDescriptionEN: string;
  strBadge: string;
};

type Params = {
  id: string;
};

export default function LeagueDetailsScreen() {
  const route = useRoute<RouteProp<{ params: Params }, "params">>();
  const { id } = route.params;
  const [league, setLeague] = useState<League | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLeague() {
      try {
        const response = await api.get(`/lookupleague.php?id=${id}`);
        setLeague(response.data.leagues[0]);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    loadLeague();
  }, [id]);

  if (loading) {
    return <ActivityIndicator animating={true} style={{ marginTop: 50 }} />;
  }

  if (!league) {
    return <Text>League not found.</Text>;
  }

  return (
    <ScrollView style={{ padding: 10 }}>
      <Card>
        <Card.Cover source={{ uri: league.strBadge }} />
        <Card.Title title={league.strLeague} subtitle={league.strCountry} />
        <Card.Content>
          <Text>{league.strDescriptionEN || "No description available."}</Text>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}
