import{createFileRoute}from"@tanstack/react-router";import{Header}from"@/components/rang/Header";import{Footer}from"@/components/rang/Footer";import{loadPublicBusinesses}from"@/lib/admin.functions";import{loadPageSeo}from"@/lib/seo.functions";import{buildSeoHead}from"@/lib/seo";
export const Route=createFileRoute("/businesses/")({loader:async()=>({businesses:await loadPublicBusinesses(),seo:await loadPageSeo({data:{pageKey:"static:businesses"}})}),head:({loaderData})=>buildSeoHead({title:"Бизнесы наших арендаторов — РАНГ",description:"Товары, услуги и специальные предложения арендаторов РАНГ.",path:"/businesses"},loaderData?.seo),component:Page});
function Page() {
  const { businesses } = Route.useLoaderData();
  const published = businesses.slice(0, 3);
  return (
    <div className="min-h-screen bg-background"><Header/><main className="pt-20"><section className="container-rang py-12 lg:py-20"><p className="text-sm font-semibold uppercase tracking-[.2em] text-primary">Сообщество РАНГ</p><h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Бизнесы наших арендаторов</h1><p className="mt-4 max-w-2xl text-muted-foreground">Знакомьтесь с компаниями, которые работают на объектах РАНГ.</p><div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{published.map((b:any)=><a key={b.id} href={`/businesses/${b.slug}`} className="group overflow-hidden border bg-card transition hover:border-primary">{(b.banner?.url||b.logo?.url)&&<img src={b.banner?.url||b.logo?.url} alt={b.title} className="h-52 w-full object-cover" loading="lazy"/>}<div className="p-5"><h2 className="font-display text-2xl font-bold group-hover:text-primary">{b.title}</h2><p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{b.description}</p>{b.specialOfferEnabled&&b.specialOfferTitle&&<p className="mt-4 border-l-2 border-primary pl-3 text-sm font-semibold">{b.specialOfferTitle}</p>}</div></a>)}
      {Array.from({ length: 3 - published.length }, (_, index) => (
        <article key={`vacant-${index}`} className="flex flex-col items-start justify-between gap-5 border bg-card p-5">
          <p>Место для размещения информации о вашем бизнесе. Первый месяц — бесплатно</p>
          <a
            href="/#contacts"
            className="inline-flex bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-accent"
          >
            Разместить бизнес
          </a>
        </article>
      ))}
    </div></section></main><Footer/></div>
  );
}
