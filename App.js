import { useState, useRef } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Platform,
  StyleSheet,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

// ---------- Tela 1: Câmera ----------
function TelaCamera({ irParaGaleria, salvarFoto, totalFotos }) {
  const [permissao, pedirPermissao] = useCameraPermissions();
  const [lado, setLado] = useState('back');
  const [cameraPronta, setCameraPronta] = useState(false);
  const [aviso, setAviso] = useState('');
  const cameraRef = useRef(null);

  // enquanto o app ainda não sabe o status da permissão
  if (!permissao) {
    return (
      <View style={styles.centro}>
        <Text style={styles.texto}>Carregando...</Text>
      </View>
    );
  }

  // tratamento do caso em que a permissão ainda não foi concedida
  if (!permissao.granted) {
    return (
      <View style={styles.centro}>
        <Text style={styles.mensagemPermissao}>
          {permissao.canAskAgain
            ? 'Precisamos da sua permissão para usar a câmera.'
            : 'Permissão da câmera negada. Ative nas configurações do aparelho para usar este recurso.'}
        </Text>

        {permissao.canAskAgain && (
          <TouchableOpacity style={styles.botao} onPress={pedirPermissao}>
            <Text style={styles.textoBotao}>Permitir câmera</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  async function tirarFoto() {
    if (!cameraRef.current || !cameraPronta) {
      setAviso('A câmera ainda está carregando. Aguarde um instante.');
      return;
    }

    try {
      const foto = await cameraRef.current.takePictureAsync({ quality: 0.5 });
      salvarFoto({
        id: Date.now().toString(),
        uri: foto.uri,
        data: new Date().toLocaleString('pt-BR'),
      });
      setAviso('Foto salva no diário!');
    } catch (erro) {
      setAviso('Não foi possível tirar a foto. Tente novamente.');
    }
  }

  function virarCamera() {
    setLado(lado === 'back' ? 'front' : 'back');
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing={lado}
        ref={cameraRef}
        onCameraReady={() => setCameraPronta(true)}
      />

      <View style={styles.barra}>
        {aviso !== '' && <Text style={styles.aviso}>{aviso}</Text>}

        <View style={styles.linhaBotoes}>
          <TouchableOpacity style={styles.botaoPequeno} onPress={virarCamera}>
            <Text style={styles.textoBotao}>Virar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botaoFoto} onPress={tirarFoto}>
            <Text style={styles.textoBotao}>Tirar foto</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botaoPequeno} onPress={irParaGaleria}>
            <Text style={styles.textoBotao}>Galeria ({totalFotos})</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

// ---------- Tela 2: Galeria ----------
function TelaGaleria({ fotos, removerFoto }) {
  return (
    <View style={styles.containerGaleria}>
      {fotos.length === 0 ? (
        <Text style={styles.vazio}>
          Nenhuma foto ainda. Volte à câmera e tire sua primeira foto.
        </Text>
      ) : (
        <FlatList
          data={fotos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Image source={{ uri: item.uri }} style={styles.imagem} />
              <View style={styles.rodapeItem}>
                <Text style={styles.textoPequeno}>{item.data}</Text>
                <TouchableOpacity onPress={() => removerFoto(item.id)}>
                  <Text style={styles.excluir}>Excluir</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

// ---------- App principal ----------
export default function App() {
  const [telaAtual, setTelaAtual] = useState('camera'); // 'camera' ou 'galeria'
  const [fotos, setFotos] = useState([]);

  function salvarFoto(foto) {
    // a mais recente aparece primeiro
    setFotos([foto, ...fotos]);
  }

  function removerFoto(id) {
    setFotos(fotos.filter((f) => f.id !== id));
  }

  return (
    <View style={styles.app}>
      {/* cabeçalho com título e botão de voltar */}
      <View style={styles.cabecalho}>
        {telaAtual === 'galeria' && (
          <TouchableOpacity onPress={() => setTelaAtual('camera')}>
            <Text style={styles.voltar}>Voltar</Text>
          </TouchableOpacity>
        )}
        <Text style={styles.tituloCabecalho}>
          {telaAtual === 'camera' ? 'Diário de Fotos' : 'Minha galeria'}
        </Text>
      </View>

      {telaAtual === 'camera' ? (
        <TelaCamera
          irParaGaleria={() => setTelaAtual('galeria')}
          salvarFoto={salvarFoto}
          totalFotos={fotos.length}
        />
      ) : (
        <TelaGaleria fotos={fotos} removerFoto={removerFoto} />
      )}
    </View>
  );
}

// ---------- Estilos ----------
const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1565c0',
    paddingTop: Platform.OS === 'ios' ? 50 : StatusBar.currentHeight || 0,
    paddingBottom: 14,
    paddingHorizontal: 16,
  },
  tituloCabecalho: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  voltar: {
    color: '#fff',
    fontSize: 16,
    marginRight: 16,
  },
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  barra: {
    backgroundColor: '#222',
    padding: 16,
  },
  linhaBotoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  mensagemPermissao: {
    fontSize: 16,
    textAlign: 'center',
    color: '#c62828',
    marginBottom: 16,
  },
  texto: {
    fontSize: 16,
    color: '#333',
  },
  botao: {
    backgroundColor: '#1565c0',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoPequeno: {
    backgroundColor: '#444',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  botaoFoto: {
    backgroundColor: '#1565c0',
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 8,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  aviso: {
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
    fontSize: 14,
  },
  containerGaleria: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  vazio: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 40,
  },
  item: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 14,
    overflow: 'hidden',
  },
  imagem: {
    width: '100%',
    height: 220,
  },
  rodapeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  textoPequeno: {
    fontSize: 13,
    color: '#666',
  },
  excluir: {
    color: '#c62828',
    fontWeight: 'bold',
  },
});