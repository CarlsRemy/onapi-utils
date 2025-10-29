// test.ts
const { expect, assert } = require("chai");
const { describe, it } = require("mocha");
const { searchByName, searchByCertificate, searchByLemaCertificate , searchByRecord } = require("../src/onapi-utils");

describe('searchByName', () => {
	it("debería retornar [] para una búsqueda válida", async () => {
		const result = await searchByName("A123456");

		assert.isArray(result);
		expect(result).to.be.empty;
	});

	it("debería retornar un resultado en la búsqueda", async function () {
		const expectedResult = [
			{
				id: 0,
				serieExpediente: 2003,
				numeroExpediente: 21498,
				certificado: '164329',
				tipo: 'NO',
				subTipo: 'NO',
				texto: '"PROYECTOS DE INGENIERIA SANCHEZ.(PROISANZ)',
				clases: ' 46 ',
				aplicadoAProteger: '46-ASESORIA EN EL AREA DE LA CONSTRUCCION EN GENERAL.  ',
				expedicion: '2003-07-15T00:00:00',
				vencimiento: '2013-07-15T00:00:00',
				enTramite: false,
				titular: null,
				gestor: ' ',
				domicilio: null,
				status: 'Registro Vencido',
				tipoSigno: 'D',
				imagenes: [],
				listaClases: []
			}
		];
		this.timeout(4000); // 4 segundos
		const result = await searchByName("(proisanz)");

		expect(result).to.deep.equal(expectedResult);
	});
});

describe('searchByCertificate', async() => {
	it("debería retornar [] para una búsqueda válida", async function (){
		this.timeout(10000); // 10 segundos
		const result = await searchByCertificate("000000002");

		assert.isArray(result);
		expect(result).to.be.empty;
	})

	it("debería retornar un resultado en la búsqueda por certificado", async function () {
		const expectedResult = [{ "id": 0, "serieExpediente": 2003, "numeroExpediente": 21498, "certificado": "164329", "tipo": "NO", "subTipo": "NO", "texto": "\"PROYECTOS DE INGENIERIA SANCHEZ.(PROISANZ)", "clases": " 46 ", "aplicadoAProteger": "46-ASESORIA EN EL AREA DE LA CONSTRUCCION EN GENERAL.  ", "expedicion": "2003-07-15T00:00:00", "vencimiento": "2013-07-15T00:00:00", "enTramite": false, "titular": "ANGEL MIGUEL SANCHEZ PEREZ", "gestor": " ", "domicilio": null, "status": "Registro Vencido", "tipoSigno": "D", "imagenes": [], "listaClases": [] }]
		this.timeout(10000); // 10 segundos
		const result = await searchByCertificate("164329");
		expect(result).to.deep.equal(expectedResult);
	});
});

describe('searchByLemaCertificate', async() => {
	it("debería retornar un Resultadopara una búsqueda válida", async function (){
		this.timeout(10000); // 10 segundos
		const result = await searchByLemaCertificate("6");
		const expectedResult =    [{
        "id": 0,
        "serieExpediente": 1,
        "numeroExpediente": 6,
        "certificado": "6",
        "tipo": "MA",
        "subTipo": "PS",
        "texto": "WHITE LABEL",
        "clases": " 32 33 ",
        "aplicadoAProteger": "32-CERVEZAS..  33-VINOS, VINOS ESPUMOSOS, CIDRAS, ALCOHOLES, AGUARDIENTES, LICORES ESPIRITUOSOS DIVERSOS.  ",
        "expedicion": "1931-03-07T00:00:00",
        "vencimiento": "2031-03-07T00:00:00",
        "enTramite": false,
        "titular": "BACARDI & COMPANY LIMITED",
        "gestor": " ",
        "domicilio": "AEULESTRASSE 5",
        "status": "Registrada",
        "tipoSigno": "D",
        "imagenes": [],
        "listaClases": []
			}
		];
	
		expect(result).to.deep.equal(expectedResult);
	});
});

describe('searchByRecord', async() => {
	it("debería retornar un Resultado para una búsqueda válida", async function (){
		const expectedResult = {"id":0,"serieExpediente":2004,"numeroExpediente":49663,"certificado":"6","tipo":"DO","subTipo":"DO","texto":"VUELTA ARRIBA","clases":" 34 ","aplicadoAProteger":"34-CON CARACTER EXCLUSIVO EL TABACO EN RAMA O MANUFACTURADO QUE SE PRODUCE EN LA REGION QUE COMPRENDE, EN GENERAL, TODO EL TERRITORIO AL ESTE DE LA PROVINCIA DE PINAR DEL RIO, ES DECIR HABANA, MATANZAS, VILLA CLARA, CIENFUEGOS, SANCTI SPIRITUS, CIEGO DE AVILA, CAMAGÜEY, LAS TUNAS, GRANMA, HOLGUIN, SANTIAGO DE CUBA Y GUANTANAMO..  ","expedicion":"2005-07-14T00:00:00","vencimiento":"0001-01-01T00:00:00","enTramite":false,"titular":"EMPRESA CUBANA DEL TABACO (CUBATABACO)","gestor":"GRELDY HERNANDEZ SOSA","domicilio":"Calle Nueva No. 75 e/ Universidad y Pedroso","status":"Registrada","tipoSigno":"D","imagenes":[{"id":0,"serieExpediente":2004,"numeroExpediente":49663,"descripcionColores":null,"bytes":null,"codigoFormato":0,"mimeType":"","fileExtension":""}],"listaClases":[{"numero":34,"productos":"CON CARACTER EXCLUSIVO EL TABACO EN RAMA O MANUFACTURADO QUE SE PRODUCE EN LA REGION QUE COMPRENDE, EN GENERAL, TODO EL TERRITORIO AL ESTE DE LA PROVINCIA DE PINAR DEL RIO, ES DECIR HABANA, MATANZAS, VILLA CLARA, CIENFUEGOS, SANCTI SPIRITUS, CIEGO DE AVILA, CAMAGÜEY, LAS TUNAS, GRANMA, HOLGUIN, SANTIAGO DE CUBA Y GUANTANAMO."}]}
		this.timeout(13000); // 13 segundos
		const result = await searchByRecord("2004","49663");
	
		expect(result).to.deep.equal(expectedResult);
	});
});
