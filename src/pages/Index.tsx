import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Heart, Brain, Users, Shield } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 to-secondary/10">
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Heart className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6">
            SoulSync
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Your comprehensive mental health companion for students. 
            Professional support, AI guidance, and wellness tools - all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth">
              <Button size="lg" className="text-lg px-8 py-3">
                Get Started
              </Button>
            </Link>
            <Link to="/home">
              <Button variant="outline" size="lg" className="text-lg px-8 py-3">
                Learn More
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6 bg-white/50 rounded-lg">
            <Brain className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Mental Health Screening</h3>
            <p className="text-muted-foreground">
              Take validated PHQ-9 and GAD-7 assessments to understand your mental health
            </p>
          </div>
          <div className="text-center p-6 bg-white/50 rounded-lg">
            <Users className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Professional Support</h3>
            <p className="text-muted-foreground">
              Book sessions with licensed counselors and get the help you need
            </p>
          </div>
          <div className="text-center p-6 bg-white/50 rounded-lg">
            <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">24/7 AI Support</h3>
            <p className="text-muted-foreground">
              Chat with our AI companion for immediate support and guidance
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-primary/5 p-8 rounded-lg">
          <h2 className="text-3xl font-bold text-primary mb-4">
            Start Your Mental Wellness Journey Today
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join thousands of students who are taking control of their mental health. 
            Safe, confidential, and always available when you need support.
          </p>
          <Link to="/auth">
            <Button size="lg" className="text-lg px-8 py-3">
              Join SoulSync
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Index;
