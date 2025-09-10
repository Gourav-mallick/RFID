import React, { useEffect, useState } from 'react';
import { ScrollView, Text } from 'react-native';
import { loadData } from '../services/DataService';

export default function LocalDataViewer() {
  const [localData, setLocalData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const data = await loadData();
      setLocalData(data);
    };
    fetchData();
  }, []);

  return (
    <ScrollView style={{ padding: 10 }}>
      <Text>{localData ? JSON.stringify(localData, null, 2) : 'Loading...'}</Text>
    </ScrollView>
  );
}
