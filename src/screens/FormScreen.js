import { useState } from 'react';
import { Button, StyleSheet, TextInput, View } from 'react-native';
import api from '../services/api';

export default function FormScreen({ route, navigation }) {
  // Verifica se estamos editando um veículo existente ou criando um novo
  const veiculoEdit = route.params?.veiculo;

  const [placa, setPlaca] = useState(veiculoEdit ? veiculoEdit.placa : '');
  const [marca, setMarca] = useState(veiculoEdit ? veiculoEdit.marca : '');
  const [modelo, setModelo] = useState(veiculoEdit ? veiculoEdit.modelo : '');
  const [ano, setAno] = useState(veiculoEdit ? veiculoEdit.ano : '');
  const [cor, setCor] = useState(veiculoEdit ? veiculoEdit.cor : '');

  const handleSave = async () => {
    // Validação dos campos obrigatórios
    if (!placa || !marca || !modelo || !ano || !cor) {
      alert('Atenção: Todos os campos são obrigatórios!');
      return;
    }

    const veiculoData = { placa, marca, modelo, ano, cor };

    try {
      if (veiculoEdit) {
        // Atualiza o registro existente
        await api.put(`/veiculos/${veiculoEdit.id}`, veiculoData);
        alert('Veículo atualizado com sucesso!');
      } else {
        // Cria um novo registro
        await api.post('/veiculos', veiculoData);
        alert('Veículo cadastrado com sucesso!');
      }
      navigation.navigate('Home');
    } catch (error) {
      alert('Erro ao salvar os dados.');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Marca" value={marca} onChangeText={setMarca} />
      <TextInput style={styles.input} placeholder="Modelo" value={modelo} onChangeText={setModelo} />
      <TextInput style={styles.input} placeholder="Placa" value={placa} onChangeText={setPlaca} />
      <TextInput style={styles.input} placeholder="Ano" keyboardType="numeric" value={ano} onChangeText={setAno} />
      <TextInput style={styles.input} placeholder="Cor" value={cor} onChangeText={setCor} />
      
      <Button title="Salvar" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 5, backgroundColor: '#fff' }
});