import React, {useEffect, useState, useRef} from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import nodejs from 'nodejs-mobile-react-native';

export default function App() {
  const [log, setLog] = useState('Menyalakan bot...\n');
  const ref = useRef(null);
  useEffect(() => {
    const h = msg => setLog(p => p + msg + '\n');
    nodejs.channel.addListener('message', h);
    nodejs.start('main.js');
  }, []);
  return (
    <View style={s.c}>
      <Text style={s.t}>DarkGhost</Text>
      <ScrollView ref={ref} onContentSizeChange={() => ref.current?.scrollToEnd({animated: true})}>
        <Text style={s.l}>{log}</Text>
      </ScrollView>
    </View>
  );
}
const s = StyleSheet.create({
  c: {flex: 1, backgroundColor: '#000', padding: 16, paddingTop: 48},
  t: {color: '#0f0', fontSize: 24, fontWeight: 'bold', marginBottom: 12},
  l: {color: '#fff', fontFamily: 'monospace', fontSize: 13},
});
