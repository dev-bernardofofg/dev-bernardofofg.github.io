import clienteCelular from '@/assets/fideliza/cliente-celular.webp';
import cliente from '@/assets/fideliza/cliente.webp';
import regraCelular from '@/assets/fideliza/regra-celular.webp';
import regra from '@/assets/fideliza/regra.webp';
import relatorioCelular from '@/assets/fideliza/relatorio-celular.webp';
import relatorio from '@/assets/fideliza/relatorio.webp';
import type { StaticImageData } from 'next/image';

type Shot = { wide: StaticImageData; narrow: StaticImageData };

// Cada tela tem a versão de computador e a de celular: espremer a de
// computador no telefone deixaria o texto ilegível.
export const screenshots: Record<string, Shot> = {
	'fideliza-cliente': { wide: cliente, narrow: clienteCelular },
	'fideliza-regra': { wide: regra, narrow: regraCelular },
	'fideliza-relatorio': { wide: relatorio, narrow: relatorioCelular },
};
