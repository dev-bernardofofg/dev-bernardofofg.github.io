import { notFound } from 'next/navigation';

// Endereço que não existe cai aqui, para usar o 404 do site e não o do Next.
export default function CatchAllPage() {
	notFound();
}
