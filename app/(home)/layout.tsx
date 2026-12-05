import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { ReleaseVersionBadge } from '@/components/landing/release-version-badge';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/'>) {
  const base = baseOptions();

  return (
    <HomeLayout
      {...base}
      links={[
        ...(base.links ?? []),
        {
          type: 'custom',
          secondary: true,
          on: 'nav',
          children: (
            <li className="list-none flex items-center">
              <ReleaseVersionBadge />
            </li>
          ),
        },
        {
          type: 'custom',
          secondary: true,
          on: 'menu',
          children: <ReleaseVersionBadge />,
        },
      ]}
    >
      {children}
    </HomeLayout>
  );
}
