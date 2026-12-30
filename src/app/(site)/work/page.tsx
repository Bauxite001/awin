import type { Metadata } from "next";
import { Enquire } from "@/components/Enquire";
import { PageTitle } from "@/components/PageTitle";
import { WorkGallery } from "@/components/WorkGallery";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description: "Living rooms, bedrooms, kitchens, dining rooms and bathrooms, each planned around its anchor.",
};

export default async function WorkPage() {
  const { projects, categories, details, settings } = await getContent();
  return (
    <>
      <PageTitle>Work</PageTitle>
      <WorkGallery {...{ projects, categories, details }} />
      <Enquire settings={settings} />
    </>
  );
}
