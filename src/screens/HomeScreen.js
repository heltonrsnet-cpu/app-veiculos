import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import api from '../services/api';

export default function HomeScreen({ navigation }) {
  const [veiculos, setVeiculos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Função para buscar os dados na nossa API simulada
  const fetchVeiculos = async () => {
    try {
      const response = await api.get('/veiculos');
      setVeiculos(response.data);
    } catch (error) {
      console.error("Erro ao buscar veículos:", error);
    } finally {
      setLoading(false);
    }
  };

  // Recarrega a lista toda vez que a tela ganha foco (útil para quando voltarmos do cadastro)
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchVeiculos();
    });
    return unsubscribe;
  }, [navigation]);

  // Como cada item (veículo) da lista vai aparecer
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Details', { veiculo: item })}
    >
      <Text style={styles.title}>{item.marca} {item.modelo}</Text>
      <Text>Placa: {item.placa}</Text>
      <Text>Ano: {item.ano} | Cor: {item.cor}</Text>
    </TouchableOpacity>
  );

  // Exibe um ícone de carregamento enquanto busca os dados
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={veiculos}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 80 }}
      />
      
      {/* Botão flutuante para adicionar novo veículo */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('Form')}
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 10 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 10, elevation: 2 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  fab: {
    position: 'absolute', right: 20, bottom: 20, backgroundColor: '#007bff',
    width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5
  },
  fabIcon: { fontSize: 30, color: '#fff', fontWeight: 'bold', marginTop: -3 }
});