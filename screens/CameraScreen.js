import React, { useRef, useState, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { AppContext, cores } from '../AppContext';

export default function CameraScreen() {
  const { tela, pontos, adicionarFoto, voltar } = useContext(AppContext);
  const nomePonto = pontos.find((p) => p.id === tela.id).nome;
  const onCancelar = voltar;
  const onSalvar = (uri) => {
    adicionarFoto(tela.id, uri);
    voltar();
  };
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState('back');
  const [previa, setPrevia] = useState(null);
  const camRef = useRef(null);

 
  if (!permission) return <View style={s.centro}><Text style={s.carregando}>Carregando...</Text></View>;

 
  if (!permission.granted) {
    return (
      <View style={s.centro}>
        <View style={s.iconeCirculo}><Text style={{ fontSize: 44 }}>📷</Text></View>
        <Text style={s.avisoTitulo}>Acesso à câmera</Text>
        <Text style={s.aviso}>
          Precisamos da sua permissão para usar a câmera e registrar seus momentos em {nomePonto}.
        </Text>
        <TouchableOpacity style={s.botao} onPress={requestPermission} activeOpacity={0.85}>
          <Text style={s.botaoTxt}>Permitir câmera</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onCancelar} style={{ marginTop: 14 }}>
          <Text style={s.link}>Voltar sem tirar foto</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const tirarFoto = async () => {
    try {
      const foto = await camRef.current.takePictureAsync();
      setPrevia(foto.uri);
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível tirar a foto. Tente novamente.');
    }
  };

  if (previa) {
    return (
      <View style={s.container}>
        <Image source={{ uri: previa }} style={{ flex: 1 }} resizeMode="contain" />
        <View style={s.rodape}>
          <TouchableOpacity style={s.botaoSec} onPress={() => setPrevia(null)} activeOpacity={0.85}>
            <Text style={s.botaoTxt}>↺ Tirar outra</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.botao, { flex: 1, marginLeft: 12 }]} onPress={() => onSalvar(previa)} activeOpacity={0.85}>
            <Text style={s.botaoTxt}>✓ Salvar em {nomePonto}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={s.container}>
      <View style={{ flex: 1 }}>
        <CameraView ref={camRef} style={StyleSheet.absoluteFill} facing={facing} />

        <View style={s.overlay} pointerEvents="none">
          <View style={s.dica}>
            <Text style={s.dicaTxt}>📍 {nomePonto}</Text>
          </View>
          <View style={s.moldura}>
            <View style={[s.canto, s.cantoTL]} />
            <View style={[s.canto, s.cantoTR]} />
            <View style={[s.canto, s.cantoBL]} />
            <View style={[s.canto, s.cantoBR]} />
          </View>
        </View>
      </View>

      <View style={s.rodape}>
        <TouchableOpacity style={s.lado} onPress={() => setFacing((f) => (f === 'back' ? 'front' : 'back'))} activeOpacity={0.8}>
          <View style={s.botaoRedondo}><Text style={{ fontSize: 22 }}>🔄</Text></View>
          <Text style={s.ladoTxt}>Virar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={tirarFoto} activeOpacity={0.8} style={s.disparoBorda}>
          <View style={s.disparo} />
        </TouchableOpacity>

        <TouchableOpacity style={s.lado} onPress={onCancelar} activeOpacity={0.8}>
          <View style={s.botaoRedondo}><Text style={{ fontSize: 22 }}>✕</Text></View>
          <Text style={s.ladoTxt}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const TAM = 26;
const ESP = 4;

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 28 },
  carregando: { color: cores.textoSuave },
  iconeCirculo: {
    width: 96, height: 96, borderRadius: 48, backgroundColor: cores.primariaClara,
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
  },
  avisoTitulo: { fontSize: 22, fontWeight: '800', color: cores.texto, marginBottom: 8 },
  aviso: { textAlign: 'center', fontSize: 15, color: cores.textoSuave, lineHeight: 22, marginBottom: 22 },
  link: { color: cores.primaria, fontWeight: '600', textDecorationLine: 'underline' },
  overlay: { ...StyleSheet.absoluteFillObject, alignItems: 'center', paddingTop: 16 },
  dica: { backgroundColor: 'rgba(0,0,0,0.55)', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16 },
  dicaTxt: { color: '#fff', fontWeight: '700', fontSize: 13 },
  moldura: { position: 'absolute', top: '18%', bottom: '14%', left: '10%', right: '10%' },
  canto: { position: 'absolute', width: TAM, height: TAM, borderColor: '#fff' },
  cantoTL: { top: 0, left: 0, borderTopWidth: ESP, borderLeftWidth: ESP, borderTopLeftRadius: 8 },
  cantoTR: { top: 0, right: 0, borderTopWidth: ESP, borderRightWidth: ESP, borderTopRightRadius: 8 },
  cantoBL: { bottom: 0, left: 0, borderBottomWidth: ESP, borderLeftWidth: ESP, borderBottomLeftRadius: 8 },
  cantoBR: { bottom: 0, right: 0, borderBottomWidth: ESP, borderRightWidth: ESP, borderBottomRightRadius: 8 },
  rodape: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around',
    paddingVertical: 18, paddingHorizontal: 16, backgroundColor: '#000',
  },
  lado: { width: 72, alignItems: 'center' },
  ladoTxt: { color: '#cbd5e1', fontSize: 12, marginTop: 4 },
  botaoRedondo: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center', justifyContent: 'center',
  },
  disparoBorda: {
    width: 80, height: 80, borderRadius: 40, borderWidth: 4, borderColor: '#fff',
    alignItems: 'center', justifyContent: 'center',
  },
  disparo: { width: 62, height: 62, borderRadius: 31, backgroundColor: '#fff' },
  botao: { backgroundColor: cores.primaria, paddingVertical: 14, paddingHorizontal: 22, borderRadius: 14, alignItems: 'center' },
  botaoSec: { backgroundColor: '#334155', paddingVertical: 14, paddingHorizontal: 18, borderRadius: 14, alignItems: 'center' },
  botaoTxt: { color: '#fff', fontWeight: '700', fontSize: 15 },
});