import { createClient } from "contentful";

export default async function fetchContentfulProducts() {
  const client = createClient({
    space: process.env.CONTENTFUL_SPACE_ID!,
    accessToken: process.env.CONTENTFUL_ACCESS_TOKEN!,
  });
  const entries = await client.getEntries({ content_type: "product" });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return entries.items.map((item: any) => ({
    id: item.sys?.id as string,
    name: item.fields?.name || "",
    description: item.fields?.description || "",
    price: item.fields?.price || 0,
    brand: item.fields?.model || "",
    category: item.fields?.category || "",
    image: item.fields?.image?.[0]?.fields?.file?.url || null,
  }));
}
