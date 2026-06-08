import React, { useEffect, useState } from 'react'
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity, Alert } from 'react-native'
import { fetchFilmes, removeFilme } from '../config/db'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { getDetalhes } from '../api/api'

function Favoritos() {
    const [items, setItems] = useState([])

    const isFocused = useIsFocused()

    useEffect(() => {
        let mounted = true
        ;(async () => {
            try {
                const rows = await fetchFilmes()
                if (mounted) setItems(rows)
            } catch (e) {
                console.error('Erro ao carregar favoritos', e)
            }
        })()
        return () => { mounted = false }
    }, [isFocused])

    const navigation = useNavigation()

    const renderItem = ({ item }) => (
        <View style={styles.item}>
            <TouchableOpacity 
                style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }} 
                onPress={async () => {
                    try {
                        const detalhes = await getDetalhes({ title: item.titulo })
                        if (detalhes && detalhes.Response !== 'False') {
                            navigation.navigate('Detalhes', { item: detalhes })
                        } else {
                            // fallback: navigate with saved item
                            navigation.navigate('Detalhes', { item })
                        }
                    } catch (e) {
                        console.error('Erro ao buscar detalhes na navegação:', e)
                        navigation.navigate('Detalhes', { item })
                    }
                }}
                >
                {item.imagem ? (
                    <Image source={{ uri: item.imagem }} style={styles.image} />
                ) : (
                    <View style={[styles.image, styles.placeholder]} />
                )}
                <View style={{ flex: 1, marginLeft: 8 }}>
                    <Text style={styles.title}>{item.titulo}</Text>
                </View>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.removeButton}
                onPress={() => {
                    Alert.alert('Remover', 'Deseja remover este favorito?', [
                        { text: 'Cancelar', style: 'cancel' },
                        {
                            text: 'Remover',
                            style: 'destructive',
                            onPress: async () => {
                                try {
                                    await removeFilme(item.id)
                                    const rows = await fetchFilmes()
                                    setItems(rows)
                                } catch (e) {
                                    console.error('Erro ao remover favorito', e)
                                    Alert.alert('Erro', 'Não foi possível remover o favorito')
                                }
                            }
                        }
                    ])
                }}
            >
                <Text style={styles.removeButtonText}>Remover</Text>
            </TouchableOpacity>
        </View>
    )

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Favoritos</Text>
            <FlatList
                data={items}
                keyExtractor={(i) => String(i.id)}
                renderItem={renderItem}
                ListEmptyComponent={<Text style={styles.empty}>Nenhum favorito salvo</Text>}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: '#fff' },
    header: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
    item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#eee' },
    image: { width: 56, height: 84, borderRadius: 4, backgroundColor: '#ddd', marginRight: 12 },
    placeholder: { justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 16 },
    empty: { textAlign: 'center', marginTop: 24, color: '#666' }
    ,
    removeButton: { backgroundColor: '#dc3545', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6, marginLeft: 8 },
    removeButtonText: { color: '#fff', fontWeight: '600' }
})

export default Favoritos;