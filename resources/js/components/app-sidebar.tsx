import { usePage } from '@inertiajs/react'
import { Link } from '@inertiajs/react';
import { BookOpen, FolderGit2, LayoutGrid } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: Record<string, NavItem[]> = {
    "admin":[
        {
            title: "Dashboard",
            href: dashboard(),
            icon: LayoutGrid
        },
        {
            title: "Endorse",
            href: "#",
            icon: LayoutGrid
        },
    ],
    "adviser":[
        {
            title: "Dashboard",
            href: dashboard(),
            icon: LayoutGrid
        },
        {
            title: "Sections",
            href: "#",
            icon: LayoutGrid
        },
    ],
    "hte":[
        {
            title: "Dashboard",
            href: dashboard(),
            icon: LayoutGrid
        },
        {
            title: "Endorsements",
            href: "#",
            icon: LayoutGrid
        },
    ],
    "student":[
        {
            title: "Dashboard",
            href: dashboard(),
            icon: LayoutGrid
        },
        {
            title: "Matches",
            href: "/matches",
            icon: LayoutGrid
        },
    ],
};


const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    const { auth } = usePage().props;

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems[auth.user.role as string]} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
