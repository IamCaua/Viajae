import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, BackHandler, StatusBar } from 'react-native';
import { AppContext, cores, topo, PALETA } from './AppContext';
import HomeScreen from './screens/HomeScreen';
import PontoScreen from './screens/PontoScreen';
import CameraScreen from './screens/CameraScreen';

const PONTOS_INICIAIS = [
  { id: '1', nome: 'Cristo Redentor', cidade: 'Rio de Janeiro', emoji: '🗿', cor: PALETA[0],
    descricao: 'Um dos maiores símbolos do Brasil, no alto do Corcovado. Vá cedo para evitar filas.' },
  { id: '2', nome: 'Pão de Açúcar', cidade: 'Rio de Janeiro', emoji: '🚡', cor: PALETA[1],
    descricao: 'Passeio de bondinho com vista incrível da baía. O pôr do sol é o melhor horário.' },
  { id: '3', nome: 'Pelourinho', cidade: 'Salvador', emoji: '🎨', cor: PALETA[2],
    descricao: 'Centro histórico colorido, com igrejas, música e muita cultura baiana.' },
  { id: '4', nome: 'Praça da Liberdade', cidade: 'Belo Horizonte', emoji: '🏛️', cor: PALETA[3],
    descricao: 'Conjunto de museus e prédios históricos cercados de jardins.' },
];

export default function App() {

  const [tela, setTela] = useState({ nome: 'home' });
  const [pontos, setPontos] = useState(PONTOS_INICIAIS);
  const [fotos, setFotos] = useState({});         
  const [mensagens, setMensagens] = useState({});

  const abrirPonto = (id) => setTela({ nome: 'ponto', id });
  const abrirCamera = (id) => setTela({ nome: 'camera', id });
  const voltar = () =>
    setTela((t) => (t.nome === 'camera' ? { nome: 'ponto', id: t.id } : { nome: 'home' }));

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (tela.nome === 'home') return false;
      voltar();
      return true;
    });
    return () => sub.remove();
  }, [tela]);

  const adicionarPonto = (nome, cidade) =>
    setPontos((p) => [
      ...p,
      {
        id: String(Date.now()), nome, cidade, emoji: '📍',
        cor: PALETA[p.length % PALETA.length],
        descricao: 'Ponto turístico adicionado por você. Registre fotos e conte como foi a visita!',
      },
    ]);

  const adicionarFoto = (pontoId, uri) =>
    setFotos((f) => ({ ...f, [pontoId]: [uri, ...(f[pontoId] || [])] }));

  const enviarMensagem = (pontoId, autor, texto) =>
    setMensagens((m) => ({
      ...m,
      [pontoId]: [
        ...(m[pontoId] || []),
        {
          id: String(Date.now()),
          autor,
          texto,
          hora: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        },
      ],
    }));

  const ponto = pontos.find((p) => p.id === tela.id);

  return (
    <AppContext.Provider
      value={{
        tela, pontos, fotos, mensagens,
        abrirPonto, abrirCamera, voltar,
        adicionarPonto, adicionarFoto, enviarMensagem,
      }}>
      <View style={s.container}>
        <StatusBar barStyle="light-content" />

        {tela.nome !== 'home' && (
          <View style={s.header}>
            <TouchableOpacity onPress={voltar} style={s.botaoVoltar} activeOpacity={0.7}>
              <Text style={s.voltarTxt}>‹</Text>
            </TouchableOpacity>
            <Text style={s.titulo} numberOfLines={1}>
              {tela.nome === 'camera' ? 'Registrar momento' : ponto.nome}
            </Text>
            <View style={{ width: 40 }} />
          </View>
        )}

        {tela.nome === 'home' && <HomeScreen />}
        {tela.nome === 'ponto' && <PontoScreen />}
        {tela.nome === 'camera' && <CameraScreen />}
      </View>
    </AppContext.Provider>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: cores.fundo },
  header: {
    backgroundColor: cores.primaria, paddingTop: topo + 6, paddingBottom: 14, paddingHorizontal: 12,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  botaoVoltar: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center', justifyContent: 'center',
  },
  voltarTxt: { color: '#fff', fontSize: 28, fontWeight: '600', marginTop: -3 },
  titulo: { color: '#fff', fontSize: 18, fontWeight: '700', flex: 1, textAlign: 'center', marginHorizontal: 8 },
});