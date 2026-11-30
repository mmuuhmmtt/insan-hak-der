import { BLOG_PREVIEWS } from "@/data/homepage";
import { PhasePreviewShell } from "@/components/shared/PhasePreviewShell";

export function generateStaticParams() {
  return BLOG_PREVIEWS.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_PREVIEWS.find((item) => item.slug === slug);

  return (
    <PhasePreviewShell
      phaseLabel="FAZ 6 Hazırlık Sayfası"
      title={post ? post.title : "Blog Yazısı"}
      description="Haber ve blog detay şablonu FAZ 6 aşamasında tamamlanacaktır."
    />
  );
}
