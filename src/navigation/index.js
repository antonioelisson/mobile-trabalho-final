import React, { useEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import { View, Text, TextInput, TouchableOpacity, FlatList, Image, StyleSheet, ActivityIndicator, Button, Alert } from 'react-native'
import { getFilmes } from '../api/api'
import { addFilme } from '../config/db'

function Home() {
    const [query, setQuery] = useState('batman')
    const [loading, setLoading] = useState(false)
    const [items, setItems] = useState([])
    const navigation = useNavigation();

    const fetch = async (titulo) => {
        setLoading(true)
        const results = await getFilmes(titulo)
        setItems(results)
        setLoading(false)
    }

    useEffect(() => {
        fetch(query)
    }, [])

    const renderItem = ({ item }) => (
        <View style={styles.item}>
            {item.Poster && item.Poster !== 'N/A' ? (
                <Image source={{ uri: item.Poster }} style={styles.poster} />
            ) : (
                <View style={[styles.poster, styles.placeholder]} />
            )}
            <View style={styles.meta}>
                <Text style={styles.title}>{item.Title}</Text>
                <Text style={styles.year}>{item.Year}</Text>
            </View>
            <TouchableOpacity
                style={styles.saveButton}
                onPress={async () => {
                    try {
                        await addFilme(item.Title, item.Poster && item.Poster !== 'N/A' ? item.Poster : null)
                        Alert.alert('Sucesso', 'Filme salvo nos favoritos')
                    } catch (e) {
                        console.error('Erro ao salvar filme', e)
                        Alert.alert('Erro', 'Não foi possível salvar o filme')
                    }
                }}
            >
                <Text style={styles.saveButtonText}>Adicionar aos Favoritos</Text>
            </TouchableOpacity>
        </View>
    )

    return (

        <View style={styles.container}>
            <Text style={styles.appName}>Meu App de Filmes</Text>
            <View style={{ marginBottom: 12 }}>
                <Button title="Ver Favoritos" onPress={() => navigation.navigate('Favoritos')} />
            </View>

            <View style={styles.searchRow}>
                <TextInput
                    placeholder="Buscar título..."
                    value={query}
                    onChangeText={setQuery}
                    style={styles.input}
                    returnKeyType="search"
                    onSubmitEditing={() => fetch(query)}
                />
                <TouchableOpacity style={styles.button} onPress={() => fetch(query)}>
                    <Text style={styles.buttonText}>Buscar</Text>
                </TouchableOpacity>
            </View>

            {loading ? (
                <ActivityIndicator style={{ marginTop: 24 }} size="large" />
            ) : (
                <FlatList
                    data={items}
                    keyExtractor={(item) => item.imdbID}
                    renderItem={renderItem}
                    contentContainerStyle={{ paddingBottom: 24 }}
                    ListEmptyComponent={<Text style={styles.empty}>Nenhum resultado</Text>}
                />
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: '#fff' },
    appName: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
    searchRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
    input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 12, height: 40, marginRight: 8 },
    button: { backgroundColor: '#007AFF', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
    buttonText: { color: '#fff', fontWeight: '600' },
    item: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#eee', alignItems: 'center' },
    poster: { width: 64, height: 96, borderRadius: 4, backgroundColor: '#ddd' },
    placeholder: { justifyContent: 'center', alignItems: 'center' },
    meta: { marginLeft: 12, flex: 1 },
    title: { fontSize: 16, fontWeight: '600' },
    year: { color: '#666', marginTop: 4 },
    empty: { textAlign: 'center', marginTop: 24, color: '#666' }
    ,
    saveButton: { backgroundColor: '#28a745', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 },
    saveButtonText: { color: '#fff', fontWeight: '600' }
})

export default Home;