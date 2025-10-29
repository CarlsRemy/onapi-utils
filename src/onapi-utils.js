/**
 * @file onapi-utils.js
 * @description Utilidades para buscar marcas y nombres comerciales en la Oficina Nacional de la Propiedad Industrial (ONAPI) de la República Dominicana.
 * @author Carlos Ismael Ynfante Remigio
 * @since 2025-10-28
 */

const axios = require('axios');
const https = require('https');

const agent = new https.Agent({  
  rejectUnauthorized: false
});

const axiosInstance = axios.create({
	baseURL: 'https://www.onapi.gob.do/busqapi',
	timeout: 13000,
	headers: {
		'Content-Type': 'application/json; charset=utf-8',
		'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/101.0.0.0 Safari/537.36'
	},
	httpsAgent: agent 
});


const search = async (params={Type: "NO", Name:"", Subtype:"", Classes:""}) => {
	return await axiosInstance.get("/signos", { params: {
		tipo: params.Type || 'NO',
    subtipo: params.Subtype || '',
    texto: params.Name,
    clases: params.Classes || ''
  }})
	.then(async response => {
		return response.data;
	})
	.catch(error => {
		throw new Error( error.message);
	});
}

const searchCertificate = async (params={Name:"",Type: "NO", Subtype:""}) => {
	return await axiosInstance.get("/signos/porcert", { params: {
		tipo: params.Type || 'NO',
    subtipo: params.Subtype || '',
    certificado: params.Name
  }})
	.then(async response => {
		return response.data;
	})
	.catch(error => {
		console.error(error);
		throw new Error( error.message);
	});
}

const searchRecord = async (Serie ="", Numero="") => {
	return await axiosInstance.get("/signos/byexp", {
		params: {
			tipoExped: "E",
			serie: Serie,
			numero: Numero
		}
	})
	.then(async response => {
		return response.data;
	})
	.catch(error => {
		console.error(error);
		throw new Error(error.message);
	});
}

/**
 * Busca marcas o nombres comerciales en ONAPI.
 *
 * @param {string} name - Nombre a buscar (marca o nombre comercial).
 * @param {string} [subType=""] - Tipo secundario: "homolograma", "certificacion".
 * @param {string|number} [classes=""] - Clase de Niza o categorías.
 * @returns {Promise<Object>} - Resultado de la búsqueda.
 */
async function searchByName(Name ="", Subtype="", Classes=""){
	return await search({Type: "NO", Name, Subtype, Classes})
}

/**
 * Busca lemas en ONAPI.
 *
 * @param {string} Lema - Lema a buscar.
 * @param {string} [subType=""] - Tipo secundario: "homolograma", "certificacion".
 * @param {string|number} [classes=""] - Clase de Niza o categorías.
 * @returns {Promise<Object>} - Resultado de la búsqueda.
 */
async function searchByLema(Lema ="", Subtype="", Classes="") {
	return await search({Type: "MA", Lema, Subtype, Classes})
}

/** 
 * Busca certificados en ONAPI.
 *
 * @param {string} Name - Nombre a buscar (marca o nombre comercial).
 * @param {string} [subType=""] - Tipo secundario: "homolograma", "certificacion".
 * @returns {Promise<Object>} - Resultado de la búsqueda.
 */
async function searchByCertificate(Name ="", Subtype="") {
	return await searchCertificate( {Name, Type: "NO", Subtype})
}
	
/** 
 * Busca certificados de lemas en ONAPI.
 *
 * @param {string} Name - Nombre a buscar (marca o nombre comercial).
 * @param {string} [subType=""] - Tipo secundario: "homolograma", "certificacion".
 * @returns {Promise<Object>} - Resultado de la búsqueda.
 */
async function searchByLemaCertificate(Name ="", Subtype="") {
	return await searchCertificate( {Name, Type: "MA", Subtype})
}

/** 
 * Busca un expediente en ONAPI.
 *
 * @param {string|number} Serie - Serie del expediente.	
 * @param {string|number} Numero - Número del expediente.
 * @returns {Promise<Object>} - Resultado de la búsqueda.
 * @remarks Esta función puede tardar más de lo habitual debido a la naturaleza de la consulta.
 */

async function searchByRecord(Serie ="", Numero="") {
	return await searchRecord(Serie, Numero);
}

exports.searchByName = searchByName;
exports.searchByLema = searchByLema;
exports.searchByCertificate = searchByCertificate;
exports.searchByLemaCertificate = searchByLemaCertificate;
exports.searchByRecord = searchByRecord;

module.exports = { searchByName, searchByLema, searchByCertificate, searchByLemaCertificate, searchByRecord };