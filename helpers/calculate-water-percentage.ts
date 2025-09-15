type IProps = {
  age: number;
  weight: number;
  height: number;
  gender: 'male' | 'female';
}

export function calculateWaterPercentage({age, weight, height, gender}: IProps) {
        // Fórmula de Watson et al. (1980) - mais precisa cientificamente
        // Referência: Watson PE, et al. Am J Clin Nutr. 1980;33(1):27-39

        let waterPercentage;
        const bmi = weight / (height * height);
        const heightCm = height * 100; // converter metros para cm

        // Calcula Água Corporal Total (TBW) usando fórmula de Watson
        let tbw; // Total Body Water em litros

        if (gender === 'male') {
            // Fórmula de Watson para homens
            tbw = 2.447 - (0.09156 * age) + (0.1074 * heightCm) + (0.3362 * weight);
        } else {
            // Fórmula de Watson para mulheres
            tbw = -2.097 + (0.1069 * heightCm) + (0.2466 * weight);
        }

        // Converte TBW para percentual (assumindo 1L = 1kg de água)
        waterPercentage = (tbw / weight) * 100;

        // Ajustes baseados em idade (valores de referência científicos)
        if (age <= 12) {
            // Crianças têm naturalmente mais água
            waterPercentage += 5;
        } else if (age <= 17) {
            // Adolescentes
            waterPercentage += 2;
        } else if (age > 60) {
            // Idosos - redução de ~0.2% por ano após 60
            waterPercentage -= (age - 60) * 0.2;
        }

        // Ajustes por composição corporal (relação inversa entre gordura e água)
        // Baseado em: quanto maior o IMC, menor o percentual de água
        if (bmi < 18.5) {
            // Baixo peso = mais água proporcionalmente
            waterPercentage += (18.5 - bmi) * 0.8;
        } else if (bmi > 25) {
            // Sobrepeso/obesidade = menos água proporcionalmente
            // Cada ponto de IMC acima de 25 reduz ~0.8-0.9% de água
            if (gender === 'male') {
                waterPercentage -= (bmi - 25) * 0.8;
            } else {
                waterPercentage -= (bmi - 25) * 0.9; // Mulheres têm mais gordura naturalmente
            }
        }

        // Limites fisiológicos baseados em evidências científicas
        // Homens: 50-75% | Mulheres: 40-70%
        let minPercentage, maxPercentage;

        if (gender === 'male') {
            if (age <= 12) {
                minPercentage = 65;
                maxPercentage = 80;
            } else if (age <= 60) {
                minPercentage = 50;
                maxPercentage = 75;
            } else {
                minPercentage = 45;
                maxPercentage = 65;
            }
        } else {
            if (age <= 12) {
                minPercentage = 63;
                maxPercentage = 78;
            } else if (age <= 60) {
                minPercentage = 40;
                maxPercentage = 70;
            } else {
                minPercentage = 35;
                maxPercentage = 60;
            }
        }

        // Garante que está dentro dos limites fisiológicos
        return Math.max(minPercentage, Math.min(maxPercentage, Math.round(waterPercentage)));
    }