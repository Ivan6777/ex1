// Cache for Unsplash images
const imageCache: Record<string, string> = {
  'space arcade game': 'https://images.unsplash.com/photo-1598520106798-b5dfe0af5026?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMGFyY2FkZSUyMGdhbWV8ZW58MXx8fHwxNzcwNTM1MDE3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'neon racing game': 'https://images.unsplash.com/photo-1770023940293-8b14681e8cfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwcmFjaW5nJTIwZ2FtZXxlbnwxfHx8fDE3NzA1MzUwMTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'pixel dungeon game': 'https://images.unsplash.com/photo-1656532041986-45a5f7b1dc69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXhlbCUyMGR1bmdlb24lMjBnYW1lfGVufDF8fHx8MTc3MDUzNTAxOHww&ixlib=rb-4.1.0&q=80&w=1080',
  'futuristic chess game': 'https://images.unsplash.com/photo-1570989412391-bac1ffb78dd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwY2hlc3MlMjBnYW1lfGVufDF8fHx8MTc3MDUzNTAxOHww&ixlib=rb-4.1.0&q=80&w=1080',
  'rhythm music game': 'https://images.unsplash.com/photo-1627645835237-0743e52b991f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaHl0aG0lMjBtdXNpYyUyMGdhbWV8ZW58MXx8fHwxNzcwNTM1MDE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'abstract puzzle game': 'https://images.unsplash.com/photo-1611546191222-96fb7afd5af9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHB1enpsZSUyMGdhbWV8ZW58MXx8fHwxNzcwNTM1MDE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
};

export function getUnsplashImage(query: string): string {
  return imageCache[query] || 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop&q=80';
}