import ComplianceClient from "./compliance-client";

export default function CompliancePage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-headline font-bold tracking-tight">
        Automated Compliance Reports
      </h1>
      <ComplianceClient />
    </div>
  );
}
