'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { db, storage } from '@/lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

const settingsSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  title: z.string().min(2, 'Title must be at least 2 characters.'),
  mandate: z.string().min(50, 'Investment mandate should be at least 50 characters to be effective for AI analysis.'),
  avatarUrl: z.string().url().optional().or(z.literal('')),
});

type SettingsFormValues = z.infer<typeof settingsSchema>;

const SETTINGS_DOC_ID = 'user-profile';

export function SettingsForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      name: '',
      title: '',
      mandate: '',
      avatarUrl: '',
    },
  });

  const currentAvatarUrl = form.watch('avatarUrl');

  useEffect(() => {
    const fetchSettings = async () => {
      setIsFetching(true);
      try {
        const docRef = doc(db, 'settings', SETTINGS_DOC_ID);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          form.reset(docSnap.data() as SettingsFormValues);
        } else {
            form.reset({
                name: "Your Name",
                title: "Your Title (e.g. Angel Investor)",
                mandate: "I invest in early-stage (pre-seed/seed) companies in [Your Industry] with a focus on [Your Focus Areas]. I prefer businesses with a clear path to profitability and a strong founding team. My typical check size is between $X and $Y.",
                avatarUrl: ""
            });
        }
      } catch (error) {
        console.error('Error fetching settings:', error);
        toast({ variant: 'destructive', title: 'Error', description: 'Failed to load settings.' });
      } finally {
        setIsFetching(false);
      }
    };
    fetchSettings();
  }, [form, toast]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
        const file = event.target.files[0];
        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
    }
  }

  async function onSubmit(values: SettingsFormValues) {
    setIsLoading(true);
    try {
      let avatarUrl = values.avatarUrl;
      if (selectedFile) {
        const storageRef = ref(storage, `avatars/${SETTINGS_DOC_ID}`);
        await uploadBytes(storageRef, selectedFile);
        avatarUrl = await getDownloadURL(storageRef);
      }
      
      const docRef = doc(db, 'settings', SETTINGS_DOC_ID);
      await setDoc(docRef, { ...values, avatarUrl }, { merge: true });
      
      form.reset({ ...values, avatarUrl }); // Update form state with new URL
      setSelectedFile(null);
      setPreviewUrl(null);
      
      toast({ title: 'Success', description: 'Your settings have been updated.' });
    } catch (error) {
      console.error('Error saving settings:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to save settings.' });
    } finally {
      setIsLoading(false);
    }
  }

  if (isFetching) {
    return (
        <div className="flex justify-center items-center h-64">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Information</CardTitle>
        <CardDescription>This information is used across the platform and for AI analysis.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="avatarUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Profile Picture</FormLabel>
                  <FormControl>
                    <div className="flex items-center gap-4">
                        <Avatar className="h-20 w-20">
                            <AvatarImage src={previewUrl || currentAvatarUrl || undefined} alt="User Avatar" />
                            <AvatarFallback>{form.getValues('name')?.charAt(0) || 'U'}</AvatarFallback>
                        </Avatar>
                        <Input type="file" accept="image/*" onChange={handleFileChange} className="max-w-xs" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Your Name</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., Jane Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Your Title</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., Angel Investor" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                 />
            </div>
            <FormField
              control={form.control}
              name="mandate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Investment Mandate</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe your investment thesis, focus areas, check size, etc."
                      className="min-h-[150px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Settings
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
