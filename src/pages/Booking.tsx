import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

interface BookingFormData {
  sessionDate: string;
  sessionTime: string;
  notes: string;
}

const timeSlots = [
  '09:00', '10:00', '11:00', '12:00', 
  '14:00', '15:00', '16:00', '17:00'
];

const Booking = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<BookingFormData>();

  const selectedTime = watch('sessionTime');

  const onSubmit = async (data: BookingFormData) => {
    if (!selectedDate) {
      toast({
        title: "Please select a date",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase
        .from('bookings')
        .insert({
          user_id: user?.id,
          session_date: selectedDate.toISOString().split('T')[0],
          session_time: data.sessionTime,
          notes: data.notes,
          status: 'pending'
        });

      if (error) throw error;

      toast({
        title: "Booking confirmed!",
        description: "Your counseling session has been scheduled. You will receive a confirmation email."
      });

      // Reset form
      setSelectedDate(new Date());
      setValue('sessionTime', '');
      setValue('notes', '');
    } catch (error) {
      toast({
        title: "Booking failed",
        description: "Please try again or contact support.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 p-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">Book Counseling Session</h1>
          <p className="text-muted-foreground">
            Schedule a confidential session with our professional counselors
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calendar Section */}
          <Card>
            <CardHeader>
              <CardTitle>Select Date</CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
                className="rounded-md border"
              />
              <p className="text-sm text-muted-foreground mt-2">
                Sessions are available Monday through Friday
              </p>
            </CardContent>
          </Card>

          {/* Booking Form */}
          <Card>
            <CardHeader>
              <CardTitle>Session Details</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <Label htmlFor="sessionTime">Select Time</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {timeSlots.map((time) => (
                      <Button
                        key={time}
                        type="button"
                        variant={selectedTime === time ? "default" : "outline"}
                        size="sm"
                        onClick={() => setValue('sessionTime', time)}
                        className="justify-center"
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                  <input
                    type="hidden"
                    {...register('sessionTime', { required: 'Please select a time slot' })}
                  />
                  {errors.sessionTime && (
                    <p className="text-sm text-destructive mt-1">{errors.sessionTime.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    {...register('notes')}
                    placeholder="Any specific concerns or topics you'd like to discuss..."
                    className="mt-1"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    This information helps your counselor prepare for the session
                  </p>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-sm mb-2">What to expect:</h4>
                  <ul className="text-xs space-y-1 text-muted-foreground">
                    <li>• Sessions are 50 minutes long</li>
                    <li>• Completely confidential and secure</li>
                    <li>• Video or phone call options available</li>
                    <li>• Cancellation allowed up to 24h before</li>
                  </ul>
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? 'Booking...' : 'Confirm Booking'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Contact Information */}
        <Card className="mt-8">
          <CardContent className="p-6 text-center">
            <h3 className="font-semibold mb-2">Need immediate support?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              If you're experiencing a mental health crisis, please don't wait for your appointment.
            </p>
            <div className="flex justify-center space-x-4">
              <Button 
                onClick={() => window.open('tel:+911234567890', '_self')}
                variant="destructive"
              >
                Call Crisis Line
              </Button>
              <Button 
                onClick={() => window.open('mailto:counsellor@college.edu', '_blank')}
                variant="outline"
              >
                Email Counselor
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Booking;