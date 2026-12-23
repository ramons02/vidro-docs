import DeviceStage from "@/components/DeviceStage";

export const metadata = { title: "Arte Vidros: Sistema (protótipo)" };

export default async function Sistema({ searchParams }: { searchParams: Promise<{ embed?: string }> }) {
  const { embed } = await searchParams;
  return <DeviceStage embed={!!embed} />;
}
