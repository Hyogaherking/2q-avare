import { asset } from '@/lib/utils'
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
    src: asset('/media/gallery/adoracao.jpg'),
  },
  {
    id: 'louvor',
    category: 'Louvor',
    caption: 'Louvor',
    alt: 'Ministro conduzindo a igreja em louvor, com a congregação ao fundo',
    span: 'md',
    src: asset('/media/gallery/louvor.jpg'),
  },
  {
    id: 'oracao',
    category: 'Comunhão',
    caption: 'Oração',
    alt: 'Congregação com as mãos levantadas durante um momento de oração',
    span: 'tall',
    src: asset('/media/gallery/oracao.jpg'),
  },
  {
    id: 'palavra',
    category: 'Cultos',
    caption: 'Palavra',
    alt: 'Pregação da Palavra durante a celebração',
    span: 'md',
    src: asset('/media/gallery/palavra.jpg'),
  },
  {
    id: 'familias',
    category: 'Famílias',
    caption: 'Família',
    alt: 'Uma família reunida na Festa da Cruzada da igreja',
    span: 'wide',
    src: asset('/media/gallery/familias.jpg'),
  },
  {
    id: 'jovens',
    category: 'Jovens',
    caption: 'Comunhão',
    alt: 'Um casal jovem da igreja durante a Festa da Cruzada',
    span: 'sm',
    src: asset('/media/gallery/jovens.jpg'),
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
