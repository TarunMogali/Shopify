import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function SupportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-foreground">Support</h3>
        <p className="text-sm text-muted-foreground">
          Get help with your account and the application.
        </p>
      </div>
      <Separator />
      <Card>
        <CardHeader>
          <CardTitle>Contact Us</CardTitle>
          <CardDescription>
            For any issues or inquiries, please reach out to our support team.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-foreground">
            Email: <a href="mailto:support@example.com" className="text-primary hover:underline">support@example.com</a>
          </p>
          <p className="text-foreground mt-2">
            Phone: 1-800-555-1234
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">FAQs will be available here soon.</p>
        </CardContent>
      </Card>
    </div>
  );
}
