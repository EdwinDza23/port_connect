import { useTheme } from "../constants/ThemeContext";
import { Page, PageHeader } from "../components/ui/primitives";
import InspectionScheduler from "../components/ui/InspectionScheduler";

export default function InspectionSchedulerPage() {
  const { C } = useTheme();

  return (
    <Page style={{ padding: 0, display: "flex", flexDirection: "column", height: "100vh" }}>
      <PageHeader
        title="Inspection Scheduler"
        subtitle="Manage and schedule vessel inspections with real-time timeline view"
      />
      <div style={{ flex: 1, overflow: "hidden", background: C.bg1 }}>
        <InspectionScheduler />
      </div>
    </Page>
  );
}
