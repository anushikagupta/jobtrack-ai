import { ApplicationDetail } from "@/components/dashboard/application-detail";

export default async function ApplicationDetailPage({
  params,
}: PageProps<"/dashboard/applications/[applicationId]">) {
  const { applicationId } = await params;
  return <ApplicationDetail applicationId={applicationId} />;
}
