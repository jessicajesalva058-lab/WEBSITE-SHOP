interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold capitalize text-[#ee4d2d]">
        Category: {slug.replace(/-/g, " ")}
      </h1>
      <p className="mt-2 text-gray-600">
        Showing items for {slug.replace(/-/g, " ")}.
      </p>
    </div>
  );
}
