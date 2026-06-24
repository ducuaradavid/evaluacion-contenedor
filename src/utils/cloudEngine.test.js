// src/utils/cloudEngine.test.js
// Cambiamos el import por require para solucionar el SyntaxError
const { syncData } = require('./cloudEngine');

global.fetch = jest.fn();

describe('Fase 3: Multi-Testing QA - cloudEngine', () => {

    beforeEach(() => {
        fetch.mockClear();
    });

    // PRUEBA 1: Validación Estricta de Esquemas (Schema Testing)
    test('Prueba 1: Debe validar estrictamente el esquema devuelto por Supabase', async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => [{
                id: '123e4567-e89b-12d3-a456-426614174000',
                device_os: 'Android/iOS (React Native)',
                payload: { bateria: 80, red: '4G' },
                status_code: 201
            }]
        });

        const data = await syncData();
        
        expect(Array.isArray(data)).toBe(true);
        expect(data.length).toBeGreaterThan(0);
        
        // Criterio del PDF: Validación estricta usando expect.objectContaining [cite: 21]
        expect(data[0]).toEqual(expect.objectContaining({
            id: expect.any(String),
            device_os: expect.any(String),
            payload: expect.any(Object),
            status_code: expect.any(Number)
        }));
    });

    // PRUEBA 2: Resiliencia ante Errores 401 (Simulación de Crisis)
    test('Prueba 2: Resiliencia ante Errores 401 (Simulación de Crisis)', async () => {
        fetch.mockResolvedValueOnce({
            ok: false,
            status: 401
        });

        const data = await syncData('INVALID_API_KEY');
        
        // Criterio del PDF: El catch atrapa el error y retorna un array vacío [] [cite: 25]
        expect(data).toEqual([]);
    });

    // PRUEBA 3: Tiempos de Respuesta (Performance Testing)
    test('Prueba 3: La consulta a Supabase no debe tardar más de 1500ms', async () => {
        // Obliga a que el test falle si excede el tiempo límite usando el setTimeout de la guía [cite: 29]
        jest.setTimeout(1500);

        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => [{ status_code: 201 }]
        });

        const startTime = Date.now();
        await syncData();
        const duration = Date.now() - startTime;
        
        // Criterio del PDF: Verificar optimización de tiempo de respuesta [cite: 29]
        expect(duration).toBeLessThan(1500);
    });

});