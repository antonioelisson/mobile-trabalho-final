
const URL = 'https://www.omdbapi.com'
const API_KEY = '84667d4f'

async function fetchJson(url) {
    const res = await fetch(url)
    return await res.json()
}

export const getFilmes = async (titulo) => {
    if (!titulo) return []
    try {
        const single = await fetchJson(`${URL}/?t=${encodeURIComponent(titulo)}&plot=full&apikey=${API_KEY}`)
        return single && single.Response !== 'False' ? [single] : []
    } catch (error) {
        console.error('Erro ao buscar filmes: ', error)
        return []
    }
}

export const getDetalhes = async ({ title } = {}) => {
    if (!title) return null
    try {
        const data = await fetchJson(`${URL}/?t=${encodeURIComponent(title)}&plot=full&apikey=${API_KEY}`)
        return data && data.Response !== 'False' ? data : null
    } catch (error) {
        console.error('Erro ao buscar detalhes:', error)
        return null
    }
}
