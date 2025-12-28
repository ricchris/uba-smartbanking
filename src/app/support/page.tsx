import { ComplaintForm } from "@/components/support/complaint-form";
import ComplaintHistory from "@/components/support/complaint-history";

export default function SupportPage() {
    return (
      <div className="flex flex-col gap-8">
         <h1 className="text-3xl font-headline font-bold tracking-tight">
          Help & Support
        </h1>
        <div className="grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
                <ComplaintForm />
            </div>
            <div className="lg:col-span-2">
                <ComplaintHistory />
            </div>
        </div>
      </div>
    );
  }
  