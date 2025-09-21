import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import { Brain, Calendar, MessageCircle, Phone, FileText, Heart } from 'lucide-react';

interface MotivationalQuote {
  id: string;
  quote: string;
  author: string;
}

const Home = () => {
  const [quote, setQuote] = useState<MotivationalQuote | null>(null);

  useEffect(() => {
    const fetchRandomQuote = async () => {
      const { data, error } = await supabase
        .from('motivational_quotes')
        .select('*');
      
      if (data && data.length > 0) {
        const randomQuote = data[Math.floor(Math.random() * data.length)];
        setQuote(randomQuote);
      }
    };

    fetchRandomQuote();
  }, []);

  const menuItems = [
    {
      title: 'Take Assessment',
      description: 'PHQ-9 & GAD-7 Mental Health Screening',
      icon: Brain,
      link: '/screening',
      color: 'bg-blue-50 border-blue-200 hover:bg-blue-100'
    },
    {
      title: 'Chat with AI',
      description: 'Get instant support from our AI counselor',
      icon: MessageCircle,
      link: '/chat',
      color: 'bg-green-50 border-green-200 hover:bg-green-100'
    },
    {
      title: 'Book Session',
      description: 'Schedule a session with a professional counselor',
      icon: Calendar,
      link: '/booking',
      color: 'bg-purple-50 border-purple-200 hover:bg-purple-100'
    },
    {
      title: 'Profile',
      description: 'Manage your profile and preferences',
      icon: FileText,
      link: '/profile',
      color: 'bg-orange-50 border-orange-200 hover:bg-orange-100'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4">
            Your Mind Matters
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Welcome to SoulSync - Your personal mental health companion. 
            Take care of your mental wellness with professional support and tools.
          </p>
          
          {/* Welcoming Image Placeholder */}
          <div className="w-full max-w-md mx-auto mb-8 h-64 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Heart className="h-16 w-16 text-primary mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Peaceful Mind, Healthy Life</p>
            </div>
          </div>
        </div>

        {/* Motivational Quote Section */}
        {quote && (
          <Card className="mb-12 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
            <CardContent className="p-6 text-center">
              <blockquote className="text-lg italic text-foreground mb-2">
                "{quote.quote}"
              </blockquote>
              <cite className="text-sm text-muted-foreground">
                - {quote.author}
              </cite>
            </CardContent>
          </Card>
        )}

        {/* Action Buttons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {menuItems.map((item) => (
            <Link key={item.title} to={item.link}>
              <Card className={`${item.color} transition-all duration-200 hover:shadow-lg cursor-pointer h-full`}>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-white rounded-lg shadow-sm">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Emergency Contact Section */}
        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-6 text-center">
            <Phone className="h-8 w-8 text-red-600 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-red-800 mb-2">
              Need Immediate Help?
            </h3>
            <p className="text-sm text-red-700 mb-4">
              If you're in crisis or having thoughts of self-harm, please reach out immediately.
            </p>
            <Button 
              onClick={() => window.open('tel:+911234567890', '_self')}
              className="bg-red-600 hover:bg-red-700"
            >
              Call Counselor Now
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Home;