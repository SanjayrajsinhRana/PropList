"use client";

import { useForm, type FieldValues, type Path, type DefaultValues } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

type InputType = "text" | "textarea" | "date" | "number" | "select";

type SelectOption = {
  label: string;
  value: string;
};

type FieldConfig<TValues extends FieldValues> = {
  name: Path<TValues>;
  label: string;
  type?: InputType;
  placeholder?: string;
  options?: SelectOption[];
};

type RecordFormShellProps<TSchema extends z.ZodTypeAny> = {
  schema: TSchema;
  defaultValues: DefaultValues<FormValues>;
  fields: FieldConfig<FormValues>[];
  submitLabel?: string;
};

type FormValues = Record<string, unknown>;

export function RecordFormShell<TSchema extends z.ZodTypeAny>({
  schema,
  defaultValues,
  fields,
  submitLabel = "Save",
}: RecordFormShellProps<TSchema>) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues,
  });

  const onSubmit = handleSubmit(async (values) => {
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues.at(0);
      toast.error(firstIssue?.message ?? "Please check the form input.");
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 300));
    toast.success("Saved successfully", {
      description: JSON.stringify(parsed.data),
    });
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {fields.map((field) => {
        const fieldError = errors[field.name as keyof typeof errors]?.message;
        const errorMessage = typeof fieldError === "string" ? fieldError : undefined;

        return (
          <div key={field.name} className="space-y-2">
            <Label htmlFor={field.name}>{field.label}</Label>
            {field.type === "textarea" ? (
              <Textarea id={field.name} placeholder={field.placeholder} {...register(field.name)} />
            ) : field.type === "select" ? (
              <select
                id={field.name}
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                {...register(field.name)}
              >
                {(field.options ?? []).map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <Input
                id={field.name}
                type={field.type === "date" || field.type === "number" ? field.type : "text"}
                placeholder={field.placeholder}
                {...register(field.name)}
              />
            )}
            {errorMessage ? <p className="text-xs text-rose-600">{errorMessage}</p> : null}
          </div>
        );
      })}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
}
