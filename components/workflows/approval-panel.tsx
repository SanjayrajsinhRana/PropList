import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ApprovalPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Approval actions</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        <Button size="sm">Approve</Button>
        <Button size="sm" variant="outline">
          Request info
        </Button>
        <Button size="sm" variant="ghost">
          Reject
        </Button>
      </CardContent>
    </Card>
  );
}
