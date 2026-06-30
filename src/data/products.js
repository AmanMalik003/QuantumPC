export const products = [
  {
    id: 'cpu-1',
    name: 'Intel Core i9-14900K',
    category: 'cpu',
    brand: 'Intel',
    price: 589.99,
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80&w=400',
    specs: {
      socket: 'LGA1700',
      cores: 24,
      baseClock: '3.2 GHz',
      boostClock: '6.0 GHz',
      tdp: '125W'
    },
    description: 'The ultimate desktop processor for gaming and creation.',
    keywords: ['processor', 'cpu', 'intel', 'i9', '14900k'],
    isFeatured: true
  },
  {
    id: 'cpu-2',
    name: 'AMD Ryzen 7 7800X3D',
    category: 'cpu',
    brand: 'AMD',
    price: 399.00,
    image: 'https://images.unsplash.com/photo-1624701928517-44c8ac49d93c?auto=format&fit=crop&q=80&w=400',
    specs: {
      socket: 'AM5',
      cores: 8,
      baseClock: '4.2 GHz',
      boostClock: '5.0 GHz',
      tdp: '120W'
    },
    description: 'The fastest gaming processor in the world.',
    keywords: ['processor', 'cpu', 'amd', 'ryzen', '7800x3d'],
    isFeatured: true
  },
  {
    id: 'gpu-1',
    name: 'NVIDIA GeForce RTX 4090',
    category: 'gpu',
    brand: 'NVIDIA',
    price: 1599.99,
    image: 'https://images.unsplash.com/photo-1678129598285-80f4fbc51dfd?auto=format&fit=crop&q=80&w=400',
    specs: {
      vram: '24GB GDDR6X',
      length: '304mm',
      slots: 3
    },
    description: 'Beyond fast. The ultimate GPU for gamers and creators.',
    keywords: ['graphics card', 'gpu', 'video card', 'nvidia', 'rtx', '4090'],
    isFeatured: true
  },
  {
    id: 'gpu-2',
    name: 'AMD Radeon RX 7900 XTX',
    category: 'gpu',
    brand: 'AMD',
    price: 999.99,
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=400',
    specs: {
      vram: '24GB GDDR6',
      length: '287mm',
      slots: 2.5
    },
    description: 'Enthusiast-class performance and features.',
    keywords: ['graphics card', 'gpu', 'video card', 'amd', 'radeon', '7900 xtx']
  },
  {
    id: 'mb-1',
    name: 'ASUS ROG Maximus Z790 Hero',
    category: 'motherboard',
    brand: 'ASUS',
    price: 629.99,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400',
    specs: {
      socket: 'LGA1700',
      formFactor: 'ATX',
      memory: 'DDR5'
    },
    description: 'Packed with features for the ultimate Intel build.',
    keywords: ['motherboard', 'mobo', 'asus', 'rog', 'z790', 'intel motherboard']
  },
  {
    id: 'mb-2',
    name: 'GIGABYTE X670E AORUS MASTER',
    category: 'motherboard',
    brand: 'Gigabyte',
    price: 489.99,
    image: 'https://images.unsplash.com/photo-1616588236780-3f41f0b09439?auto=format&fit=crop&q=80&w=400',
    specs: {
      socket: 'AM5',
      formFactor: 'E-ATX',
      memory: 'DDR5'
    },
    description: 'Unleash the full potential of AMD Ryzen 7000 series.',
    keywords: ['motherboard', 'mobo', 'gigabyte', 'aorus', 'x670e', 'amd motherboard']
  },
  {
    id: 'ram-1',
    name: 'Corsair Dominator Platinum RGB 32GB',
    category: 'ram',
    brand: 'Corsair',
    price: 189.99,
    image: 'https://images.unsplash.com/photo-1563683075276-8f244116d405?auto=format&fit=crop&q=80&w=400',
    specs: {
      type: 'DDR5',
      speed: '6000MHz',
      modules: '2x16GB',
      rgb: true
    },
    description: 'Premium DDR5 memory with iconic styling.',
    keywords: ['ram', 'memory', 'corsair', 'ddr5', '32gb', 'rgb']
  },
  {
    id: 'case-1',
    name: 'Lian Li O11 Dynamic EVO',
    category: 'case',
    brand: 'Lian Li',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=400',
    specs: {
      formFactor: 'Mid Tower',
      maxGpuLength: '422mm',
      sidePanel: 'Tempered Glass'
    },
    description: 'The ultimate showcase PC case, now reversible.',
    keywords: ['case', 'chassis', 'cabinet', 'lian li', 'o11']
  },
  {
    id: 'psu-1',
    name: 'Corsair RM1000x',
    category: 'psu',
    brand: 'Corsair',
    price: 189.99,
    image: 'https://images.unsplash.com/photo-1597838816882-46b0dd628286?auto=format&fit=crop&q=80&w=400',
    specs: {
      wattage: '1000W',
      efficiency: '80+ Gold',
      modular: 'Fully'
    },
    description: 'Reliable power for high-end builds.',
    keywords: ['psu', 'power supply', 'corsair', '1000w']
  },
  {
    id: 'mouse-1',
    name: 'Logitech G Pro X Superlight',
    category: 'peripherals',
    brand: 'Logitech',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c3c9c?auto=format&fit=crop&q=80&w=400',
    specs: {
      type: 'Wireless',
      weight: '63g',
      sensor: 'HERO 25K'
    },
    description: 'Ultra-lightweight wireless gaming mouse designed with esports pros.',
    keywords: ['mouse', 'gaming mouse', 'wireless mouse', 'logitech', 'superlight', 'pointer'],
    isFeatured: true
  },
  {
    id: 'mouse-2',
    name: 'Razer DeathAdder V3 Pro',
    category: 'peripherals',
    brand: 'Razer',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&q=80&w=400',
    specs: {
      type: 'Wireless',
      weight: '63g',
      sensor: 'Focus Pro 30K'
    },
    description: 'Ergonomic esports mouse with top-tier optical sensor.',
    keywords: ['mouse', 'gaming mouse', 'wireless mouse', 'razer', 'deathadder']
  },
  {
    id: 'kb-1',
    name: 'Corsair K100 RGB',
    category: 'peripherals',
    brand: 'Corsair',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=400',
    specs: {
      type: 'Mechanical',
      switches: 'OPX Optical',
      size: 'Full Size'
    },
    description: 'Flagship optical-mechanical keyboard with iCUE control wheel.',
    keywords: ['keyboard', 'gaming keyboard', 'mechanical keyboard', 'corsair', 'k100', 'rgb']
  },
  {
    id: 'kb-2',
    name: 'Wooting 60HE',
    category: 'peripherals',
    brand: 'Wooting',
    price: 174.99,
    image: 'https://images.unsplash.com/photo-1605333535970-d8ab1f71dfbc?auto=format&fit=crop&q=80&w=400',
    specs: {
      type: 'Analog',
      switches: 'Lekker Linear',
      size: '60%'
    },
    description: 'Analog keyboard with rapid trigger for ultimate competitive advantage.',
    keywords: ['keyboard', 'gaming keyboard', 'mechanical keyboard', '60%', 'wooting', 'analog'],
    isFeatured: true
  },
  {
    id: 'audio-1',
    name: 'SteelSeries Arctis Nova Pro Wireless',
    category: 'peripherals',
    brand: 'SteelSeries',
    price: 349.99,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=400',
    specs: {
      type: 'Wireless Headset',
      drivers: '40mm Neodymium',
      anc: 'Active Noise Cancellation'
    },
    description: 'Premium gaming audio with dual battery system and ANC.',
    keywords: ['headset', 'headphones', 'audio', 'mic', 'wireless headset', 'steelseries']
  },
  {
    id: 'audio-2',
    name: 'HyperX QuadCast S',
    category: 'peripherals',
    brand: 'HyperX',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&q=80&w=400',
    specs: {
      type: 'USB Microphone',
      patterns: 'Stereo, Omnidirectional, Cardioid',
      lighting: 'Dynamic RGB'
    },
    description: 'Stunning USB condenser microphone perfect for streaming.',
    keywords: ['microphone', 'mic', 'audio', 'streaming', 'hyperx', 'quadcast']
  },
  {
    id: 'monitor-1',
    name: 'Alienware AW3423DW OLED',
    category: 'monitor',
    brand: 'Alienware',
    price: 1099.99,
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400',
    specs: {
      panel: 'QD-OLED',
      resolution: '3440 x 1440',
      refresh: '175Hz'
    },
    description: 'Stunning ultrawide OLED gaming monitor with infinite contrast.',
    keywords: ['monitor', 'screen', 'display', 'oled', 'alienware', 'ultrawide', '175hz'],
    isFeatured: true
  },
  {
    id: 'pc-1',
    name: 'Quantum Build: Horizon',
    category: 'pc',
    brand: 'QuantumPC',
    price: 2499.99,
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=400',
    specs: {
      cpu: 'Intel Core i7-13700K',
      gpu: 'RTX 4080',
      ram: '32GB DDR5'
    },
    description: 'A prebuilt powerhouse designed for 4K gaming and heavy productivity.',
    keywords: ['pc', 'desktop', 'prebuilt', 'gaming pc', 'computer', 'rtx 4080']
  },
  {
    id: 'pc-2',
    name: 'Quantum Build: Apex',
    category: 'pc',
    brand: 'QuantumPC',
    price: 1499.99,
    image: 'https://images.unsplash.com/photo-1600861194942-f883de0dfe96?auto=format&fit=crop&q=80&w=400',
    specs: {
      cpu: 'Ryzen 5 7600X',
      gpu: 'RTX 4070',
      ram: '16GB DDR5'
    },
    description: 'The sweet spot for 1440p gaming performance without breaking the bank.',
    keywords: ['pc', 'desktop', 'prebuilt', 'gaming pc', 'computer', 'rtx 4070']
  },
  {
    id: 'storage-1',
    name: 'Samsung 990 PRO 2TB',
    category: 'storage',
    brand: 'Samsung',
    price: 189.99,
    image: 'https://images.unsplash.com/photo-1628557044797-f21a177c37ec?auto=format&fit=crop&q=80&w=400',
    specs: {
      type: 'NVMe M.2 SSD',
      capacity: '2TB',
      speed: '7450 MB/s Read'
    },
    description: 'Blistering fast PCIe 4.0 NVMe storage for your OS and games.',
    keywords: ['ssd', 'storage', 'hard drive', 'nvme', 'm.2', 'samsung', '2tb', 'memory']
  },
  {
    id: 'storage-2',
    name: 'Seagate BarraCuda 4TB',
    category: 'storage',
    brand: 'Seagate',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1552554769-d7b8898b15d0?auto=format&fit=crop&q=80&w=400',
    specs: {
      type: 'HDD',
      capacity: '4TB',
      rpm: '5400 RPM'
    },
    description: 'Massive capacity hard disk drive for bulk media storage.',
    keywords: ['hdd', 'hard drive', 'storage', 'disk', 'seagate', '4tb']
  },
  {
    id: 'chair-1',
    name: 'Secretlab TITAN Evo',
    category: 'peripherals',
    brand: 'Secretlab',
    price: 549.99,
    image: 'https://images.unsplash.com/photo-1598550473361-9c63b7e7168d?auto=format&fit=crop&q=80&w=400',
    specs: {
      material: 'SoftWeave Plus Fabric',
      size: 'Regular',
      lumbar: '4-Way L-ADAPT'
    },
    description: 'Award-winning ergonomic gaming chair for all-day comfort.',
    keywords: ['chair', 'gaming chair', 'seat', 'furniture', 'secretlab', 'titan']
  }
];

// Helper functions for Compatibility
export const checkCompatibility = (builderParts) => {
  const issues = [];
  
  if (builderParts.cpu && builderParts.motherboard) {
    if (builderParts.cpu.specs.socket !== builderParts.motherboard.specs.socket) {
      issues.push(`Incompatible Socket: CPU uses ${builderParts.cpu.specs.socket} but Motherboard supports ${builderParts.motherboard.specs.socket}`);
    }
  }

  // Add more checks (RAM type, PSU wattage vs estimated draw) here as needed.
  
  return {
    isCompatible: issues.length === 0,
    issues
  };
};
