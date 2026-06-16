import { Button, StyleSheet, Text, View } from 'react-native';
import api from '../services/api';

export default function DetailsScreen({ route, navigation }) {
  // Pega os dados do veículo selecionado na HomeScreen
  const { veiculo } = route.params;

  const handleDelete = async () => {
    try {
      await api.delete(`/veiculos/${veiculo.id}`);
      alert('Veículo excluído com sucesso!');
      navigation.navigate('Home');
    } catch (error) {
      alert('Erro ao excluir o veículo.');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Marca: <Text style={styles.value}>{veiculo.marca}</Text></Text>
      <Text style={styles.label}>Modelo: <Text style={styles.value}>{veiculo.modelo}</Text></Text>
      <Text style={styles.label}>Placa: <Text style={styles.value}>{veiculo.placa}</Text></Text>
      <Text style={styles.label}>Ano: <Text style={styles.value}>{veiculo.ano}</Text></Text>
      <Text style={styles.label}>Cor: <Text style={styles.value}>{veiculo.cor}</Text></Text>

      <View style={styles.buttons}>
        <Button title="Editar" onPress={() => navigation.navigate('Form', { veiculo })} />
        <View style={{ width: 10 }} />
        <Button title="Excluir" color="red" onPress={handleDelete} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  label: { fontSize: 18, fontWeight: 'bold', marginTop: 10 },
  value: { fontWeight: 'normal' },
  buttons: { flexDirection: 'row', marginTop: 30, justifyContent: 'center' }
});