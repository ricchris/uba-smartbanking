import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card";
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
  import { Badge } from "@/components/ui/badge";
  import { mockComplaints } from "@/lib/data";

export default function ComplaintHistory() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Complaint History</CardTitle>
                <CardDescription>
                    Track the status of your submitted complaints.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Subject</TableHead>
                            <TableHead>Date Submitted</TableHead>
                            <TableHead className="text-right">Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {mockComplaints.map((complaint) => (
                            <TableRow key={complaint.id}>
                                <TableCell className="font-medium">{complaint.subject}</TableCell>
                                <TableCell>{complaint.date}</TableCell>
                                <TableCell className="text-right">
                                    <Badge variant={complaint.status === 'Resolved' ? 'secondary' : 'default'}>
                                        {complaint.status}
                                    </Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
