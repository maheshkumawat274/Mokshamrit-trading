import { useParams, Navigate } from 'react-router-dom';
import { servicesContent } from '../constants';
import ServiceLanding from '../components/services/ServiceLanding';
import { Package, Settings, Shirt, Smartphone, Leaf, Sofa, Recycle, Truck } from 'lucide-react';

const iconMap: { [key: string]: any } = {
  "scrap-trading": Recycle,
  "machinery-import": Settings,
  "clothing-apparel": Shirt,
  "merchandising": Package,
  "leather-goods": Truck,
  "electronics": Smartphone,
  "agri-commodities": Leaf,
  "furniture": Sofa,
};

const imageMap: { [key: string]: string } = {
  "scrap-trading": "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=1000",
  "machinery-import": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000",
  "clothing-apparel": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1000",
  "merchandising": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1000",
  "leather-goods": "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=1000",
  "electronics": "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=1000",
  "agri-commodities": "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1000",
  "furniture": "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1000",
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = servicesContent.find(s => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <ServiceLanding
      title={service.title}
      description={service.description}
      details={service.details || ""}
      features={service.features || []}
      icon={iconMap[service.slug] || Package}
      image={imageMap[service.slug] || "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000"}
    />
  );
}
