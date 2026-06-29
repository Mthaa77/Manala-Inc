import { Metadata } from 'next';
import { NotableMattersPageContent } from '@/components/pages/notable-matters-content';

export const metadata: Metadata = {
  title: 'Notable Matters | Manala & Co Incorporated',
  description: 'Landmark cases and high-stakes matters handled by Manala & Co, featuring billion-rand corporate disputes, government litigation, and regulatory breakthroughs across South Africa.',
  openGraph: {
    title: 'Notable Matters | Manala & Co Incorporated',
    description: 'Landmark cases and high-stakes matters handled by Manala & Co',
    type: 'website',
  },
};

export default function NotableMattersPage() {
  return <NotableMattersPageContent />;
}
