import { getCategory } from "../data/directory";

export function Crumbs({ path, trailing }: { path: string[]; trailing?: string }) {
  const category = path.length > 0 ? getCategory(path.join("/")) : undefined;
  const chain = category ? [...category.ancestors, category] : [];

  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {path.length === 0 && !trailing ? (
        <span aria-current="page">Top</span>
      ) : (
        <a href="#/">Top</a>
      )}
      {chain.map((item, index) => {
        const last = index === chain.length - 1 && !trailing;
        return (
          <span key={item.key}>
            <span className="sep"> : </span>
            {last ? (
              <span aria-current="page">{item.node.name}</span>
            ) : (
              <a href={`#/${item.key}`}>{item.node.name}</a>
            )}
          </span>
        );
      })}
      {trailing ? (
        <>
          <span className="sep"> : </span>
          <span aria-current="page">{trailing}</span>
        </>
      ) : null}
    </nav>
  );
}
