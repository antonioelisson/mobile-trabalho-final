import React from 'react'
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native'

function fieldOrFallback(obj, keys) {
    for (const k of keys) {
        if (obj && obj[k]) return obj[k]
    }
    return null
}

function Detalhes({ route }) {
    const { item } = route.params || {}

    const title = fieldOrFallback(item, ['Title', 'titulo'])
    const poster = fieldOrFallback(item, ['Poster', 'imagem'])
    const year = fieldOrFallback(item, ['Year', 'year'])
    const genre = fieldOrFallback(item, ['Genre', 'genre'])
    const director = fieldOrFallback(item, ['Director', 'director'])
    const actors = fieldOrFallback(item, ['Actors', 'actors'])
    const plot = fieldOrFallback(item, ['Plot', 'plot'])
    const imdbID = fieldOrFallback(item, ['imdbID', 'id'])

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>{title ?? 'Detalhes'}</Text>
            {poster ? (
                <Image source={{ uri: poster }} style={styles.poster} />
            ) : (
                <View style={styles.placeholder} />
            )}

            <View style={styles.metaRow}>
                <Text style={styles.label}>Ano:</Text>
                <Text style={styles.value}>{year ?? 'N/A'}</Text>
            </View>

            {genre ? (
                <View style={styles.metaRow}>
                    <Text style={styles.label}>Gênero:</Text>
                    <Text style={styles.value}>{genre}</Text>
                </View>
            ) : null}

            {director ? (
                <View style={styles.metaRow}>
                    <Text style={styles.label}>Direção:</Text>
                    <Text style={styles.value}>{director}</Text>
                </View>
            ) : null}

            {actors ? (
                <View style={styles.metaRow}>
                    <Text style={styles.label}>Elenco:</Text>
                    <Text style={styles.value}>{actors}</Text>
                </View>
            ) : null}

            {plot ? (
                <View style={{ width: '100%', marginTop: 12 }}>
                    <Text style={{ fontWeight: '700', marginBottom: 6 }}>Sinopse</Text>
                    <Text>{plot}</Text>
                </View>
            ) : null}

            {imdbID ? (
                <View style={styles.metaRow}>
                    <Text style={styles.label}>imdbID:</Text>
                    <Text style={styles.value}>{imdbID}</Text>
                </View>
            ) : null}

            <View style={{ height: 40 }} />
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: { padding: 16, alignItems: 'center', backgroundColor: '#fff' },
    title: { fontSize: 22, fontWeight: '700', marginBottom: 12, textAlign: 'center' },
    poster: { width: 220, height: 330, borderRadius: 6, marginBottom: 12 },
    placeholder: { width: 220, height: 330, borderRadius: 6, backgroundColor: '#ddd', marginBottom: 12 },
    meta: { width: '100%', flexDirection: 'row', marginTop: 8 },
    metaRow: { width: '100%', flexDirection: 'row', marginTop: 8 },
    label: { fontWeight: '700', marginRight: 8 },
    value: { flex: 1 }
})

export default Detalhes
