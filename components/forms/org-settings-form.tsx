"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OrgSettingsSchema } from "@/lib/validations/settings";
import { toast } from "sonner";

type OrgSettingsInput = z.infer<typeof OrgSettingsSchema>;

export function OrgSettingsForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OrgSettingsInput>({
    resolver: zodResolver(OrgSettingsSchema),
    defaultValues: {
      name: "Acme Manufacturing",
      industry: "Industrial Equipment",
      timezone: "America/Chicago",
    },
  });

  return (
    <form
      onSubmit={handleSubmit(async () => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        toast.success("Organization settings updated");
      })}
      className="space-y-4"
    >
      <div className="space-y-2">
        <Label htmlFor="name">Organization name</Label>
        <Input id="name" {...register("name")} />
        {errors.name ? <p className="text-xs text-rose-600">{errors.name.message}</p> : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="industry">Industry</Label>
        <Input id="industry" {...register("industry")} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="timezone">Timezone</Label>
        <Input id="timezone" {...register("timezone")} />
      </div>
      <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Save settings"}</Button>
    </form>
  );
}
