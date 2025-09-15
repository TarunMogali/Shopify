
"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { Lightbulb, Loader2 } from "lucide-react";
import { getAIInsights } from "@/app/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const initialState = {
  message: "",
  insights: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Lightbulb className="mr-2 h-4 w-4" />
          Generate Insights
        </>
      )}
    </Button>
  );
}

export function AIInsights() {
  const [state, formAction] = useActionState(getAIInsights, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.message !== 'success') {
      toast({
        variant: "destructive",
        title: "Insight Generation Failed",
        description: state.message,
      });
    }
  }, [state, toast]);


  return (
    <Card>
      <CardHeader>
        <CardTitle>AI-Powered Insights</CardTitle>
        <CardDescription>
          Click the button to get AI-driven analysis of your store's data.
          Identifies trends, anomalies, and potential issues.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form action={formAction}>
          <SubmitButton />
        </form>
        {state.insights && (
          <div className="mt-4 space-y-4 rounded-lg border bg-secondary/50 p-4">
            <h3 className="font-semibold">Generated Insights:</h3>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">
              {state.insights}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
