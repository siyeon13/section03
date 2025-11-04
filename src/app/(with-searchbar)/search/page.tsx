export default async function Page({
  searchParams,
}: {
  SearchParams: Promise<{ q: string }>;
}) {
  //  console.log(props);
  const { q } = await searchParams;
  return <div>Search 페이지 : {q}</div>;
}
