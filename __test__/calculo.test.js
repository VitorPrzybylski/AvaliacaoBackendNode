import { describe, it, expect } from '@jest/globals'
import ServiceCalculadora from '../src/service/calculadora.js'

describe('Soma numeros', () => {

    it("testando valor zero", () => {
        const result = ServiceCalculadora.somaNumeros(0,11)
        expect(result).toBe(11)
    })
    it("testando com 10", () => {
        const result = ServiceCalculadora.somaNumeros(10,2)
        expect(result).toBe(12)
    })
})
describe('subtrai numeros', () => {

    it("testando valor zero", () => {
        const result = ServiceCalculadora.subtraiNumeros(0,2)
        expect(result).toBe(-2)
    })
    it("testando com 10", () => {
        const result = ServiceCalculadora.subtraiNumeros(10,3)
        expect(result).toBe(7)
    })
})
describe('multiplica numeros', () => {

    it("testando valor zero", () => {
        const result = ServiceCalculadora.multiplicaNumeros(0,2)
        expect(result).toBe(0)
    })
    it("testando com 10", () => {
        const result = ServiceCalculadora.multiplicaNumeros(10,10)
        expect(result).toBe(100)
    })
})
describe('devide numeros', () => {

    it("testando valor zero", () => {
        const result = ServiceCalculadora.divideNumeros(0,5)
        expect(result).toBe(0)
    })
    it("testando com 10", () => {
        const result = ServiceCalculadora.divideNumeros(10,2)
        expect(result).toBe(5)
    })
})
describe('raiz dos numeros', () => {

    it("testando valor zero", () => {
        const result = ServiceCalculadora.raizNumeros(0)
        expect(result).toBe(0)
    })
    it("testando com 10", () => {
        const result = ServiceCalculadora.raizNumeros(10)
        expect(result).toBe(3.16)
    })
})
describe('potencia dos numeros', () => {

    it("testando valor zero", () => {
        const result = ServiceCalculadora.potenciaNumeros(0,5)
        expect(result).toBe(1)
    })
    it("testando com 10", () => {
        const result = ServiceCalculadora.potenciaNumeros(10,2)
        expect(result).toBe(100)
    })
})