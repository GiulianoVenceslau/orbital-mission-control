import { useEffect, useState } from 'react';
import { ActivityIndicator, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

type StatusMissao = {
  statusMissao: string;
  quantidadeSensores: number;
  quantidadeAlertas: number;
  quantidadeEventos: number;
  quantidadeModulos: number;
};

const API_URL = 'http://192.168.0.52:8080';

export default function App() {
  const [status, setStatus] = useState<StatusMissao | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  async function carregarStatus() {
    try {
      setCarregando(true);
      setErro('');

      const resposta = await fetch(`${API_URL}/missao/status`);

      if (!resposta.ok) {
        throw new Error('Erro ao buscar status da missão');
      }

      const dados = await resposta.json();
      setStatus(dados);
    } catch (error) {
      setErro('Não foi possível conectar ao backend.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarStatus();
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

            <Text style={styles.rodape}>
              Dados carregados da API Spring Boot com H2 em modo file.
            </Text>
          </>
        )}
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