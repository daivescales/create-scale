import { JoinForm } from "@/components/auth/JoinForm";

export const dynamic = "force-dynamic";

export default async function JoinPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  return <JoinForm next={next ?? "/checkout"} />;
}
