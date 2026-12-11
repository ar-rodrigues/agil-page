import LinePage, { lineMetadata } from "@/components/lines/LinePage";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return lineMetadata(locale, "political");
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  return <LinePage locale={locale} lineKey="political" />;
}
