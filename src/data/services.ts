export interface Video {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  duration: string;
  category: string;
}

export interface Service {
  id: string;
  title: string;
  category: 'education' | 'healthcare' | 'agriculture' | 'travel' | 'living';
  description: string;
  provider: string;
  duration: string;
  requirements: string[];
  benefits: string[];
  videos?: Video[];
}

export const services: Service[] = [
  {
    id: '1',
    title: 'Digital Literacy Program',
    category: 'education',
    description: 'Learn basic computer and smartphone skills essential for modern life.',
    provider: 'Village Education Center',
    duration: '4 weeks',
    requirements: ['Basic reading ability', 'Access to smartphone or computer'],
    benefits: ['Digital banking skills', 'Online government services access', 'Communication skills'],
    videos: [
      {
        id: 'edu-1',
        title: 'Introduction to Smartphones',
        description: 'Learn the basics of using a smartphone effectively',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail: 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=300',
        duration: '15:30',
        category: 'Digital Literacy'
      },
      {
        id: 'edu-2',
        title: 'Online Banking Made Simple',
        description: 'Safe and secure online banking for beginners',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail: 'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=300',
        duration: '12:45',
        category: 'Digital Literacy'
      },
      {
        id: 'edu-3',
        title: 'Government Services Online',
        description: 'Access government services from your phone',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=300',
        duration: '18:20',
        category: 'Digital Literacy'
      }
    ]
  },
  {
    id: '2',
    title: 'Adult Education Classes',
    category: 'education',
    description: 'Basic literacy and numeracy classes for adults.',
    provider: 'Community Learning Center',
    duration: '6 months',
    requirements: ['Regular attendance', 'Commitment to learning'],
    benefits: ['Reading and writing skills', 'Basic mathematics', 'Confidence building'],
    videos: [
      {
        id: 'edu-4',
        title: 'Mathematics Basics',
        description: 'Fundamental math concepts for daily life',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail: 'https://images.pexels.com/photos/3729557/pexels-photo-3729557.jpeg?auto=compress&cs=tinysrgb&w=300',
        duration: '25:15',
        category: 'Adult Education'
      },
      {
        id: 'edu-5',
        title: 'English Communication Skills',
        description: 'Improve your speaking and writing in English',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail: 'https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg?auto=compress&cs=tinysrgb&w=300',
        duration: '22:30',
        category: 'Adult Education'
      }
    ]
  },
  {
    id: '3',
    title: 'Skill Development Workshop',
    category: 'education',
    description: 'Learn practical skills for employment and entrepreneurship.',
    provider: 'Skill Development Institute',
    duration: '3 months',
    requirements: ['Basic education', 'Interest in learning new skills'],
    benefits: ['Employable skills', 'Entrepreneurship knowledge', 'Certificate completion'],
    videos: [
      {
        id: 'edu-6',
        title: 'Basic Tailoring Techniques',
        description: 'Learn sewing and tailoring skills for income generation',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail: 'https://images.pexels.com/photos/3738673/pexels-photo-3738673.jpeg?auto=compress&cs=tinysrgb&w=300',
        duration: '35:45',
        category: 'Skill Development'
      },
      {
        id: 'edu-7',
        title: 'Small Business Management',
        description: 'Essential skills for running a small business',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300',
        duration: '28:10',
        category: 'Skill Development'
      }
    ]
  },
  {
    id: '4',
    title: 'Telemedicine Consultation',
    category: 'healthcare',
    description: 'Connect with qualified doctors through video calls.',
    provider: 'Rural Health Network',
    duration: '30 minutes per session',
    requirements: ['Smartphone with internet', 'Basic health information'],
    benefits: ['Expert medical advice', 'Prescription services', 'Follow-up consultations']
  },
  {
    id: '5',
    title: 'Health Awareness Programs',
    category: 'healthcare',
    description: 'Educational programs on preventive healthcare and wellness.',
    provider: 'Public Health Department',
    duration: '2 hours per session',
    requirements: ['None'],
    benefits: ['Disease prevention knowledge', 'Healthy lifestyle tips', 'Community health awareness']
  },
  {
    id: '6',
    title: 'Medicine Delivery Service',
    category: 'healthcare',
    description: 'Get prescribed medicines delivered to your doorstep.',
    provider: 'Village Pharmacy Network',
    duration: 'Same day delivery',
    requirements: ['Valid prescription', 'Delivery address'],
    benefits: ['Convenient medicine access', 'Quality assurance', 'Emergency medicine supply']
  },
  {
    id: '7',
    title: 'Modern Farming Techniques',
    category: 'agriculture',
    description: 'Learn sustainable and efficient farming methods.',
    provider: 'Agricultural Extension Office',
    duration: '8 weeks',
    requirements: ['Farming experience', 'Land ownership or access'],
    benefits: ['Increased crop yield', 'Sustainable practices', 'Cost reduction'],
    videos: [
      {
        id: 'agri-1',
        title: 'Soil Testing and Preparation',
        description: 'Learn how to test and prepare soil for optimal crop growth',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail: 'https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=300',
        duration: '20:15',
        category: 'Modern Farming'
      },
      {
        id: 'agri-2',
        title: 'Organic Fertilizer Making',
        description: 'Create effective organic fertilizers from farm waste',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail: 'https://images.pexels.com/photos/1595108/pexels-photo-1595108.jpeg?auto=compress&cs=tinysrgb&w=300',
        duration: '18:30',
        category: 'Modern Farming'
      },
      {
        id: 'agri-3',
        title: 'Water Conservation Techniques',
        description: 'Efficient irrigation and water management methods',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail: 'https://images.pexels.com/photos/1595105/pexels-photo-1595105.jpeg?auto=compress&cs=tinysrgb&w=300',
        duration: '22:45',
        category: 'Modern Farming'
      },
      {
        id: 'agri-4',
        title: 'Pest Control Without Chemicals',
        description: 'Natural and organic pest control methods',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail: 'https://images.pexels.com/photos/1595107/pexels-photo-1595107.jpeg?auto=compress&cs=tinysrgb&w=300',
        duration: '16:20',
        category: 'Modern Farming'
      }
    ]
  },
  {
    id: '8',
    title: 'Agricultural Loan Assistance',
    category: 'agriculture',
    description: 'Get help with agricultural loans and subsidies.',
    provider: 'Rural Development Bank',
    duration: '1-2 weeks processing',
    requirements: ['Land documents', 'Identity proof', 'Income certificate'],
    benefits: ['Low interest rates', 'Flexible repayment', 'Government subsidies'],
    videos: [
      {
        id: 'agri-5',
        title: 'Understanding Agricultural Loans',
        description: 'Types of agricultural loans and their benefits',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=300',
        duration: '14:25',
        category: 'Loan Assistance'
      },
      {
        id: 'agri-6',
        title: 'Loan Application Process',
        description: 'Step-by-step guide to applying for agricultural loans',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300',
        duration: '19:10',
        category: 'Loan Assistance'
      }
    ]
  },
  {
    id: '9',
    title: 'Crop Insurance Program',
    category: 'agriculture',
    description: 'Protect your crops against natural disasters and losses.',
    provider: 'National Insurance Company',
    duration: 'Annual coverage',
    requirements: ['Crop cultivation proof', 'Land ownership documents'],
    benefits: ['Risk protection', 'Financial security', 'Government support']
  },
  {
    id: '10',
    title: 'Bus Booking Service',
    category: 'travel',
    description: 'Book bus tickets online for intercity and interstate travel.',
    provider: 'State Transport Corporation',
    duration: 'Instant booking',
    requirements: ['Valid ID', 'Mobile number'],
    benefits: ['Advance booking', 'Seat selection', 'Digital tickets']
  },
  {
    id: '11',
    title: 'Train Reservation Help',
    category: 'travel',
    description: 'Assistance with train ticket booking and reservations.',
    provider: 'Railway Booking Center',
    duration: '15 minutes per booking',
    requirements: ['Identity proof', 'Travel details'],
    benefits: ['Confirmed reservations', 'Cancellation support', 'Tatkal booking']
  },
  {
    id: '12',
    title: 'Local Transport Information',
    category: 'travel',
    description: 'Information about local buses, auto-rickshaws, and shared vehicles.',
    provider: 'Local Transport Authority',
    duration: 'Real-time updates',
    requirements: ['None'],
    benefits: ['Route information', 'Fare details', 'Schedule updates']
  },
  {
    id: '13',
    title: 'Housing Scheme Registration',
    category: 'living',
    description: 'Register for government housing schemes and subsidies.',
    provider: 'Housing Development Authority',
    duration: '2-3 weeks processing',
    requirements: ['Income certificate', 'Family details', 'Land documents'],
    benefits: ['Subsidized housing', 'Low-interest loans', 'Government support']
  },
  {
    id: '14',
    title: 'Utility Bill Payments',
    category: 'living',
    description: 'Pay electricity, water, and gas bills online.',
    provider: 'Utility Service Providers',
    duration: 'Instant payment',
    requirements: ['Bill details', 'Payment method'],
    benefits: ['Convenient payments', 'Payment history', 'Due date reminders']
  },
  {
    id: '15',
    title: 'Legal Aid Services',
    category: 'living',
    description: 'Free legal consultation and assistance for rural residents.',
    provider: 'Legal Aid Society',
    duration: '1 hour consultation',
    requirements: ['Income certificate', 'Case details'],
    benefits: ['Free legal advice', 'Document preparation', 'Court representation']
  }
];