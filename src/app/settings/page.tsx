
import ProfileSettings from "@/components/settings/profile-settings";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-headline font-bold tracking-tight">
        Settings
      </h1>
      <div className="grid gap-8">
        <ProfileSettings />
      </div>
    </div>
  );
}
