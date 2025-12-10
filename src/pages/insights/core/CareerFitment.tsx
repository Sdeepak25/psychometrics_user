import DashboardLayout from "@/components/layout/DashboardLayout";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent, } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

/* ====== DYNAMIC DATA (MAKE API LATER) ======= */
const fitmentData = [
  {
    title: "Human Resource & Coordination",
    fit: 89,
    breakdown: [
      { label: "Personality Match", value: 97 },
      { label: "Orientation Match", value: 100 },
      { label: "Aptitude Match", value: 67 },
      { label: "Industrial Match", value: 50 },
    ],
    careers: [
      "Studio Manager",
      "Unit Production Manager",
      "Location Manager",
      "Line Producer",
      "Production Assistant",
      "Multiplex Operation Manager",
      "Executive Producer",
    ],
  },
  {
    title: "Events Management",
    fit: 85,
    breakdown: [
      { label: "Personality Match", value: 90 },
      { label: "Orientation Match", value: 88 },
      { label: "Aptitude Match", value: 60 },
      { label: "Industrial Match", value: 45 },
    ],
    careers: [
      "Event Coordinator",
      "Production Manager",
      "Vendor Manager",
      "Client Coordinator",
      "Stage Manager",
    ],
  },
  {
    title: "Film Making",
    fit: 45,
    breakdown: [
      { label: "Personality Match", value: 90 },
      { label: "Orientation Match", value: 78 },
      { label: "Aptitude Match", value: 40 },
      { label: "Industrial Match", value: 15 },
    ],
    careers: [
      "Event Coordinator",
      "Production Manager",
      "Vendor Manager",
      "Client Coordinator",
      "Stage Manager",
    ],
  },
  {
    title: "VFX and Editing",
    fit: 23,
    breakdown: [
      { label: "Personality Match", value: 90 },
      { label: "Orientation Match", value: 78 },
      { label: "Aptitude Match", value: 40 },
      { label: "Industrial Match", value: 15 },
    ],
    careers: [
      "Event Coordinator",
      "Production Manager",
      "Vendor Manager",
      "Client Coordinator",
      "Stage Manager",
    ],
  },
];

function getFitColor(percent: number) {
  if (percent > 80) return "bg-green-600";
  if (percent > 50) return "bg-[#84cc16]";
  if (percent > 25) return "bg-[#f59e0b]";
  return "bg-[#ea580c]";
}

function getFitTextClass(percent: number) {
  if (percent > 80) return "text-green-600";
  if (percent > 50) return "text-[#84cc16]";
  if (percent > 25) return "text-[#f59e0b]";
  return "text-[#ea580c]";
}

export default function CareerFitment() {
  const overallFit =
    fitmentData.length > 0
      ? Math.round(
        fitmentData.reduce((sum, it) => sum + (it.fit ?? 0), 0) / fitmentData.length
      )
      : 0;

  const summaryHeaderClass = getFitColor(overallFit);
  const summaryTextClass = getFitTextClass(overallFit);

  return (
    <DashboardLayout>
      <div className="p-6 space-y-8">
        <h1 className="text-3xl font-bold">Career Fitment Report</h1>
        <div className="border rounded-lg overflow-hidden bg-white shadow-sm">
          <div className={`${summaryHeaderClass} text-white px-6 py-4 text-lg font-semibold flex justify-between items-center`} >
            <span>Media Profession</span>
            <Badge className={`bg-white ${summaryTextClass} font-bold pt-1`}>
              {overallFit}% fit
            </Badge>
          </div>

          <div className="p-6">
            <p className="font-medium text-center mb-3">
              Based on your assessment, your overall Fitment towards Media and Entertainment Careers is{" "}
              <span className="font-bold">{overallFit}%</span>.
            </p>
            <p className="text-muted-foreground text-sm mb-4">
              Below is the detailed fitment analysis across different career segments.
            </p>
          </div>
        </div>

        <Accordion type="single" collapsible className="space-y-5">
          {fitmentData.map((data, index) => {
            const headerColor = getFitColor(data.fit);
            const badgeTextClass = getFitTextClass(data.fit);

            return (
              <AccordionItem key={data.title ?? index} value={`module-${index + 1}`}
                className="border rounded-lg overflow-hidden shadow-sm" >
                <AccordionTrigger
                  className={`${headerColor} text-white px-6 py-4 text-lg font-semibold hover:no-underline`} >
                  <div className="flex justify-between w-full items-center">
                    <span>{data.title}</span>
                    <Badge className={`bg-white ${badgeTextClass} font-bold`}>
                      {data.fit}% fit
                    </Badge>
                  </div>
                </AccordionTrigger>

                <AccordionContent className="bg-white p-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold mb-3 text-center">
                        Fitment Breakdown:
                      </h3>

                      {data.breakdown.map((b, idx) => (
                        <ProgressBar key={`${data.title}-breakdown-${idx}`} label={b.label}
                          value={b.value} color={getFitColor(b.value)} />
                      ))}
                    </div>

                    <div className="text-center">
                      <h3 className="font-semibold mb-3">Career Fields:</h3>

                      <div className="flex flex-wrap gap-2 justify-center">
                        {data.careers.map((c, i) => (
                          <Tag key={`${data.title}-career-${i}`} label={c} />
                        ))}
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </DashboardLayout>
  );
}

function ProgressBar({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="mb-3">
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="w-full h-3 bg-gray-200 rounded-full mt-1 overflow-hidden">
        <div
          className={`h-3 rounded-full ${color}`}
          style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        />
      </div>
    </div>
  );
}

function Tag({ label }: { label: string }) {
  return (
    <span className="px-3 py-1 bg-gray-200 rounded-full text-sm">{label}</span>
  );
}