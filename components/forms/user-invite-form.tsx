"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserInviteSchema } from "@/lib/validations/settings";
import { toast } from "sonner";

type UserInviteInput = z.infer<typeof UserInviteSchema>;

export function UserInviteForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<UserInviteInput>({
    resolver: zodResolver(UserInviteSchema),
    defaultValues: {
      email: "",
      role: "operator",
    },
  });

  return (
    <form
      onSubmit={handleSubmit(async (values) => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        toast.success(`Invite sent to ${values.email}`);
      })}
      className="space-y-4"
    >
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" {...register("email")} />
        {errors.email ? <p className="text-xs text-rose-600">{errors.email.message}</p> : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="role">Role</Label>
        <select id="role" {...register("role")} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
          <option value="org_admin">Org Admin</option>
          <option value="site_admin">Site Admin</option>
          <option value="quality_manager">Quality Manager</option>
          <option value="ehs_manager">EHS Manager</option>
          <option value="auditor">Auditor</option>
          <option value="inspector">Inspector</option>
          <option value="operator">Operator</option>
          <option value="viewer">Viewer</option>
        </select>
      </div>
      <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending..." : "Send invite"}</Button>
    </form>
  );
}
