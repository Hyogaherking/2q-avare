import type { GalleryItem } from '@/types'

/**
 * Galeria de momentos.
 *
 * Preencha `src` com o caminho da foto real (ex.: '/media/gallery/louvor.webp').
 * Enquanto o campo estiver vazio, o card exibe um placeholder identificado,
 * sem usar banco de imagens nem rostos gerados artificialmente.
 *
 * O texto de `alt` deve descrever a foto real que você adicionar.
 */
export const galleryItems: readonly GalleryItem[] = [
  {
    id: 'adoracao',
    category: 'Cultos',
    caption: 'Adoração',
    alt: 'Banda e pregador no palco durante um culto na 2ª Quadrangular de Avaré',
    span: 'lg',
    src: '/media/gallery/adoracao.jpg',
  },
  {
    id: 'louvor',
    category: 'Louvor',
    caption: 'Louvor',
    alt: 'Equipe de louvor conduzindo a igreja em canto',
    span: 'md',
  },
  {
    id: 'oracao',
    category: 'Comunhão',
    caption: 'Oração',
    alt: 'Pessoas orando juntas ao final do culto',
    span: 'tall',
  },
  {
    id: 'palavra',
    category: 'Cultos',
    caption: 'Palavra',
    alt: 'Pregação da Palavra durante a celebração',
    span: 'md',
    src: '/media/gallery/palavra.jpg',
  },
  {
    id: 'familias',
    category: 'Famílias',
    caption: 'Família',
    alt: 'Famílias reunidas na entrada da igreja',
    span: 'wide',
  },
  {
    id: 'jovens',
    category: 'Jovens',
    caption: 'Comunhão',
    alt: 'Jovens conversando após o culto',
    span: 'sm',
  },
  {
    id: 'criancas',
    category: 'Crianças',
    caption: 'Crianças',
    alt: 'Crianças participando de uma atividade na igreja',
    span: 'sm',
  },
  {
    id: 'servico',
    category: 'Comunhão',
    caption: 'Serviço',
    alt: 'Voluntários servindo na recepção da igreja',
    span: 'md',
  },
]

export const galleryCategories: readonly string[] = Array.from(
  new Set(galleryItems.map((item) => item.category)),
)
