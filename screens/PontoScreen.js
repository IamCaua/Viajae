import React, { useState, useContext } from 'react';
import {
  View, Text, ScrollView, Image, TouchableOpacity, TextInput,
  StyleSheet, KeyboardAvoidingView, Platform,
} from 'react-native';
import { AppContext, cores, sombra } from '../AppContext';

const CORES_AVATAR = ['#0f766e', '#7c3aed', '#db2777', '#ea580c', '#2563eb'];
const corDoNome = (nome) => CORES_AVATAR[nome.length % CORES_AVATAR.length];

export default function PontoScreen() {
  const { tela, pontos, fotos: todasFotos, mensagens: todasMsgs, enviarMensagem: enviarMsg, abrirCamera } =
    useContext(AppContext);
  const ponto = pontos.find((p) => p.id === tela.id);
  const fotos = todasFotos[ponto.id] || [];
  const mensagens = todasMsgs[ponto.id] || [];
  const [autor, setAutor] = useState('');
  const [texto, setTexto] = useState('');

  const enviar = () => {
    if (!texto.trim()) return;
    enviarMsg(ponto.id, autor.trim() || 'Visitante', texto.trim());
    setTexto('');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }} keyboardShouldPersistTaps="handled">

        <View style={[s.capa, { backgroundColor: ponto.cor }]}>
          <View style={s.emojiCirculo}>
            <Text style={s.emoji}>{ponto.emoji}</Text>
          </View>
          <Text style={s.nome}>{ponto.nome}</Text>
          <View style={s.pill}>
            <Text style={s.pillTxt}>📍 {ponto.cidade}</Text>
          </View>
        </View>

        <View style={s.stats}>
          <View style={s.stat}>
            <Text style={s.statNum}>{fotos.length}</Text>
            <Text style={s.statLabel}>fotos</Text>
          </View>
          <View style={s.divisor} />
          <View style={s.stat}>
            <Text style={s.statNum}>{mensagens.length}</Text>
            <Text style={s.statLabel}>mensagens</Text>
          </View>
        </View>

        <View style={s.bloco}>
          <Text style={s.secao}>Sobre o local</Text>
          <Text style={s.desc}>{ponto.descricao}</Text>
        </View>

        <TouchableOpacity style={s.botaoCam} onPress={() => abrirCamera(ponto.id)} activeOpacity={0.85}>
          <Text style={s.botaoCamTxt}>📷  Registrar momento</Text>
        </TouchableOpacity>

        <View style={s.bloco}>
          <Text style={s.secao}>Fotos do local</Text>
          {fotos.length === 0 ? (
            <View style={s.vazioBox}>
              <Text style={{ fontSize: 30 }}>🖼️</Text>
              <Text style={s.vazio}>Nenhuma foto ainda.{'\n'}Seja o primeiro a registrar!</Text>
            </View>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {fotos.map((uri, i) => (
                <Image key={uri + i} source={{ uri }} style={s.foto} />
              ))}
            </ScrollView>
          )}
        </View>

        <View style={s.bloco}>
          <Text style={s.secao}>💬 Bate-papo</Text>
          {mensagens.length === 0 && (
            <View style={s.vazioBox}>
              <Text style={s.vazio}>Conte como foi sua visita{'\n'}ou deixe uma dica para outros turistas!</Text>
            </View>
          )}
          {mensagens.map((m) => (
            <View key={m.id} style={s.msgLinha}>
              <View style={[s.avatar, { backgroundColor: corDoNome(m.autor) }]}>
                <Text style={s.avatarTxt}>{m.autor.charAt(0).toUpperCase()}</Text>
              </View>
              <View style={s.balao}>
                <Text style={s.msgAutor}>{m.autor} <Text style={s.msgHora}>· {m.hora}</Text></Text>
                <Text style={s.msgTexto}>{m.texto}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={s.barra}>
        <TextInput style={s.inputNome} placeholder="Seu nome" placeholderTextColor={cores.textoSuave}
          value={autor} onChangeText={setAutor} />
        <TextInput style={s.inputMsg} placeholder="Escreva uma mensagem..." placeholderTextColor={cores.textoSuave}
          value={texto} onChangeText={setTexto} onSubmitEditing={enviar} />
        <TouchableOpacity style={s.enviar} onPress={enviar} activeOpacity={0.85}>
          <Text style={s.enviarTxt}>➤</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  capa: {
    alignItems: 'center', paddingTop: 24, paddingBottom: 46,
    borderBottomLeftRadius: 28, borderBottomRightRadius: 28,
  },
  emojiCirculo: {
    width: 96, height: 96, borderRadius: 48, backgroundColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center', justifyContent: 'center',
  },
  emoji: { fontSize: 52 },
  nome: { fontSize: 24, fontWeight: '800', color: cores.texto, marginTop: 12, textAlign: 'center', paddingHorizontal: 20 },
  pill: { backgroundColor: 'rgba(255,255,255,0.8)', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16, marginTop: 8 },
  pillTxt: { color: cores.primariaEscura, fontWeight: '700', fontSize: 13 },
  stats: {
    flexDirection: 'row', backgroundColor: cores.card, marginHorizontal: 16, marginTop: -26,
    borderRadius: 16, paddingVertical: 14, ...sombra,
  },
  stat: { flex: 1, alignItems: 'center' },
  statNum: { fontSize: 20, fontWeight: '800', color: cores.primaria },
  statLabel: { fontSize: 12, color: cores.textoSuave },
  divisor: { width: 1, backgroundColor: cores.borda },
  bloco: { marginHorizontal: 16, marginTop: 20 },
  secao: { fontSize: 17, fontWeight: '800', color: cores.texto, marginBottom: 8 },
  desc: { color: '#334155', lineHeight: 21 },
  botaoCam: {
    backgroundColor: cores.primaria, marginHorizontal: 16, marginTop: 20, padding: 16,
    borderRadius: 14, alignItems: 'center', ...sombra,
  },
  botaoCamTxt: { color: '#fff', fontWeight: '800', fontSize: 16 },
  vazioBox: {
    alignItems: 'center', padding: 20, backgroundColor: cores.card, borderRadius: 14,
    borderWidth: 1, borderColor: cores.borda, borderStyle: 'dashed',
  },
  vazio: { color: cores.textoSuave, textAlign: 'center', marginTop: 4, lineHeight: 20 },
  foto: { width: 150, height: 200, borderRadius: 14, marginRight: 10, backgroundColor: cores.borda },
  msgLinha: { flexDirection: 'row', marginBottom: 10 },
  avatar: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  avatarTxt: { color: '#fff', fontWeight: '800' },
  balao: {
    flex: 1, backgroundColor: cores.card, padding: 10, borderRadius: 14, borderTopLeftRadius: 4,
    ...sombra, shadowOpacity: 0.04, elevation: 1,
  },
  msgAutor: { fontWeight: '700', color: cores.primariaEscura, fontSize: 13, marginBottom: 2 },
  msgHora: { fontWeight: '400', color: cores.textoSuave, fontSize: 12 },
  msgTexto: { color: cores.texto, lineHeight: 20 },
  barra: {
    flexDirection: 'row', padding: 10, backgroundColor: cores.card, alignItems: 'center',
    borderTopWidth: 1, borderTopColor: cores.borda,
  },
  inputNome: {
    width: 84, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 9, marginRight: 6,
    backgroundColor: cores.fundo, color: cores.texto,
  },
  inputMsg: {
    flex: 1, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 9,
    backgroundColor: cores.fundo, color: cores.texto,
  },
  enviar: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: cores.primaria,
    alignItems: 'center', justifyContent: 'center', marginLeft: 6,
  },
  enviarTxt: { color: '#fff', fontSize: 16, fontWeight: '800' },
});