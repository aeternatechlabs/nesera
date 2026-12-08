type LayoutProps<_Path extends string = string> = {
  children: React.ReactNode;
  params?: Promise<Record<string, string>>;
};

type PageProps<_Path extends string = string> = {
  params: Promise<Record<string, string>>;
  searchParams?: Promise<Record<string, string>>;
};
