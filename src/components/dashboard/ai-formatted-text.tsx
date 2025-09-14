"use client";

import { autoFormatExpenseData } from "@/ai/flows/auto-format-expense-data";
import { Skeleton } from "@/components/ui/skeleton";
import React, { useEffect, useState } from "react";

interface AIFormattedTextProps {
  text: string;
  category: string;
}

export function AIFormattedText({ text, category }: AIFormattedTextProps) {
  const [formattedText, setFormattedText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function formatText() {
      if (!text || !category) {
        setIsLoading(false);
        setFormattedText(text);
        return
      };
      
      setIsLoading(true);
      try {
        const result = await autoFormatExpenseData({
          expenseData: text,
          category,
        });
        if (isMounted) {
          setFormattedText(result.formattedData);
        }
      } catch (error) {
        console.error("Failed to format text with AI:", error);
        if (isMounted) {
          setFormattedText(text); // Fallback to original text on error
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }
    formatText();
    return () => {
      isMounted = false;
    };
  }, [text, category]);

  if (isLoading) {
    return <Skeleton className="h-4 w-4/5 rounded-md" />;
  }

  return (
    <p className="text-sm text-muted-foreground whitespace-pre-wrap">
      {formattedText}
    </p>
  );
}
