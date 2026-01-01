
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, 'public');

async function optimizeImages() {
    console.log('Iniciando optimización de imágenes en:', publicDir);

    try {
        const files = fs.readdirSync(publicDir);
        const pngFiles = files.filter(file => file.endsWith('.png'));

        console.log(`Encontrados ${pngFiles.length} archivos PNG para convertir.`);

        let totalSavings = 0;

        for (const file of pngFiles) {
            const inputPath = path.join(publicDir, file);
            const outputPath = path.join(publicDir, file.replace('.png', '.webp'));

            const statsBefore = fs.statSync(inputPath);

            await sharp(inputPath)
                .webp({ quality: 80, lossless: false }) // Calidad 80 es imperceptiblemente diferente pero mucho más ligero
                .toFile(outputPath);

            const statsAfter = fs.statSync(outputPath);
            const savings = statsBefore.size - statsAfter.size;
            totalSavings += savings;

            console.log(`✅ Convertido: ${file}`);
            console.log(`   Antes: ${(statsBefore.size / 1024).toFixed(2)} KB -> Ahora: ${(statsAfter.size / 1024).toFixed(2)} KB`);
            console.log(`   Ahorro: ${(savings / 1024).toFixed(2)} KB (-${((savings / statsBefore.size) * 100).toFixed(1)}%)`);

            // Opcional: Eliminar el original
            // fs.unlinkSync(inputPath); 
        }

        console.log('---------------------------------------------------');
        console.log(`🎉 Optimización completada! Ahorro total: ${(totalSavings / 1024 / 1024).toFixed(2)} MB`);

    } catch (error) {
        console.error('Error durante la optimización:', error);
    }
}

optimizeImages();
