
import { useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
  StatusBar,
  TouchableOpacity,
} from 'react-native';

export default function Home() {
  const [herois, setHerois] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const carregaHeroes = async () => {
    try {
      setCarregando(true);
      setErro(null);

      const response = await fetch(
        'https://superheroes-api-one.vercel.app/api/herois'
      );

      if (!response.ok) {
        throw new Error('Erro ao buscar heróis');
      }

      const data = await response.json();
      const lista = Array.isArray(data) ? data : data?.herois || [];

      setHerois(lista);
    } catch (e) {
      setErro(e.message || 'Erro inesperado');
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregaHeroes();
  }, []);

  const renderItem = ({ item, index }) => (
    <View style={styles.card}>

      <View style={styles.cardHeader}>
        <Text style={styles.numero}>
          #{String(index + 1).padStart(2, '0')}
        </Text>

        <Text style={styles.status}>
          ● HERÓI IDENTIFICADO
        </Text>
      </View>

      {item.foto && (
        <Image
          source={{ uri: item.foto }}
          style={styles.foto}
        />
      )}

      <View style={styles.cardContent}>
        <Text style={styles.nome}>
          {item.nome}
        </Text>

        <View style={styles.linha} />

        <Text style={styles.label}>
          ⚡ NÍVEL DE FORÇA
        </Text>

        <Text style={styles.valor}>
          {item.forca}
        </Text>

        <Text style={styles.label}>
          🕸 HABILIDADES
        </Text>

        <Text style={styles.habilidade}>
          {item.habilidade}
        </Text>
      </View>

      <View style={styles.cardFooter}>
        <Text style={styles.footerText}>
          SPIDER-VERSE DATABASE
        </Text>

        <Text style={styles.footerIcon}>🕷</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#090909"
        barStyle="light-content"
      />

      {/* CABEÇALHO */}
      <View style={styles.header}>
        <Text style={styles.topText}>
          MULTIVERSE DATABASE // 1610
        </Text>

        <Text style={styles.titulo}>
          SPIDER<Text style={styles.vermelho}>-</Text>
          VERSE
        </Text>

        <Text style={styles.subtitulo}>
          SEU GUIA DEFINITIVO DE HERÓIS
        </Text>

        <View style={styles.divisor}>
          <View style={styles.divisorVermelho} />
          <View style={styles.divisorAzul} />
        </View>

        <Text style={styles.miles}>
          <Text style={styles.vermelho}>MILES</Text> MORALES
        </Text>
      </View>

      {/* CONTEÚDO */}
      <View style={styles.conteudo}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            // ARQUIVOS DE HERÓIS
          </Text>

          <Text style={styles.contador}>
            {herois.length} REGISTROS
          </Text>
        </View>

        {carregando && (
          <Text style={styles.mensagem}>
            🕷 CONECTANDO AO MULTIVERSO...
          </Text>
        )}

        {erro && (
          <View style={styles.erroBox}>
            <Text style={styles.erro}>
              ⚠ ERRO: {erro}
            </Text>

            <TouchableOpacity
              style={styles.botao}
              onPress={carregaHeroes}
            >
              <Text style={styles.botaoTexto}>
                TENTAR NOVAMENTE
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {!carregando && !erro && herois.length === 0 && (
          <Text style={styles.mensagem}>
            NENHUM HERÓI ENCONTRADO.
          </Text>
        )}

        {!carregando && !erro && herois.length > 0 && (
          <FlatList
            data={herois}
            keyExtractor={(item, index) =>
              String(item.id ?? index)
            }
            renderItem={renderItem}
            showsVerticalScrollIndicator={true}
            contentContainerStyle={styles.lista}
            style={styles.flatList}
            nestedScrollEnabled={true}
          />
        )}
      </View>

      {/* RODAPÉ */}
      <View style={styles.footer}>
        <Text style={styles.footerPrincipal}>
          ANYONE CAN WEAR THE MASK.
        </Text>

        <Text style={styles.footerSecundario}>
          DESIGNED IN THE SPIDER-VERSE © 1610
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#090909',
  },

  header: {
    paddingTop: 45,
    paddingHorizontal: 25,
    paddingBottom: 20,
    backgroundColor: '#101010',
    borderBottomWidth: 2,
    borderBottomColor: '#E62429',
  },

  topText: {
    color: '#168BFF',
    fontSize: 10,
    letterSpacing: 3,
    fontWeight: 'bold',
  },

  titulo: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: '900',
    fontStyle: 'italic',
    letterSpacing: -2,
    marginTop: 10,
  },

  vermelho: {
    color: '#E62429',
  },

  subtitulo: {
    color: '#888888',
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 3,
  },

  divisor: {
    flexDirection: 'row',
    height: 4,
    marginTop: 18,
    width: 100,
  },

  divisorVermelho: {
    flex: 2,
    backgroundColor: '#E62429',
  },

  divisorAzul: {
    flex: 1,
    backgroundColor: '#168BFF',
  },

  miles: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 4,
    marginTop: 15,
  },

  conteudo: {
    flex: 1,
    minHeight: 0,
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 13,
    letterSpacing: 1,
  },

  contador: {
    color: '#168BFF',
    fontSize: 10,
    fontWeight: 'bold',
  },

  flatList: {
    flex: 1,
  },

  lista: {
    paddingBottom: 40,
  },

  card: {
    backgroundColor: '#171717',
    borderRadius: 12,
    marginBottom: 22,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#333333',
    borderLeftWidth: 4,
    borderLeftColor: '#E62429',
    elevation: 8,
  },

  cardHeader: {
    backgroundColor: '#202020',
    padding: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  numero: {
    color: '#168BFF',
    fontSize: 13,
    fontWeight: '900',
  },

  status: {
    color: '#E62429',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  foto: {
    width: '100%',
    height: 230,
    resizeMode: 'cover',
    backgroundColor: '#252525',
  },

  cardContent: {
    padding: 18,
  },

  nome: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '900',
    fontStyle: 'italic',
    textTransform: 'uppercase',
  },

  linha: {
    height: 2,
    width: 45,
    backgroundColor: '#E62429',
    marginVertical: 15,
  },

  label: {
    color: '#168BFF',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
    marginTop: 8,
    marginBottom: 5,
  },

  valor: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },

  habilidade: {
    color: '#CCCCCC',
    fontSize: 14,
    lineHeight: 22,
  },

  cardFooter: {
    backgroundColor: '#101010',
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  footerText: {
    color: '#666666',
    fontSize: 9,
    letterSpacing: 2,
    fontWeight: 'bold',
  },

  footerIcon: {
    fontSize: 18,
  },

  mensagem: {
    color: '#E62429',
    textAlign: 'center',
    marginTop: 40,
    fontWeight: 'bold',
    letterSpacing: 2,
  },

  erroBox: {
    backgroundColor: '#251010',
    padding: 20,
    borderRadius: 10,
  },

  erro: {
    color: '#FF5555',
    marginBottom: 15,
    fontWeight: 'bold',
  },

  botao: {
    backgroundColor: '#E62429',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
  },

  botaoTexto: {
    color: '#FFFFFF',
    fontWeight: '900',
    letterSpacing: 1,
  },

  footer: {
    backgroundColor: '#101010',
    padding: 13,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#292929',
  },

  footerPrincipal: {
    color: '#E62429',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 3,
  },

  footerSecundario: {
    color: '#666666',
    fontSize: 8,
    marginTop: 6,
    letterSpacing: 1,
  },

});
