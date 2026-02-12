import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, ActivityIndicator } from 'react-native';
import { FocusController, getColorForCoords } from '@/components/FocusController';
import { useFocusStore } from '@/store/useFocusStore';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function HomeScreen() {
  const { sessionData, setSessionData } = useFocusStore();
  const [isLoading, setIsLoading] = useState(false);
  const [activeColor, setActiveColor] = useState('#6366f1');

  const handleRelease = async (x: number, y: number) => {
    if (isLoading) return;

    const releaseColor = getColorForCoords(x, y);
    setActiveColor(releaseColor); 
    setSessionData(null);
    setIsLoading(true);

    try {
      const IP = "172.20.10.2"; 
      const response = await fetch(`http://${IP}:3001/api/analyze-focus`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ x, y })
      });
      const data = await response.json();
      
      if (!data.color || !data.color.startsWith('#')) {
        data.color = releaseColor;
      }
      
      setSessionData(data);
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: '#000' }}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Aura</Text>
          <View style={[styles.statusDot, { backgroundColor: activeColor }]} />
        </View>

        <FocusController onRelease={handleRelease} disabled={isLoading} />

        <View style={styles.results}>
          {isLoading ? (
            <View style={styles.loader}>
              <ActivityIndicator size="large" color={activeColor} />
              <Text style={[styles.loaderText, { color: activeColor }]}>AI IS SENSING...</Text>
            </View>
          ) : sessionData ? (
            <Animated.View 
              entering={FadeInDown} 
              style={[styles.card, { borderLeftColor: activeColor }]}
            >
              <Text style={[styles.sessionType, { color: activeColor }]}>
                {sessionData.sessionType}
              </Text>
              <Text style={styles.insightText}>{sessionData.aiInsight}</Text>
            </Animated.View>
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>Map your state</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 60 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  title: { color: '#fff', fontSize: 32, fontWeight: '900', letterSpacing: -1 },
  statusDot: { width: 10, height: 10, borderRadius: 5 },
  results: { marginTop: 40, minHeight: 180 },
  loader: { alignItems: 'center', marginTop: 20 },
  loaderText: { marginTop: 15, fontSize: 10, fontWeight: 'bold', letterSpacing: 2 },
  card: { backgroundColor: '#0A0A0A', padding: 24, borderRadius: 32, borderLeftWidth: 4, borderWidth: 1, borderColor: '#111' },
  sessionType: { fontSize: 14, fontWeight: 'bold', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 },
  insightText: { color: '#eee', fontSize: 17, lineHeight: 26, fontWeight: '500' },
  emptyState: { alignItems: 'center', marginTop: 40 },
  emptyText: { color: '#222', fontSize: 12, fontWeight: 'bold', letterSpacing: 2, textTransform: 'uppercase' }
});