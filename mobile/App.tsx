import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Button,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type StatusMissao = {
  statusMissao: string;
  quantidadeSensores: number;
  quantidadeAlertas: number;
  quantidadeEventos: number;
  quantidadeModulos: number;
};

type Sensor = {
  id: number;
  nome: string;
  tipo: string;
  unidadeMedida: string;
  valorAtual: number;
  status: string;
  dataLeitura: string;
};

const API_URL = 'http://192.168.0.52:8080';

export default function App() {
  const [status, setStatus] = useState<StatusMissao | null>(null);
  const [sensores, setSensores] = useState<Sensor[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const [nome, setNome] = useState('');
  const [tipo, setTipo] = useState('');
  const [unidadeMedida, setUnidadeMedida] = useState('');
  const [valorAtual, setValorAtual] = useState('');
  const [statusSensor, setStatusSensor] = useState('ATIVO');

  async function carregarDados() {
    try {
      setCarregando(true);
      setErro('');

      const respostaStatus = await fetch(`${API_URL}/missao/status`);
      const respostaSensores = await fetch(`${API_URL}/sensores`);

      if (!respostaStatus.ok || !respostaSensores.ok) {
        throw new Error('Erro ao buscar dados da API');
      }

      const dadosStatus = await respostaStatus.json();
      const dadosSensores = await respostaSensores.json();

      setStatus(dadosStatus);
      setSensores(dadosSensores);
    } catch (error) {
      setErro('Não foi possível conectar ao backend.');
    } finally {
      setCarregando(false);
    }
  }

  async function cadastrarSensor() {
    if (!nome || !tipo || !unidadeMedida || !valorAtual || !statusSensor) {
      Alert.alert('Atenção', 'Preencha todos os campos do sensor.');
      return;
    }

    const valorNumerico = Number(valorAtual.replace(',', '.'));

    if (Number.isNaN(valorNumerico)) {
      Alert.alert('Atenção', 'O valor atual precisa ser um número.');
      return;
    }

    try {
      const resposta = await fetch(`${API_URL}/sensores`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome,
          tipo,
          unidadeMedida,
          valorAtual: valorNumerico,
          status: statusSensor,
        }),
      });

      if (!resposta.ok) {
        throw new Error('Erro ao cadastrar sensor');
      }

      setNome('');
      setTipo('');
      setUnidadeMedida('');
      setValorAtual('');
      setStatusSensor('ATIVO');

      await carregarDados();

      Alert.alert('Sucesso', 'Sensor cadastrado com sucesso.');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível cadastrar o sensor.');
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.titulo}>Orbital Mission Control</Text>
        <Text style={styles.subtitulo}>Painel de controle da missão espacial</Text>

        {carregando && <ActivityIndicator size="large" />}

        {erro !== '' && (
          <View style={styles.cardErro}>
            <Text style={styles.textoErro}>{erro}</Text>
          </View>
        )}

        {status && (
          <>
            <View style={styles.cardPrincipal}>
              <Text style={styles.label}>Status da missão</Text>
              <Text style={styles.status}>{status.statusMissao}</Text>
            </View>

            <View style={styles.grid}>
              <View style={styles.card}>
                <Text style={styles.numero}>{status.quantidadeSensores}</Text>
                <Text style={styles.cardTexto}>Sensores</Text>
              </View>

              <View style={styles.card}>
                <Text style={styles.numero}>{status.quantidadeAlertas}</Text>
                <Text style={styles.cardTexto}>Alertas</Text>
              </View>

              <View style={styles.card}>
                <Text style={styles.numero}>{status.quantidadeEventos}</Text>
                <Text style={styles.cardTexto}>Eventos</Text>
              </View>

              <View style={styles.card}>
                <Text style={styles.numero}>{status.quantidadeModulos}</Text>
                <Text style={styles.cardTexto}>Módulos</Text>
              </View>
            </View>
          </>
        )}

        <View style={styles.formulario}>
          <Text style={styles.secaoTitulo}>Cadastrar novo sensor</Text>

          <TextInput
            style={styles.input}
            placeholder="Nome do sensor"
            placeholderTextColor="#6b7280"
            value={nome}
            onChangeText={setNome}
          />

          <TextInput
            style={styles.input}
            placeholder="Tipo. Ex: Temperatura"
            placeholderTextColor="#6b7280"
            value={tipo}
            onChangeText={setTipo}
          />

          <TextInput
            style={styles.input}
            placeholder="Unidade. Ex: Celsius"
            placeholderTextColor="#6b7280"
            value={unidadeMedida}
            onChangeText={setUnidadeMedida}
          />

          <TextInput
            style={styles.input}
            placeholder="Valor atual. Ex: 24.7"
            placeholderTextColor="#6b7280"
            value={valorAtual}
            onChangeText={setValorAtual}
            keyboardType="numeric"
          />

          <TextInput
            style={styles.input}
            placeholder="Status. Ex: ATIVO"
            placeholderTextColor="#6b7280"
            value={statusSensor}
            onChangeText={setStatusSensor}
          />

          <Button title="Cadastrar sensor" onPress={cadastrarSensor} />
        </View>

        <View style={styles.lista}>
          <Text style={styles.secaoTitulo}>Sensores cadastrados</Text>

          {sensores.length === 0 && (
            <Text style={styles.textoVazio}>Nenhum sensor cadastrado.</Text>
          )}

          {sensores.map((sensor) => (
            <View key={sensor.id} style={styles.sensorCard}>
              <Text style={styles.sensorNome}>{sensor.nome}</Text>
              <Text style={styles.sensorTexto}>Tipo: {sensor.tipo}</Text>
              <Text style={styles.sensorTexto}>
                Valor: {sensor.valorAtual} {sensor.unidadeMedida}
              </Text>
              <Text style={styles.sensorTexto}>Status: {sensor.status}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.rodape}>
          Aplicativo React Native com TypeScript consumindo API Spring Boot.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090b12',
  },
  content: {
    padding: 24,
    paddingTop: 60,
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 16,
    color: '#aeb4c2',
    marginBottom: 32,
  },
  cardPrincipal: {
    backgroundColor: '#151a27',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#2a3144',
  },
  label: {
    color: '#aeb4c2',
    fontSize: 14,
    marginBottom: 8,
  },
  status: {
    color: '#4ade80',
    fontSize: 28,
    fontWeight: 'bold',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  card: {
    backgroundColor: '#151a27',
    borderRadius: 16,
    padding: 20,
    width: '47%',
    borderWidth: 1,
    borderColor: '#2a3144',
    marginBottom: 16,
  },
  numero: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  cardTexto: {
    color: '#aeb4c2',
    marginTop: 8,
    fontSize: 15,
  },
  formulario: {
    marginTop: 24,
    backgroundColor: '#151a27',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#2a3144',
  },
  secaoTitulo: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#090b12',
    color: '#ffffff',
    borderWidth: 1,
    borderColor: '#2a3144',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  lista: {
    marginTop: 24,
  },
  sensorCard: {
    backgroundColor: '#151a27',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2a3144',
  },
  sensorNome: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  sensorTexto: {
    color: '#aeb4c2',
    fontSize: 14,
    marginBottom: 3,
  },
  textoVazio: {
    color: '#aeb4c2',
  },
  cardErro: {
    backgroundColor: '#3b1111',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ef4444',
  },
  textoErro: {
    color: '#fecaca',
    fontSize: 15,
  },
  rodape: {
    color: '#6b7280',
    marginTop: 32,
    fontSize: 13,
  },
});