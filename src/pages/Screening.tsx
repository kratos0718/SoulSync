import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

// PHQ-9 Questions
const phq9Questions = [
  "Little interest or pleasure in doing things",
  "Feeling down, depressed, or hopeless",
  "Trouble falling or staying asleep, or sleeping too much",
  "Feeling tired or having little energy",
  "Poor appetite or overeating",
  "Feeling bad about yourself or that you are a failure or have let yourself or your family down",
  "Trouble concentrating on things, such as reading the newspaper or watching television",
  "Moving or speaking so slowly that other people could have noticed. Or the opposite - being so fidgety or restless that you have been moving around a lot more than usual",
  "Thoughts that you would be better off dead, or of hurting yourself"
];

// GAD-7 Questions
const gad7Questions = [
  "Feeling nervous, anxious, or on edge",
  "Not being able to stop or control worrying",
  "Worrying too much about different things",
  "Trouble relaxing",
  "Being so restless that it is hard to sit still",
  "Becoming easily annoyed or irritable",
  "Feeling afraid, as if something awful might happen"
];

const scaleOptions = [
  { value: '0', label: 'Not at all' },
  { value: '1', label: 'Several days' },
  { value: '2', label: 'More than half the days' },
  { value: '3', label: 'Nearly every day' }
];

const getSeverityLevel = (score: number, maxScore: number) => {
  const percentage = score / maxScore;
  if (percentage < 0.25) return 'Minimal';
  if (percentage < 0.5) return 'Mild';
  if (percentage < 0.75) return 'Moderate';
  return 'Severe';
};

const Screening = () => {
  const [currentSection, setCurrentSection] = useState<'phq9' | 'gad7' | 'results'>('phq9');
  const [phq9Answers, setPhq9Answers] = useState<Record<string, string>>({});
  const [gad7Answers, setGad7Answers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<{phq9Score: number, gad7Score: number, phq9Severity: string, gad7Severity: string} | null>(null);
  const [loading, setLoading] = useState(false);
  
  const { user } = useAuth();
  const { toast } = useToast();

  const handlePhq9Submit = () => {
    if (Object.keys(phq9Answers).length < phq9Questions.length) {
      toast({
        title: "Please answer all questions",
        description: "All PHQ-9 questions must be answered before proceeding.",
        variant: "destructive"
      });
      return;
    }
    setCurrentSection('gad7');
  };

  const handleGad7Submit = async () => {
    if (Object.keys(gad7Answers).length < gad7Questions.length) {
      toast({
        title: "Please answer all questions",
        description: "All GAD-7 questions must be answered before proceeding.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);

    // Calculate scores
    const phq9Score = Object.values(phq9Answers).reduce((sum, val) => sum + parseInt(val), 0);
    const gad7Score = Object.values(gad7Answers).reduce((sum, val) => sum + parseInt(val), 0);
    
    const phq9Severity = getSeverityLevel(phq9Score, 27); // PHQ-9 max score is 27
    const gad7Severity = getSeverityLevel(gad7Score, 21); // GAD-7 max score is 21

    // Save to database
    try {
      const { error } = await supabase
        .from('screenings')
        .insert({
          user_id: user?.id,
          phq9_score: phq9Score,
          gad7_score: gad7Score,
          phq9_severity: phq9Severity,
          gad7_severity: gad7Severity
        });

      if (error) throw error;

      setResults({ phq9Score, gad7Score, phq9Severity, gad7Severity });
      setCurrentSection('results');
      
      toast({
        title: "Screening completed",
        description: "Your results have been saved."
      });
    } catch (error) {
      toast({
        title: "Error saving results",
        description: "Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const renderQuestionSection = (
    questions: string[],
    answers: Record<string, string>,
    setAnswers: (answers: Record<string, string>) => void,
    title: string,
    description: string
  ) => (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl text-center text-primary">{title}</CardTitle>
        <p className="text-center text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {questions.map((question, index) => (
          <div key={index} className="space-y-3">
            <p className="font-medium">
              {index + 1}. Over the last 2 weeks, how often have you been bothered by {question}?
            </p>
            <RadioGroup
              value={answers[index.toString()] || ''}
              onValueChange={(value) => setAnswers({...answers, [index.toString()]: value})}
            >
              {scaleOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.value} id={`${index}-${option.value}`} />
                  <Label htmlFor={`${index}-${option.value}`} className="flex-1 cursor-pointer">
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        ))}
      </CardContent>
    </Card>
  );

  if (currentSection === 'results' && results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 p-4">
        <div className="max-w-2xl mx-auto py-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-center text-primary">Your Screening Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-4">
                  <h3 className="font-semibold text-lg mb-2">PHQ-9 (Depression)</h3>
                  <div className="text-2xl font-bold text-primary">{results.phq9Score}/27</div>
                  <div className="text-sm text-muted-foreground">Severity: {results.phq9Severity}</div>
                </Card>
                
                <Card className="p-4">
                  <h3 className="font-semibold text-lg mb-2">GAD-7 (Anxiety)</h3>
                  <div className="text-2xl font-bold text-primary">{results.gad7Score}/21</div>
                  <div className="text-sm text-muted-foreground">Severity: {results.gad7Severity}</div>
                </Card>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">What these results mean:</h4>
                <ul className="text-sm space-y-1">
                  <li>• <strong>Minimal:</strong> Little to no symptoms</li>
                  <li>• <strong>Mild:</strong> Some symptoms present</li>
                  <li>• <strong>Moderate:</strong> Symptoms may impact daily functioning</li>
                  <li>• <strong>Severe:</strong> Significant symptoms requiring professional attention</li>
                </ul>
              </div>

              {(results.phq9Severity === 'Moderate' || results.phq9Severity === 'Severe' || 
                results.gad7Severity === 'Moderate' || results.gad7Severity === 'Severe') && (
                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>Recommendation:</strong> Consider booking a session with one of our counselors 
                    for professional support and guidance.
                  </p>
                </div>
              )}

              <div className="flex justify-center space-x-4">
                <Button onClick={() => window.location.href = '/booking'}>
                  Book Counselor Session
                </Button>
                <Button variant="outline" onClick={() => window.location.href = '/chat'}>
                  Chat with AI Support
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 p-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">Mental Health Screening</h1>
          <p className="text-muted-foreground">
            Complete this confidential assessment to better understand your mental health
          </p>
        </div>

        {currentSection === 'phq9' && (
          <div>
            {renderQuestionSection(
              phq9Questions,
              phq9Answers,
              setPhq9Answers,
              'PHQ-9 Depression Screening',
              'This questionnaire helps assess symptoms of depression over the past 2 weeks.'
            )}
            <div className="flex justify-center mt-6">
              <Button onClick={handlePhq9Submit} size="lg">
                Continue to Anxiety Assessment
              </Button>
            </div>
          </div>
        )}

        {currentSection === 'gad7' && (
          <div>
            {renderQuestionSection(
              gad7Questions,
              gad7Answers,
              setGad7Answers,
              'GAD-7 Anxiety Screening',
              'This questionnaire helps assess symptoms of anxiety over the past 2 weeks.'
            )}
            <div className="flex justify-center mt-6 space-x-4">
              <Button 
                variant="outline" 
                onClick={() => setCurrentSection('phq9')}
              >
                Back to Depression Assessment
              </Button>
              <Button 
                onClick={handleGad7Submit} 
                size="lg"
                disabled={loading}
              >
                {loading ? 'Saving Results...' : 'Complete Assessment'}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Screening;