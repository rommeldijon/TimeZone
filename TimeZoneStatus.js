import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';

const TIME_ZONES = [
  { label: 'San Francisco', zone: 'America/Los_Angeles' },
  { label: 'New York', zone: 'America/New_York' },
  { label: 'London', zone: 'Europe/London' },
  { label: 'Tokyo', zone: 'Asia/Tokyo' },
  { label: 'Sydney', zone: 'Australia/Sydney' },
  { label: 'UTC', zone: 'UTC' },
];

const createFormatter = (timeZone, options) =>
  new Intl.DateTimeFormat('en-US', {
    timeZone,
    ...options,
  });

const getTimeZoneSnapshot = (date) =>
  TIME_ZONES.map(({ label, zone }) => ({
    label,
    zone,
    time: createFormatter(zone, {
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(date),
    date: createFormatter(zone, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }).format(date),
    offset: createFormatter(zone, {
      timeZoneName: 'short',
    })
      .formatToParts(date)
      .find((part) => part.type === 'timeZoneName')?.value ?? zone,
  }));

const TimeZoneStatus = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const localTimeZone = useMemo(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    []
  );

  const timeZoneSnapshot = useMemo(() => getTimeZoneSnapshot(now), [now]);

  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1653903056453-a52d9a2df52b?q=80',
      }}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <View style={styles.overlay} />
      <View style={styles.content}>
        <Text style={styles.heading}>Planet Pulse</Text>
        <Text style={styles.subheading}>Live time across major cities</Text>
        <Text style={styles.localTimeZone}>Your device time zone: {localTimeZone}</Text>
        <View style={styles.container}>
          {timeZoneSnapshot.map((entry) => (
            <View key={entry.zone} style={styles.timebox}>
              <Text style={styles.header}>{entry.label}</Text>
              <Text style={styles.time}>{entry.time}</Text>
              <Text style={styles.date}>{entry.date}</Text>
              <Text style={styles.offset}>{entry.offset}</Text>
            </View>
          ))}
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.72)',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 24,
  },
  heading: {
    fontSize: 36,
    fontWeight: '800',
    color: '#F5C542',
    textAlign: 'center',
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  subheading: {
    marginTop: 8,
    fontSize: 16,
    color: '#F8F4E3',
    textAlign: 'center',
  },
  localTimeZone: {
    marginTop: 10,
    marginBottom: 24,
    fontSize: 14,
    color: '#D9E8F5',
    textAlign: 'center',
  },
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
  timebox: {
    width: 155,
    minHeight: 155,
    borderRadius: 24,
    backgroundColor: 'rgba(37, 118, 142, 0.65)',
    borderWidth: 2,
    borderColor: '#f5c542',
    paddingHorizontal: 14,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  header: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
  },
  time: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F8F4E3',
    textAlign: 'center',
  },
  date: {
    fontSize: 14,
    color: '#E0F2FE',
    marginTop: 8,
    textAlign: 'center',
  },
  offset: {
    fontSize: 13,
    color: '#D1FAE5',
    marginTop: 6,
    textAlign: 'center',
  },
});

export default TimeZoneStatus;
