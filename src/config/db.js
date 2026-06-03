import * as SQLite from "expo-sqlite";
import { Alert } from "react-native";

let db;

async function init() {
    db = await SQLite.openDatabaseAsync("app.db")
    db.execAsync(`
        CREATE TABLE IF NOT EXISTS filmes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            titulo TEXT NOT NULL,
            imagem TEXT 
        );
    `)
}

async function fetchFilmes() {
    const rows = await db.getAllAsync(`SELECT * FROM filmes ORDER BY titulo DESC`);
    return rows ?? [];
}

async function addFilme(titulo, imagem) {
    try {
        await db.runAsync(`INSERT INTO filmes (titulo, imagem) VALUES (?, ?);`, [titulo, imagem]);
    }
    catch (error) {
        Alert.alert("Erro: ", String(error))
    }
}

async function removeFilme(id) {
    try {
        await db.runAsync(`DELETE FROM filmes where id = ?`, [id]);
    }
    catch (error) {
        Alert.alert("Erro: ", String(error))
    }
}

async function clearAll() {
    try {
        await db.runAsync(`DELETE FROM filmes`);
    }
    catch (error) {
        Alert.alert("Erro: ", String(error))
    }
}


export { init, fetchFilmes, addFilme, removeFilme, clearAll };