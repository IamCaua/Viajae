import React, { useState, useMemo, useContext } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, TextInput, ScrollView, StyleSheet, Alert,
} from 'react-native';
import { AppContext, cores, sombra, topo } from '../AppContext';

export default function HomeScreen() {
  const { pontos, fotos, mensagens, adicionarPonto, abrirPonto } = useContext(AppContext);
  const [busca, setBusca] = useState('');
  const [cidadeSel, setCidadeSel] = useState('Todas');
  const [formAberto, setFormAberto] = useState(false);
  const [nome, setNome] = useState('');
  const [cidade, setCidade] = useState('');

  const cidades = useMemo(() => ['Todas', ...new Set(pontos.map((p) => p.cidade))], [pontos]);

  const filtrados = pontos.filter((p) => {
    const okCidade = cidadeSel === 'Todas' || p.cidade === cidadeSel;
    const q = busca.trim().toLowerCase();
    const okBusca = !q || p.nome.toLowerCase().includes(q) || p.cidade.toLowerCase().includes(q);
    return okCidade && okBusca;
  });

  const totalFotos = Object.values(fotos).reduce((a, l) => a + l.length, 0);

  const salvar = () => {
    if (!nome.trim() || !cidade.trim()) {
      Alert.alert('Atenção', 'Informe o nome do ponto e a cidade.');
      return;
    }
    adicionarPonto(nome.trim(), cidade.trim());
    setNome('');
    setCidade('');
    setFormAberto(false);
  };

  const Header = (
    <View>
      <View style={s.hero}>
        <View style={s.marca}>
          <View style={s.marcaLogo}><Text style={{ fontSize: 20 }}>🧭</Text></View>
          <Text style={s.marcaNome}>Viajaê</Text>
        </View>
        <Text style={s.olaTxt}>Bem-vindo(a)! 👋</Text>
        <Text style={s.heroTitulo}>Descubra a cidade{'\n'}ponto a ponto</Text>
        <View style={s.buscaBox}>
          <Text style={{ fontSize: 16 }}>🔍</Text>
          <TextInput
            style={s.buscaInput}
            placeholder="Buscar ponto turístico ou cidade"
            placeholderTextColor={cores.textoSuave}
            value={busca}
            onChangeText={setBusca}
          />
        </View>
      </View>

      <View style={s.stats}>
        <View style={s.stat}>
          <Text style={s.statNum}>{pontos.length}</Text>
          <Text style={s.statLabel}>pontos</Text>
        </View>
        <View style={s.divisor} />
        <View style={s.stat}>
          <Text style={s.statNum}>{totalFotos}</Text>
          <Text style={s.statLabel}>fotos</Text>
        </View>
        <View style={s.divisor} />
        <View style={s.stat}>
          <Text style={s.statNum}>{cidades.length - 1}</Text>
          <Text style={s.statLabel}>cidades</Text>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.chips}
        contentContainerStyle={{ paddingHorizontal: 16 }}>
        {cidades.map((c) => {
          const ativo = c === cidadeSel;
          return (
            <TouchableOpacity key={c} onPress={() => setCidadeSel(c)} activeOpacity={0.8}
              style={[s.chip, ativo && s.chipAtivo]}>
              <Text style={[s.chipTxt, ativo && s.chipTxtAtivo]}>{c}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <Text style={s.secao}>Pontos turísticos</Text>
    </View>
  );

  const Footer = (
    <View style={s.form}>
      <TouchableOpacity onPress={() => setFormAberto(!formAberto)} activeOpacity={0.8}>
        <Text style={s.formToggle}>{formAberto ? '✕ Cancelar' : '＋ Adicionar novo ponto'}</Text>
      </TouchableOpacity>
      {formAberto && (
        <View style={{ marginTop: 12 }}>
          <TextInput style={s.input} placeholder="Nome do ponto" placeholderTextColor={cores.textoSuave}
            value={nome} onChangeText={setNome} />
          <TextInput style={s.input} placeholder="Cidade" placeholderTextColor={cores.textoSuave}
            value={cidade} onChangeText={setCidade} />
          <TouchableOpacity style={s.botao} onPress={salvar} activeOpacity={0.85}>
            <Text style={s.botaoTxt}>Salvar ponto</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  return (
    <FlatList
      data={filtrados}
      keyExtractor={(i) => i.id}
      ListHeaderComponent={Header}
      ListFooterComponent={Footer}
      ListEmptyComponent={
        <View style={s.vazio}>
          <Text style={{ fontSize: 40 }}>🧭</Text>
          <Text style={s.vazioTxt}>Nenhum ponto encontrado.</Text>
        </View>
      }
      contentContainerStyle={{ paddingBottom: 40 }}
      renderItem={({ item }) => {
        const nFotos = (fotos[item.id] || []).length;
        const nMsgs = (mensagens[item.id] || []).length;
        return (
          <TouchableOpacity style={s.card} onPress={() => abrirPonto(item.id)} activeOpacity={0.85}>
            <View style={[s.tile, { backgroundColor: item.cor }]}>
              <Text style={s.emoji}>{item.emoji}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.nome} numberOfLines={1}>{item.nome}</Text>
              <Text style={s.cidade}>📍 {item.cidade}</Text>
              <View style={s.badges}>
                <Text style={s.badge}>📷 {nFotos}</Text>
                <Text style={s.badge}>💬 {nMsgs}</Text>
              </View>
            </View>
            <Text style={s.seta}>›</Text>
          </TouchableOpacity>
        );
      }}
    />
  );
}

const s = StyleSheet.create({
  hero: {
    backgroundColor: cores.primaria, paddingTop: topo + 12, paddingHorizontal: 20, paddingBottom: 56,
    borderBottomLeftRadius: 28, borderBottomRightRadius: 28,
  },
  marca: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  marcaLogo: {
    width: 36, height: 36, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center', marginRight: 10,
  },
  marcaNome: { color: '#fff', fontSize: 24, fontWeight: '800', letterSpacing: 0.5 },
  olaTxt: { color: cores.primariaClara, fontSize: 14, fontWeight: '600' },
  heroTitulo: { color: '#fff', fontSize: 28, fontWeight: '800', marginTop: 4, lineHeight: 34 },
  buscaBox: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14,
    paddingHorizontal: 14, marginTop: 18,
  },
  buscaInput: { flex: 1, paddingVertical: 12, paddingLeft: 8, color: cores.texto },
  stats: {
    flexDirection: 'row', backgroundColor: cores.card, marginHorizontal: 16, marginTop: -30,
    borderRadius: 16, paddingVertical: 14, ...sombra,
  },
  stat: { flex: 1, alignItems: 'center' },
  statNum: { fontSize: 20, fontWeight: '800', color: cores.primaria },
  statLabel: { fontSize: 12, color: cores.textoSuave },
  divisor: { width: 1, backgroundColor: cores.borda },
  chips: { marginTop: 16 },
  chip: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: cores.card,
    marginRight: 8, borderWidth: 1, borderColor: cores.borda,
  },
  chipAtivo: { backgroundColor: cores.primaria, borderColor: cores.primaria },
  chipTxt: { color: cores.texto, fontWeight: '600', fontSize: 13 },
  chipTxtAtivo: { color: '#fff' },
  secao: { fontSize: 18, fontWeight: '800', color: cores.texto, marginHorizontal: 16, marginTop: 20, marginBottom: 10 },
  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: cores.card, marginHorizontal: 16,
    marginBottom: 12, padding: 12, borderRadius: 16, ...sombra,
  },
  tile: { width: 64, height: 64, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  emoji: { fontSize: 32 },
  nome: { fontSize: 16, fontWeight: '700', color: cores.texto },
  cidade: { color: cores.textoSuave, fontSize: 13, marginTop: 2 },
  badges: { flexDirection: 'row', marginTop: 6 },
  badge: {
    fontSize: 12, color: cores.primariaEscura, backgroundColor: cores.primariaClara,
    paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, marginRight: 6, overflow: 'hidden',
  },
  seta: { fontSize: 28, color: '#cbd5e1', marginLeft: 6 },
  vazio: { alignItems: 'center', padding: 30 },
  vazioTxt: { color: cores.textoSuave, marginTop: 8 },
  form: {
    backgroundColor: cores.card, marginHorizontal: 16, marginTop: 4, padding: 16, borderRadius: 16,
    borderWidth: 1, borderColor: cores.borda, borderStyle: 'dashed',
  },
  formToggle: { color: cores.primaria, fontWeight: '700', textAlign: 'center', fontSize: 15 },
  input: {
    borderWidth: 1, borderColor: cores.borda, borderRadius: 10, padding: 12, marginBottom: 10,
    backgroundColor: cores.fundo, color: cores.texto,
  },
  botao: { backgroundColor: cores.primaria, padding: 14, borderRadius: 12, alignItems: 'center' },
  botaoTxt: { color: '#fff', fontWeight: '700', fontSize: 15 },
});